import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const failures = [];
const consoleErrors = [];
page.on("console", (m) => {
  if (m.type() === "error") consoleErrors.push(m.text());
});
for (const theme of ["default", "chrome", "creative", "graphic"]) {
  await page.goto("http://127.0.0.1:3000");
  await page.evaluate(
    (t) => (document.documentElement.dataset.theme = t),
    theme,
  );
  await page.evaluate(() => document.fonts.ready);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const r = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    failures.push(
      ...r.violations.map((v) => ({
        theme,
        width,
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
    );
  }
}
for (const id of ["theme", "terminal", "resume", "privacy"]) {
  await page.goto("http://127.0.0.1:3000");
  await page
    .locator(
      id === "resume"
        ? "[data-resume]"
        : `#${id === "privacy" ? "privacy-button" : id + "-toggle"}`,
    )
    .first()
    .click();
  const r = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  failures.push(
    ...r.violations.map((v) => ({
      dialog: id,
      id: v.id,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  );
  await page.keyboard.press("Escape");
}
for (const path of [
  "projects/it-asset-tracker.html",
  "projects/offhour.html",
  "projects/thrill-pass.html",
  "projects/njit-campus-needs.html",
  "projects/baketrack.html",
  "projects/uniwell.html",
  "privacy.html",
  "admin.html",
]) {
  await page.goto("http://127.0.0.1:3000/" + path);
  const r = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  failures.push(
    ...r.violations.map((v) => ({
      path,
      id: v.id,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  );
}
console.log(JSON.stringify({ failures, consoleErrors }, null, 2));
assert.equal(failures.length, 0);
assert.equal(consoleErrors.length, 0);
await browser.close();
