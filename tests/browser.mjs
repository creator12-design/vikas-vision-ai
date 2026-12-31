import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
  headless: true,
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:8000");
  await page.locator(".quick .primary").waitFor({ timeout: 10000 });
  assert.equal(await page.getByRole("combobox").count(), 1);
  for (let width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({
      path: "outputs/studio" + width + ".png",
      fullPage: true,
    });
  }
  assert.equal(await page.getByText(/Colab/i).count(), 0);
  assert.equal(
    await page.getByRole("button", { name: "Generate & Download MP4" }).count(),
    1,
  );
  assert.equal(await page.locator(".quick video").count(), 0);
  await page.getByRole("button", { name: "Editor", exact: true }).click();
  await page.getByText("Add scene").click();
  await page.getByLabel("Scene prompt").fill("A morning walk");
  await page.getByRole("button", { name: "Audio", exact: true }).click();
  await page.getByText("+ Dialogue").click();
  await page.getByLabel("Speech").fill("Hello");
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  await browser.close();
}
