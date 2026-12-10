import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, readdir, readFile } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await mkdir("test-results", { recursive: true });
await page.goto("http://127.0.0.1:3000");
await page.evaluate(() => document.fonts.ready);
await page.locator(".photo-visual img").evaluateAll(async (images) => {
  await Promise.all(
    images.map((img) => {
      img.loading = "eager";
      return img.decode();
    }),
  );
});
await page.screenshot({
  path: "test-results/home-desktop.png",
  fullPage: true,
});
assert.equal(await page.locator("h1").innerText(), "PRANJAL\nPatel.");
assert.equal(await page.locator(".project").count(), 6);
assert.equal(
  await page
    .locator(".photo-visual img")
    .evaluateAll((images) =>
      images.every((img) => img.complete && img.naturalWidth > 0),
    ),
  true,
);
await page
  .getByRole("button", { name: "Resume", exact: false })
  .first()
  .click();
await page.locator("#resume-dialog").waitFor({ state: "visible" });
await page.keyboard.press("Escape");
assert.equal(
  await page.locator("#resume-dialog").evaluate((e) => e.open),
  false,
);
await page.locator(".project-filters summary").click();
await page.locator('[data-filter="Data Analytics"]').click();
assert.equal(await page.locator(".project:visible").count(), 1);
await page.locator('[data-filter="All"]').click();
for (const theme of ["chrome", "creative", "graphic", "default"]) {
  await page.locator("#theme-toggle").click();
  await page.locator(`[data-theme-choice="${theme}"]`).click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("html").getAttribute("data-theme"), theme);
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), theme);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `test-results/theme-${theme}.png` });
}
async function command(cmd) {
  if (!(await page.locator("#terminal-dialog").evaluate((e) => e.open)))
    await page.locator("#terminal-toggle").click();
  await page.locator("#terminal-input").fill(cmd);
  await page.locator("#terminal-input").press("Enter");
}
for (const cmd of [
  "help",
  "whoami",
  "secret",
  "theme chrome",
  "theme creative",
  "theme graphic",
  "theme default",
  "not-a-command",
  "<img src=x onerror=alert(1)>",
])
  await command(cmd);
assert.match(
  await page.locator("#terminal-output").innerText(),
  /No code is executed/,
);
assert.equal(await page.locator("#terminal-output img").count(), 0);
await page.locator("#terminal-input").press("ArrowUp");
assert.match(await page.locator("#terminal-input").inputValue(), /img/);
await command("clear");
assert.equal(await page.locator("#terminal-output p").count(), 0);
for (const [cmd, id] of [
  ["projects", "work"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["contact", "contact"],
]) {
  await command(cmd);
  assert.equal(
    await page.locator("#terminal-dialog").evaluate((e) => e.open),
    false,
  );
  assert.equal(await page.evaluate(() => document.activeElement.id), id);
}
await command("resume");
assert.equal(
  await page.locator("#resume-dialog").evaluate((e) => e.open),
  true,
);
await page.keyboard.press("Escape");
await command("exit");
assert.equal(
  await page.locator("#terminal-dialog").evaluate((e) => e.open),
  false,
);
// Lazy game module loads only on explicit launch, and does not start itself.
await command("play");
await page.locator("#game-panel").waitFor({ state: "visible" });
await page.waitForTimeout(300);
assert.equal(await page.locator("#game-score").innerText(), "0");
await page.locator("#start-game").click();
await page.waitForTimeout(400);
await page.locator("#game-canvas").press("Space");
await page.waitForTimeout(250);
await page.screenshot({ path: "test-results/game-running.png" });
await page.locator("#pause-game").click();
const paused = await page.locator("#game-score").innerText();
await page.waitForTimeout(300);
assert.equal(await page.locator("#game-score").innerText(), paused);
await page.locator("#pause-game").click();
await page.locator("#score-form").waitFor({ state: "visible", timeout: 12000 });
assert.ok(Number(await page.locator("#game-best").innerText()) > 0);
await page.locator("#nickname").fill("<script>hello</script>");
await page.locator("#score-form button").click();
assert.match(await page.locator("#local-records").innerText(), /<script>/);
assert.equal(await page.locator("#local-records script").count(), 0);
const best = await page.locator("#game-best").innerText();
await page.reload();
await page.locator("#launch-game").click();
await page.waitForTimeout(200);
assert.equal(await page.locator("#game-best").innerText(), best);
await page.locator("#start-game").click();
await page.waitForTimeout(200);
await page.locator("#close-game").click();
assert.equal(await page.locator("#game-panel").isVisible(), false);
await page.locator("#launch-game").click();
assert.equal(await page.locator("#pause-game").innerText(), "Resume");
await page.locator("#start-game").click();
await page.waitForTimeout(200);
await page.locator("#theme-toggle").click();
assert.equal(await page.locator("#pause-game").innerText(), "Resume");
await page.keyboard.press("Escape");
await page.locator("#close-game").click();
await page.locator("#privacy-button").click();
assert.equal(await page.locator("#analytics-consent").isChecked(), false);
await page.locator("#analytics-consent").check();
await page.keyboard.press("Escape");
await page.reload();
assert.ok(
  (await page.evaluate(
    () => JSON.parse(localStorage.getItem("pp:aggregate-events")).visit,
  )) >= 1,
);
await page.locator("#privacy-button").click();
await page.locator("#analytics-consent").uncheck();
assert.equal(
  await page.evaluate(() => localStorage.getItem("pp:aggregate-events")),
  null,
);
await page.locator("#clear-local-data").click();
assert.equal(
  await page.evaluate(
    () => Object.keys(localStorage).filter((k) => k.startsWith("pp:")).length,
  ),
  0,
);
await page.keyboard.press("Escape");
for (const file of await readdir("projects")) {
  await page.goto(`http://127.0.0.1:3000/projects/${file}`);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator('[data-evidence="screenshot"]').count(), 1);
}
// Check every local link, anchor and static asset in rendered HTML.
for (const file of [
  "index.html",
  "privacy.html",
  "admin.html",
  ...(await readdir("projects")).map((f) => "projects/" + f),
]) {
  await page.goto("http://127.0.0.1:3000/" + file);
  const links = await page
    .locator("a[href],script[src],link[href]")
    .evaluateAll((nodes) =>
      nodes
        .map((n) => n.href || n.src)
        .filter((u) => u.startsWith(location.origin)),
    );
  for (const link of links) {
    const u = new URL(link);
    assert.equal(
      (await page.request.get(u.origin + u.pathname)).ok(),
      true,
      link,
    );
    if (u.hash) {
      const html = await readFile(
        "." + u.pathname.replace(/\/$/, "/index.html"),
        "utf8",
      );
      assert.ok(html.includes(`id="${u.hash.slice(1)}"`), link);
    }
  }
}
await page.goto("http://127.0.0.1:3000");
for (const width of [320, 390, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    true,
    `Overflow at ${width}`,
  );
  if (width === 390) {
    await page.locator(".menu-toggle").click();
    await page.locator('#navigation a[href="#work"]').click();
    assert.equal(
      await page.locator(".menu-toggle").getAttribute("aria-expanded"),
      "false",
    );
    await page.screenshot({
      path: "test-results/home-mobile.png",
      fullPage: true,
    });
    await page.locator("#launch-game").click();
    await page
      .locator("#game-canvas")
      .dispatchEvent("pointerdown", { isPrimary: true });
    await page.waitForTimeout(300);
    assert.ok(Number(await page.locator("#game-score").innerText()) > 0);
    await page.locator("#close-game").click();
  }
}
await page.emulateMedia({ reducedMotion: "reduce" });
assert.equal(
  await page
    .locator(".photo-visual img")
    .first()
    .evaluate((e) => getComputedStyle(e).transitionDuration),
  "0s",
);
assert.deepEqual(errors, []);
console.log(
  "PASS: navigation, themes, terminal, safe text, game controls/records, consent, local links, case studies, responsive widths and reduced motion.",
);
await browser.close();
