#!/usr/bin/env node
/**
 * Repeatable capture of the Radni nalozi measurement-edit flow.
 *
 * Credentials: DEMO_EMAIL + DEMO_PASSWORD, or scrape DEMO_APP_URL
 * (https://demo-podaci-juzn.pages.cursorusercontent.com/) for the
 * Stolarija Hadžić owner. Login is NOT recorded.
 *
 * Preferred nalog: "Ormar za hodnik". Fallback: first nalog whose
 * Širina field is 180 cm (live demo: "Tri kuhinje za apartmane").
 *
 * Recording starts on the Nalozi list after login + data prep.
 * After capture, Širina is restored so the script can re-run.
 *
 * Env:
 *   DEMO_APP_URL   credentials sheet (default: the Cursor demo-podaci page)
 *   LOGIN_URL      default https://radninalozi.ba/login
 *   DEMO_EMAIL / DEMO_PASSWORD
 *   OUT_DIR        default: ./raw
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEMO_APP_URL =
  process.env.DEMO_APP_URL ||
  "https://demo-podaci-juzn.pages.cursorusercontent.com/";
const LOGIN_URL = process.env.LOGIN_URL || "https://radninalozi.ba/login";
const PREFERRED_TITLE = "Ormar za hodnik";
const FALLBACK_TITLE = "Tri kuhinje za apartmane";
const FROM_VALUE = "180 cm";
const TO_VALUE = "185 cm";
const VIEW = { width: 1440, height: 1080 };
const OUT_DIR = path.resolve(process.env.OUT_DIR || path.join(__dirname, "raw"));

fs.mkdirSync(OUT_DIR, { recursive: true });

function log(...args) {
  console.log(new Date().toISOString(), ...args);
}

async function scrapeOwner(page) {
  if (process.env.DEMO_EMAIL && process.env.DEMO_PASSWORD) {
    return { email: process.env.DEMO_EMAIL, password: process.env.DEMO_PASSWORD, source: "env" };
  }
  await page.goto(DEMO_APP_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  const users = [];
  for (const frame of page.frames()) {
    const found = await frame
      .evaluate(() => {
        const out = [];
        for (const table of document.querySelectorAll("table")) {
          const headers = [...table.querySelectorAll("th")].map((th) =>
            th.innerText.trim().toLowerCase(),
          );
          const iEmail = headers.findIndex((h) => h.includes("email"));
          const iPass = headers.findIndex((h) => h.includes("lozink"));
          const iRole = headers.findIndex((h) => h.includes("ulog"));
          const iName = headers.findIndex((h) => h.includes("ime"));
          if (iEmail < 0 || iPass < 0) continue;
          for (const tr of table.querySelectorAll("tr")) {
            const tds = [...tr.querySelectorAll("td")];
            if (tds.length < 3) continue;
            out.push({
              name: iName >= 0 ? tds[iName]?.innerText.trim() : "",
              email: tds[iEmail]?.innerText.trim(),
              password: tds[iPass]?.innerText.trim(),
              role: iRole >= 0 ? tds[iRole]?.innerText.trim() : "",
            });
          }
        }
        return out;
      })
      .catch(() => []);
    users.push(...found);
  }
  const owner =
    users.find(
      (u) =>
        /vlasnik/i.test(u.role) &&
        /stolarija|hadzic|hadžić/i.test(`${u.email} ${u.name}`),
    ) || users.find((u) => /vlasnik/i.test(u.role));
  if (!owner?.email || !owner?.password) {
    throw new Error("Could not scrape demo owner credentials from DEMO_APP_URL");
  }
  return { email: owner.email, password: owner.password, name: owner.name, source: "demo-sheet" };
}

async function login(page, creds) {
  await page.goto(LOGIN_URL, { waitUntil: "networkidle", timeout: 60000 });
  await page.locator("#email").waitFor({ timeout: 30000 });
  // Wait for Next.js hydration so the form does not native-GET the password.
  await page.getByRole("button", { name: /Prijavi se/ }).waitFor({ timeout: 15000 });
  await page.waitForTimeout(4000);
  await page.locator("#email").fill(creds.email);
  await page.locator("#password").fill(creds.password);
  await page.getByRole("button", { name: /Prijavi se/ }).click();
  try {
    await page.waitForURL((url) => url.pathname.startsWith("/app"), {
      timeout: 45000,
    });
  } catch (err) {
    const leaked = /password=/i.test(page.url());
    throw new Error(
      leaked
        ? "Login form submitted before hydration (password query). Retry."
        : `Login did not reach /app (${err.message})`,
    );
  }
  log("logged in as", creds.email);
}

async function openNalozi(page) {
  const link = page.getByRole("link", { name: /^Nalozi$/ });
  if (await link.count()) {
    await link.first().click();
  } else {
    await page.goto(new URL("/app/orders", page.url()).toString(), {
      waitUntil: "domcontentloaded",
    });
  }
  await page.getByText(/Broj ili naslov naloga|Novi nalog/i).first().waitFor({ timeout: 30000 });
}

async function sirinaInput(page) {
  const labeled = page.getByLabel(/^Širina$/);
  if (await labeled.count()) return labeled.first();
  const byText = page.locator("label", { hasText: /^Širina$/ });
  if (await byText.count()) {
    const forId = await byText.first().getAttribute("for");
    if (forId) return page.locator(`#${forId}`);
    return byText.first().locator("xpath=following::input[1]");
  }
  throw new Error("Širina field not found");
}

async function setSirina(page, value) {
  const input = await sirinaInput(page);
  await input.click({ clickCount: 3 });
  await input.fill(value);
  await page.getByRole("button", { name: /Sačuvaj izmjene/i }).click();
  await page.waitForTimeout(1500);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(800);
  const got = (await (await sirinaInput(page)).inputValue()).trim();
  return got;
}

async function openOrderByTitle(page, title) {
  const search = page.getByPlaceholder(/Broj ili naslov/i);
  if (await search.count()) {
    await search.fill(title);
    const traži = page.getByRole("button", { name: /^Traži$/ });
    if (await traži.count()) await traži.click();
    await page.waitForTimeout(800);
  }
  const row = page.getByText(title, { exact: false }).first();
  if (!(await row.count())) return false;
  await row.click();
  await page.getByRole("button", { name: /Sačuvaj izmjene/i }).waitFor({ timeout: 30000 });
  return true;
}

async function resolveOrder(page) {
  await openNalozi(page);
  if (await page.getByText(PREFERRED_TITLE).count()) {
    const ok = await openOrderByTitle(page, PREFERRED_TITLE);
    if (ok) return { title: PREFERRED_TITLE, preferred: true };
  }
  await openNalozi(page);
  if (await page.getByPlaceholder(/Broj ili naslov/i).count()) {
    await page.getByPlaceholder(/Broj ili naslov/i).fill("");
    const traži = page.getByRole("button", { name: /^Traži$/ });
    if (await traži.count()) await traži.click();
    await page.waitForTimeout(600);
  }
  const ok = await openOrderByTitle(page, FALLBACK_TITLE);
  if (!ok) throw new Error(`Neither "${PREFERRED_TITLE}" nor "${FALLBACK_TITLE}" found`);
  return { title: FALLBACK_TITLE, preferred: false };
}

async function boxOf(locator) {
  const b = await locator.boundingBox();
  if (!b) return null;
  return {
    x: Math.round(b.x),
    y: Math.round(b.y),
    w: Math.round(b.width),
    h: Math.round(b.height),
  };
}

const CURSOR_INIT = `(() => {
  const draw = () => {
    if (document.getElementById("hf-cursor")) return;
    const c = document.createElement("div");
    c.id = "hf-cursor";
    c.setAttribute("data-capture-chrome", "1");
    c.style.cssText = [
      "position:fixed", "left:0", "top:0", "width:22px", "height:22px",
      "margin-left:-4px", "margin-top:-4px",
      "border:3px solid #0F6E56", "background:rgba(15,110,86,.35)",
      "border-radius:50%", "z-index:2147483647", "pointer-events:none",
      "box-shadow:0 0 0 6px rgba(15,110,86,.12)",
    ].join(";");
    document.documentElement.appendChild(c);
    window.addEventListener("mousemove", (e) => {
      c.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    }, true);
    window.addEventListener("mousedown", () => {
      c.style.background = "rgba(15,110,86,.75)";
      c.style.width = "16px";
      c.style.height = "16px";
    }, true);
    window.addEventListener("mouseup", () => {
      c.style.background = "rgba(15,110,86,.35)";
      c.style.width = "22px";
      c.style.height = "22px";
    }, true);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", draw);
  } else draw();
})();`;

async function moveClick(page, locator, steps = 18) {
  const box = await locator.boundingBox();
  if (!box) {
    await locator.click();
    return;
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps });
  await page.waitForTimeout(180);
  await page.mouse.down();
  await page.waitForTimeout(80);
  await page.mouse.up();
}

function toMp4(webm, mp4) {
  const r = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      webm,
      "-an",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      mp4,
    ],
    { encoding: "utf8" },
  );
  if (r.status !== 0) {
    throw new Error("ffmpeg failed: " + (r.stderr || r.stdout));
  }
}

const browser = await chromium.launch({ headless: true });
const prep = await browser.newContext({ viewport: VIEW, locale: "bs-BA" });
const prepPage = await prep.newPage();

try {
  const creds = await scrapeOwner(prepPage);
  log("credential source", creds.source, creds.email);
  await login(prepPage, creds);
  const order = await resolveOrder(prepPage);
  log("order", order);

  let current = (await (await sirinaInput(prepPage)).inputValue()).trim();
  log("Širina before prep", current);
  if (current !== FROM_VALUE) {
    const after = await setSirina(prepPage, FROM_VALUE);
    log("Širina after prep", after);
    if (after !== FROM_VALUE) {
      throw new Error(`Could not prepare Širina to ${FROM_VALUE}, got ${after}`);
    }
  }

  const stateFile = path.join(OUT_DIR, "storage-state.json");
  await prep.storageState({ path: stateFile });
  await prep.close();

  const rec = await browser.newContext({
    viewport: VIEW,
    locale: "bs-BA",
    storageState: stateFile,
    recordVideo: { dir: OUT_DIR, size: VIEW },
  });
  await rec.addInitScript(CURSOR_INIT);
  const page = await rec.newPage();
  const beats = [];
  const t0 = Date.now();
  const mark = async (event, extra = {}) => {
    const t = (Date.now() - t0) / 1000;
    const entry = { t: Number(t.toFixed(3)), event, ...extra };
    beats.push(entry);
    log("beat", entry);
  };

  await page.goto(new URL("/app/orders", LOGIN_URL).toString(), {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.getByText(/Novi nalog/i).first().waitFor({ timeout: 30000 });
  await mark("list-ready", { title: order.title });
  await page.waitForTimeout(2400);

  const search = page.getByPlaceholder(/Broj ili naslov/i);
  if (await search.count()) {
    await moveClick(page, search);
    await mark("click-search");
    await page.waitForTimeout(200);
    await search.fill("");
    await search.pressSequentially(order.title, { delay: 70 });
    await mark("typed-search", { title: order.title });
    const traži = page.getByRole("button", { name: /^Traži$/ });
    if (await traži.count()) {
      await moveClick(page, traži);
      await mark("click-trazi");
    }
    await page.waitForTimeout(1400);
  }

  const row = page.getByText(order.title, { exact: false }).first();
  await row.waitFor({ timeout: 15000 });
  await mark("row-visible", { box: await boxOf(row) });
  await page.waitForTimeout(1200);
  await moveClick(page, row);
  await mark("click-order");
  await page.getByRole("button", { name: /Sačuvaj izmjene/i }).waitFor({ timeout: 30000 });
  await mark("detail-ready");
  await page.waitForTimeout(2000);

  const input = await sirinaInput(page);
  await input.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await mark("sirina-in-view", {
    value: (await input.inputValue()).trim(),
    box: await boxOf(input),
    saveBox: await boxOf(page.getByRole("button", { name: /Sačuvaj izmjene/i })),
  });
  await moveClick(page, input);
  await mark("click-sirina");
  await page.waitForTimeout(250);
  await page.keyboard.down("Control");
  await page.keyboard.press("KeyA");
  await page.keyboard.up("Control");
  await page.waitForTimeout(150);
  await page.keyboard.press("Backspace");
  await page.keyboard.type(TO_VALUE, { delay: 110 });
  await mark("typed-185", { value: TO_VALUE, box: await boxOf(input) });
  await page.waitForTimeout(1400);

  const save = page.getByRole("button", { name: /Sačuvaj izmjene/i });
  await save.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await moveClick(page, save);
  await mark("click-save");
  await page.waitForTimeout(1600);
  const inputAfter = await sirinaInput(page);
  await inputAfter.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(OUT_DIR, "after-save.png") });
  const shown = (await inputAfter.inputValue()).trim();
  await mark("result", { value: shown, box: await boxOf(inputAfter) });
  if (shown !== TO_VALUE) {
    log("WARN saved value is", shown, "expected", TO_VALUE);
  }
  await page.waitForTimeout(3200);
  await mark("hold-end");

  await page.close();
  await rec.close();
  const webms = fs
    .readdirSync(OUT_DIR)
    .filter((f) => f.endsWith(".webm"))
    .map((f) => path.join(OUT_DIR, f));
  if (!webms.length) throw new Error("Playwright wrote no webm");
  webms.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  const destWebm = path.join(OUT_DIR, "mjera-flow.webm");
  if (path.resolve(webms[0]) !== destWebm) {
    fs.copyFileSync(webms[0], destWebm);
    try {
      fs.unlinkSync(webms[0]);
    } catch {
      /* named copy is enough */
    }
  }
  const destMp4 = path.join(OUT_DIR, "mjera-flow.mp4");
  toMp4(destWebm, destMp4);

  const meta = {
    recordedAt: new Date().toISOString(),
    viewport: VIEW,
    order,
    preferredTitleExisted: order.preferred,
    from: FROM_VALUE,
    to: TO_VALUE,
    shownAfterSave: shown,
    beats,
    files: {
      webm: destWebm,
      mp4: destMp4,
      afterSavePng: path.join(OUT_DIR, "after-save.png"),
    },
  };
  fs.writeFileSync(path.join(OUT_DIR, "beats.json"), JSON.stringify(meta, null, 2));
  log("wrote", destMp4);

  const revertCtx = await browser.newContext({
    viewport: VIEW,
    locale: "bs-BA",
    storageState: stateFile,
  });
  const revertPage = await revertCtx.newPage();
  await revertPage.goto(new URL("/app/orders", LOGIN_URL).toString(), {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await openOrderByTitle(revertPage, order.title);
  const restored = await setSirina(revertPage, FROM_VALUE);
  log("Širina restored", restored);
  fs.writeFileSync(
    path.join(OUT_DIR, "restore.json"),
    JSON.stringify({ restored, at: new Date().toISOString() }, null, 2),
  );
  await revertCtx.close();
} finally {
  await browser.close();
}
