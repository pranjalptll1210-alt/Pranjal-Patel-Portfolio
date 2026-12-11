import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
await page.goto("http://127.0.0.1:3000");
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "test-results/mobile-hero.png" });
await page.locator("#launch-game").tap();
await page.locator("#start-game").tap();
await page.waitForTimeout(1800);
await page.locator("#game-canvas").tap();
await page.waitForTimeout(150);
await page.locator("#pause-game").tap();
await page
  .locator("#game-panel")
  .screenshot({ path: "test-results/mobile-game.png" });
let result = await new AxeBuilder({ page })
  .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
  .analyze();
assert.equal(result.violations.length, 0, JSON.stringify(result.violations));
await page.locator("#pause-game").tap();
await page.evaluate(() => {
  Object.defineProperty(document, "hidden", {
    configurable: true,
    get: () => true,
  });
  document.dispatchEvent(new Event("visibilitychange"));
});
assert.equal(await page.locator("#pause-game").innerText(), "Resume");
await page.locator("#close-game").tap();
// Block browser storage: features must continue to function without persistence.
const blocked = await context.newPage();
await blocked.addInitScript(() => {
  Storage.prototype.getItem = () => {
    throw new DOMException("Denied", "SecurityError");
  };
  Storage.prototype.setItem = () => {
    throw new DOMException("Denied", "SecurityError");
  };
});
const errors = [];
blocked.on("pageerror", (e) => errors.push(e.message));
await blocked.goto("http://127.0.0.1:3000");
await blocked.locator("#theme-toggle").tap();
await blocked.locator('[data-theme-choice="creative"]').tap();
await blocked.keyboard.press("Escape");
await blocked.locator("#launch-game").tap();
await blocked.locator("#start-game").tap();
await blocked.waitForTimeout(200);
assert.ok(Number(await blocked.locator("#game-score").innerText()) > 0);
assert.deepEqual(errors, []);
console.log(
  "PASS: mobile touch, expanded-game accessibility, visibility pause handler, blocked-storage fallback.",
);
await browser.close();
