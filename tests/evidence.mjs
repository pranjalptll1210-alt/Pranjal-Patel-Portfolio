// Synthetic fixtures exist only in intercepted test responses; never in public assets.
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
// A 0.4-second gray H.264 fixture, generated solely to test media loading.
const videoFixture = Buffer.from(
  "AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAxNtZGF0AAACrgYF//+q3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NCByMzEwOCAzMWUxOWY5IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyMyAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTEgcmVmPTMgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MzoweDExMyBtZT1oZXggc3VibWU9NyBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MSA4eDhkY3Q9MSBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29mZnNldD0tMiB0aHJlYWRzPTMgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRlcmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIGNvbnN0cmFpbmVkX2ludHJhPTAgYmZyYW1lcz0zIGJfcHlyYW1pZD0yIGJfYWRhcHQ9MSBiX2JpYXM9MCBkaXJlY3Q9MSB3ZWlnaHRiPTEgb3Blbl9nb3A9MCB3ZWlnaHRwPTIga2V5aW50PTI1MCBrZXlpbnRfbWluPTEwIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAALGWIhAA///73aJ8CM4qA5JXFJdtPgf+rZ5KH2ySSlKyqMJd0MvAtYAEaBm8dAAAAC0GaI2xDf/6nhAHHAAAACUGeQXiG/wCUgQAAAAkBnmJqQ38AlIAAAANibW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAAZAAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAo10cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAAZAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAKAAAABaAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAGQAAAIAAABAAAAAAIFbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAEABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABsG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAXBzdGJsAAAAwHN0c2QAAAAAAAAAAQAAALBhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAKAAWgBIAAAASAAAAAAAAAABFUxhdmM2MS4xOS4xMDEgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAANmF2Y0MBZAAK/+EAGWdkAAqs2UKN+TARAAADAAEAAAMAFA8SJZYBAAZo6+PLIsD9+PgAAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAAAAAAAPNwAAAAAAAAAGHN0dHMAAAAAAAAAAQAAAAQAAAQAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAAoY3R0cwAAAAAAAAADAAAAAQAACAAAAAABAAAQAAAAAAIAAAQAAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAEAAAAAQAAACRzdHN6AAAAAAAAAAAAAAAEAAAC4gAAAA8AAAANAAAADQAAABRzdGNvAAAAAAAAAAEAAAAwAAAAYXVkdGEAAABZbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAsaWxzdAAAACSpdG9vAAAAHGRhdGEAAAABAAAAAExhdmY2MS43LjEwMw==",
  "base64",
);
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await b.newContext();
const config = {
  profile: { resume: "__test/public-resume.pdf" },
  evidence: {
    offhour: {
      gallery: [
        {
          src: "__test/screen.svg",
          alt: "Test fixture screen",
          caption: "Test fixture caption",
        },
      ],
      artifacts: [
        { kind: "code", src: "__test/snippet.txt", label: "Test code" },
        {
          kind: "download",
          src: "__test/workbook.xlsx",
          label: "Test workbook",
        },
        { kind: "video", src: "__test/video.mp4", label: "Test video" },
      ],
      sections: [{ title: "Test role", text: "Fixture text" }],
    },
  },
};
await context.route("**/js/config.js", (route) =>
  route.fulfill({
    contentType: "text/javascript",
    body: `export const profile=${JSON.stringify(config.profile)};export const evidence=${JSON.stringify(config.evidence)};`,
  }),
);
await context.route("**/__test/*", async (route) => {
  const file = new URL(route.request().url()).pathname.split("/").pop();
  if (file === "screen.svg")
    return route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="gray"/></svg>',
    });
  if (file === "video.mp4")
    return route.fulfill({ contentType: "video/mp4", body: videoFixture });
  return route.fulfill({
    contentType: "text/plain",
    body:
      file === "snippet.txt"
        ? "<script>window.executed=true</script>"
        : "Test-only response",
  });
});
const p = await context.newPage();
await p.goto("http://127.0.0.1:3000/projects/offhour.html");
await p.locator(".evidence-gallery img").waitFor();
await p.locator(".project-evidence pre").waitFor();
await p.locator(".project-evidence video").waitFor();
assert.equal(await p.locator(".project-evidence pre script").count(), 0);
assert.equal(await p.evaluate(() => window.executed), undefined);
assert.match(await p.locator(".project-evidence pre").innerText(), /<script>/);
assert.equal(
  await p.locator(".project-evidence video").evaluate((v) => v.videoWidth),
  160,
);
assert.equal(
  await p.getByRole("link", { name: "Test workbook" }).getAttribute("download"),
  "",
);
const popupPromise = p.waitForEvent("popup");
await p.locator("[data-resume]").first().click();
const popup = await popupPromise;
await popup.waitForLoadState();
assert.match(popup.url(), /__test\/public-resume.pdf$/);
assert.equal(
  await p
    .getByRole("link", { name: "Download résumé PDF" })
    .getAttribute("download"),
  "Pranjal-Patel-Resume.pdf",
);
assert.equal(await popup.evaluate(() => window.opener), null);
console.log(
  "PASS: supplied gallery/code/video/workbook sections, non-executable code rendering, PDF new-tab target, noopener and download filename (test-only responses).",
);
await b.close();
