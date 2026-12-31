import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const base = "http://127.0.0.1:" + process.argv[2];
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
  headless: true,
});
try {
  const page = await browser.newPage(); page.setDefaultTimeout(60000); console.log('Browser ready');
  const errors = [],
    downloads = [],
    ids = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("download", (d) => downloads.push(d.url()));
  const uploaded = await page.request.post(base + "/api/upload", {
    multipart: {
      file: {
        name: "fixture.png",
        mimeType: "image/png",
        buffer: await readFile(process.env.VISION_DATA + "/fixture.png"),
      },
    },
  });
  assert(uploaded.ok());
  const source = (await uploaded.json()).file;
  // Exercise the real queue and encoder using a test image instead of AI inference.
  await page.route("**/api/hardware", (route) =>
    route.fulfill({ json: { gpu: [], cpu_enabled: true } }),
  );
  await page.route("**/api/generate", async (route) => {
    const data = route.request().postDataJSON();
    assert.equal(data.auto_timing, true);
    assert.equal(data.seconds, undefined);
    assert.equal(data.scenes, undefined);
    assert.equal(data.prompt, "Test sunset");
    const response = await route.fetch({
      data: { ...data, scenes: [{ source, seconds: 1 }] },
    });
    ids.push((await response.json()).job_id);
    await route.fulfill({ response });
  });
  await page.goto(base);
  await page.getByLabel("Prompt").fill("Test sunset");
  assert.equal(await page.getByLabel("Duration").count(), 0);
  await page.getByRole("checkbox").check();
  const quick = page.getByRole("button", { name: "Generate & Download MP4" });
  async function check(button, reload = false) {
    const done = page.waitForEvent("download", { timeout: 90000 });
    await button.click();
    if (reload) {
      await page.waitForFunction(() =>
        sessionStorage.getItem("vision.pendingMp4"),
      );
      await page.reload();
    }
    const d = await done; console.log('Checked download', downloads.length);
    const bytes = await readFile(await d.path());
    assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
    assert(d.suggestedFilename().endsWith(".mp4"));
    assert.equal(
      await page.evaluate(() => sessionStorage.getItem("vision.pendingMp4")),
      null,
    );
  }
  await check(quick);
  const review = page.getByRole("region", { name: "Video feedback" });
  await review.getByText(/Kuch change karna hai/).waitFor();
  await review.getByText("Nahi, theek hai").click();
  assert.equal(await review.count(), 0);
  await check(quick, true);
  await review.getByText("Haan, change karo").click();
  const command = review.getByLabel("Video mein kya badlein");
  await command.fill("unknown command");
  assert(await review.getByText("Naya version banayein").isDisabled());
  await command.fill("music kam karo");
  const revision = page.waitForRequest("**/api/render");
  await check(review.getByText("Naya version banayein"));
  const patch = (await revision).postDataJSON();
  assert.equal(patch.music_volume, 0.125);
  assert.equal(patch.scenes[0].source, source);
  assert.equal(patch.prompt, "Test sunset");
  assert((await page.request.get(downloads[1])).ok());
  await review.getByText("Haan, change karo").waitFor();
  assert.equal(new Set(ids).size, 2);
  await page.getByRole("button", { name: "Editor", exact: true }).click();
  await check(page.getByRole("button", { name: "Export & Download MP4" }));
  await review.getByText("Haan, change karo").waitFor();
  assert.equal(new Set(downloads).size, 4);
  await page.getByText("Simple mode").click();
  await page.getByRole("checkbox").check();
  for (const state of ["failed", "cancelled"]) {
    const id = state.padEnd(32, "a");
    await page.route(
      "**/api/generate",
      (route) => route.fulfill({ json: { job_id: id } }),
      { times: 1 },
    );
    await page.route("**/api/events/" + id, (route) =>
      route.fulfill({
        contentType: "text/event-stream",
        body: "data: " + JSON.stringify({ id, state, message: state }) + "\n\n",
      }),
    );
    await quick.click();
    await page
      .waitForResponse("**/api/events/" + id, { timeout: 3000 })
      .catch(() => {});
    await page.waitForFunction(
      () => sessionStorage.getItem("vision.pendingMp4") === null,
    );
    await quick.waitFor();
    assert.equal(await review.count(), 0);
  }
  assert.equal(downloads.length, 4);
  await page.unroute("**/api/generate");
  await page.getByLabel("Prompt").fill("A quiet forest");
  await page.locator(".photos summary").click();
  const photo = page.getByLabel("Photo for line 1");
  const fixture = process.env.VISION_DATA + "/fixture.png";
  await photo.setInputFiles(fixture);
  const thumb = page.locator(".photoRow img");
  await thumb.waitFor();
  const original = await thumb.getAttribute("src");
  await photo.setInputFiles(fixture);
  await page.waitForFunction(
    (old) =>
      document.querySelector(".photoRow img")?.getAttribute("src") !== old,
    original,
  );
  await page.getByLabel("Remove photo 1").click();
  await thumb.waitFor({ state: "detached" });
  await photo.setInputFiles(fixture);
  await thumb.waitFor();
  await page.getByLabel("Prompt").fill("A city\nA quiet forest");
  await page.getByLabel("Remove photo 2").waitFor();
  await photo.setInputFiles(fixture);
  await page.locator(".photoRow img").nth(1).waitFor();
  await check(quick);
  assert.equal(downloads.length, 5);
  await page.getByRole("button", { name: /Upload Multiple Photos/ }).click();
  await page
    .getByLabel("Upload Multiple Photos")
    .setInputFiles([fixture, fixture]);
  const cards = page.locator(".photoCard img");
  await cards.nth(1).waitFor();
  const first = await cards.first().getAttribute("src");
  await page.getByLabel("Move right 1").click();
  await page.waitForFunction(
    (id) =>
      document.querySelectorAll(".photoCard img")[1].getAttribute("src") === id,
    first,
  );
  await page.getByLabel("Replace photo 2").setInputFiles(fixture);
  await page.waitForFunction(
    (id) =>
      document.querySelectorAll(".photoCard img")[1].getAttribute("src") !== id,
    first,
  );
  await page.getByLabel("Delete photo 1").click();
  await cards.nth(1).waitFor({ state: "detached" });
  const transfer = await page.evaluateHandle(
    (bytes) => {
      const dt = new DataTransfer();
      dt.items.add(
        new File([new Uint8Array(bytes)], "drop.png", { type: "image/png" }),
      );
      return dt;
    },
    Array.from(await readFile(fixture)),
  );
  await page
    .locator(".dropPhotos")
    .dispatchEvent("drop", { dataTransfer: transfer });
  await cards.nth(1).waitFor();
  await page.getByLabel("Complete script").fill("Tara: Hello!");
  await page.reload();
  await cards.nth(1).waitFor();
  assert.equal(
    await page.getByLabel("Complete script").inputValue(),
    "Tara: Hello!",
  );
  await page.setViewportSize({ width: 390, height: 900 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.locator(".photoStatus").waitFor();
  assert(
    await page.getByRole("button", { name: "Generate AI video" }).isDisabled(),
  );
  // Use the real earlier fixture export only to verify handling of GPU responses.
  const fixtureJob = await (
    await page.request.get(base + "/api/status/" + ids[0])
  ).json();
  const seeds = [];
  await page.route("**/api/photo-support", (route) =>
    route.fulfill({
      json: { ready: true, remote: true, lip: true, missing: [] },
    }),
  );
  await page.route("**/api/photo-video", async (route) => {
    const request = route.request().postDataJSON();
    assert.equal(request.prompt, "Tara: Hello!");
    assert(
      request.album &&
        request.voiceover &&
        request.lipsync &&
        request.subtitles,
    );
    seeds.push(request.seed);
    const id = String(seeds.length).padStart(32, "a");
    const event = {
      id,
      kind: "photo-video",
      request,
      state: "done",
      result: {
        file: fixtureJob.result.file,
        shots: [{ photo: 2, seconds: 1 }],
      },
    };
    await page.route("**/api/events/" + id, (r) =>
      r.fulfill({
        contentType: "text/event-stream",
        body: "data: " + JSON.stringify(event) + "\n\n",
      }),
    );
    await route.fulfill({ json: { job_id: id } });
  });
  await page.getByText("Check setup").click();
  await page.getByLabel("Lip-sync").check();
  await page.getByLabel(/I have permission/).check();
  await check(page.getByRole("button", { name: "Generate AI video" }));
  await page.locator(".photoStudio video").waitFor();
  await review.getByText("Haan, change karo").waitFor();
  await page.getByRole("link", { name: "Download MP4" }).waitFor();
  await check(page.getByRole("button", { name: "Regenerate video" }));
  assert.equal(new Set(seeds).size, 2);
  await review.getByText("Haan, change karo").click();
  await review.getByText("Shorts banao").click();
  const updated = page.waitForRequest("**/api/photo-video");
  await check(review.getByText("Naya version banayein"));
  assert.equal((await updated).postDataJSON().ratio, "9:16");
  await review.getByText("Nahi, theek hai").click();
  assert.deepEqual(errors, []);
  console.log(
    "Passed: repeat prompt, refresh, Editor MP4, failure, cancellation and script photo upload, replacement, removal and export.",
  );
} finally {
  await browser.close();
}
