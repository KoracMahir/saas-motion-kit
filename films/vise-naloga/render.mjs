#!/usr/bin/env node
/**
 * Seek-safe render: pose window.__timelines.main at 30 fps and pipe JPEGs to ffmpeg.
 * Usage: node render.mjs [out.mp4] [http://127.0.0.1:PORT/index.html]
 */
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const OUT = process.argv[2] || "renders/vise-naloga-silent.mp4";
const URL = process.argv[3] || "http://127.0.0.1:8766/index.html";
const FPS = 30;
const DUR = 64;
const TOTAL = FPS * DUR;

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForFunction(() => window.__ready === true, { timeout: 30000 });

const ff = spawn(
  "ffmpeg",
  [
    "-y",
    "-f", "image2pipe",
    "-framerate", String(FPS),
    "-i", "-",
    "-c:v", "libx264",
    "-preset", "fast",
    "-crf", "18",
    "-pix_fmt", "yuv420p",
    "-profile:v", "high",
    "-movflags", "+faststart",
    OUT,
  ],
  { stdio: ["pipe", "inherit", "inherit"] },
);

for (let i = 0; i < TOTAL; i++) {
  const t = i / FPS;
  await page.evaluate((time) => {
    if (typeof window.__seek === "function") window.__seek(time);
    else if (window.__timelines?.main) window.__timelines.main.seek(time, false);
  }, t);
  const buf = await page.screenshot({ type: "jpeg", quality: 86, omitBackground: false });
  if (!ff.stdin.write(buf)) {
    await new Promise((r) => ff.stdin.once("drain", r));
  }
  if (i % 150 === 0) console.error(`frame ${i}/${TOTAL} t=${t.toFixed(2)}`);
}
ff.stdin.end();
await new Promise((resolve, reject) => {
  ff.on("close", (code) => (code === 0 ? resolve() : reject(new Error("ffmpeg " + code))));
});
await browser.close();
console.error("wrote", OUT);
