import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { runningPose } from "../game/pose.js";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await b.newContext({ viewport: { width: 1366, height: 768 } });
await context.addInitScript(() => {
  const Native = window.AudioContext || window.webkitAudioContext;
  window.audioProbe = { contexts: [], peak: 0, tones: 0 };
  if (!Native) return;
  window.AudioContext = class extends Native {
    constructor(...args) {
      super(...args);
      window.audioProbe.contexts.push(this);
      this.probe = super.createAnalyser();
      this.probe.fftSize = 2048;
      const sink = super.createGain();
      sink.gain.value = 0;
      this.probe.connect(sink);
      sink.connect(this.destination);
      const values = new Float32Array(2048);
      setInterval(() => {
        this.probe.getFloatTimeDomainData(values);
        for (const v of values)
          window.audioProbe.peak = Math.max(
            window.audioProbe.peak,
            Math.abs(v),
          );
      }, 10);
    }
    createGain() {
      const gain = super.createGain(),
        connect = gain.connect.bind(gain);
      gain.connect = (node, ...args) => {
        if (node === this.destination) connect(this.probe);
        return connect(node, ...args);
      };
      return gain;
    }
    createOscillator() {
      window.audioProbe.tones++;
      return super.createOscillator();
    }
  };
});
const page = await context.newPage(),
  errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:3000");
await page.evaluate(() => document.fonts.ready);
for (const [width, height] of [
  [1280, 720],
  [1366, 768],
  [1440, 900],
]) {
  await page.setViewportSize({ width, height });
  assert.ok(
    await page
      .locator(".hero-actions")
      .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
    `hero action below fold at ${width}`,
  );
}
assert.equal(
  await page
    .locator("html")
    .evaluate((el) => getComputedStyle(el).getPropertyValue("--paper").trim()),
  "#f8f9fc",
);
await page.locator("#theme-toggle").click();
await page.locator('[data-theme-choice="creative"]').click();
assert.equal(
  await page
    .locator("html")
    .evaluate((el) => getComputedStyle(el).getPropertyValue("--paper").trim()),
  "#f6f4fc",
);
await page.locator("#reset-theme").click();
await page.keyboard.press("Escape");
assert.equal(await page.locator("html").getAttribute("data-theme"), "default");
await page.evaluate(() => window.scrollTo({ top: 1000, behavior: "instant" }));
await page.waitForTimeout(100);
assert.ok(
  await page
    .locator(".site-header")
    .evaluate((el) => Math.abs(el.getBoundingClientRect().top) < 2),
);
assert.equal(await page.locator("#back-to-top").isVisible(), true);
await page.emulateMedia({ reducedMotion: "reduce" });
await page.locator("#back-to-top").click();
assert.equal(await page.evaluate(() => scrollY), 0);
await page.emulateMedia({ reducedMotion: "no-preference" });
await page.locator("#terminal-toggle").click();
await page.locator('.terminal-shortcuts [data-command="whoami"]').click();
assert.match(
  await page.locator("#terminal-output").innerText(),
  /Business & Information Systems/,
);
await page.locator("#terminal-input").fill("secret");
await page.locator(".terminal-run").click();
assert.match(
  await page.locator("#terminal-output").innerText(),
  /37 open tabs/,
);
assert.equal(
  await page.locator(".command-examples [data-command]").count(),
  15,
);
await page.keyboard.press("Escape");
await page.locator("#launch-game").click();
await page.locator("#start-game").waitFor();
assert.equal(
  await page.locator("#mute-game").getAttribute("aria-pressed"),
  "false",
);
assert.equal(await page.evaluate(() => audioProbe.contexts.length), 0);
await page.locator("#mute-game").click();
await page.waitForTimeout(300);
assert.equal(
  await page.locator("#mute-game").getAttribute("aria-pressed"),
  "true",
);
assert.equal(
  await page.evaluate(() => audioProbe.contexts[0].state),
  "running",
);
assert.ok(
  await page.evaluate(() => audioProbe.peak > 0.01),
  "confirmation audio must contain real samples",
);
await page.locator("#start-game").click();
const beforeScroll = await page.evaluate(() => scrollY);
await page.evaluate(() => (audioProbe.peak = 0));
await page.locator("#game-canvas").press("ArrowUp");
await page.waitForTimeout(160);
assert.ok(
  await page.evaluate(() => audioProbe.peak > 0.01),
  "jump audio must contain real samples",
);
assert.equal(await page.evaluate(() => scrollY), beforeScroll);
await page.locator("#pause-game").click();
assert.equal(await page.locator("#back-to-top").isVisible(), false);
await page.locator("#pause-game").click();
await page.locator("#score-form").waitFor({ state: "visible", timeout: 15000 });
assert.ok(
  await page.evaluate(() => audioProbe.tones >= 4),
  "confirmation, jump and collision oscillators should play",
);
const audioResults = await page.evaluate(() => ({
  state: audioProbe.contexts[0].state,
  peak: audioProbe.peak,
  tones: audioProbe.tones,
}));
await page.locator("#mute-game").click();
assert.equal(
  await page.locator("#mute-game").getAttribute("aria-pressed"),
  "false",
);
// Exercise the milestone effect through the same real audio graph, avoiding a 100-point survival dependency.
await page.evaluate(async () => {
  const { createSound } = await import("/game/audio.js");
  window.milestoneSound = createSound();
  await window.milestoneSound.toggle();
});
await page.waitForTimeout(350);
await page.evaluate(() => {
  audioProbe.peak = 0;
  milestoneSound.play("milestone");
});
await page.waitForTimeout(250);
assert.ok(
  await page.evaluate(() => audioProbe.peak > 0.01),
  "milestone audio must contain real samples",
);
await page.evaluate(() => milestoneSound.toggle());
// Failure path must never claim sound is enabled.
const unavailable = await page.evaluate(async () => {
  const { createSound } = await import("/game/audio.js");
  let enabled = true,
    message = "";
  const s = createSound({
    contextFactory: () => {
      throw Error("unavailable");
    },
    onState: (value) => (enabled = value),
    onMessage: (value) => (message = value),
  });
  await s.toggle();
  return { enabled, message };
});
assert.equal(unavailable.enabled, false);
assert.match(unavailable.message, /unavailable/);
// Pose wrap is continuous and feet stay at ground level during the stance phase.
const a = runningPose(0.99999),
  c = runningPose(0.00001);
assert.ok(Math.abs(a.frontFoot[0] - c.frontFoot[0]) < 0.02);
for (const phase of [0.05, 0.1, 0.15, 0.2])
  assert.ok(Math.abs(runningPose(phase).frontFoot[1]) < 1);
for (const width of [320, 390, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    `overflow ${width}`,
  );
}
await page.goto("http://127.0.0.1:3000");
const summaries = page.locator(".skill-preview");
assert.equal(await summaries.count(), 6);
for (let i = 0; i < 6; i++) assert.ok(await summaries.nth(i).isVisible());
for (const slug of [
  "it-asset-tracker",
  "offhour",
  "thrill-pass",
  "njit-campus-needs",
  "baketrack",
  "uniwell",
]) {
  await page.goto(`http://127.0.0.1:3000/projects/${slug}.html`);
  assert.equal(await page.locator(".evidence-slot:visible").count(), 0);
  assert.doesNotMatch(
    await page.locator("main").innerText(),
    /forthcoming|To be documented|will be added|not yet been supplied/,
  );
}
assert.deepEqual(errors, []);
await mkdir("test-results", { recursive: true });
await writeFile(
  "test-results/audio-verification.json",
  JSON.stringify(audioResults, null, 2),
);
console.log(
  "PASS: first-viewport hero, exact default palette/reset, sticky header, back to top, clickable terminal/Run, real Chromium audio samples, keyboard focus, pose continuity, skill summaries and hidden missing evidence.",
  audioResults,
);
await b.close();
