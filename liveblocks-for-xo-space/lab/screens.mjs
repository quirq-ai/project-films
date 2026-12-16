#!/usr/bin/env node
// Two real pages of XO Space, opened at different moments. How long until each shows a finished job?
//
//   node screens.mjs <xo-space port> <tries> [folder for pictures]
//
// Two windows of headless Chrome stand in for two people: Nina's is a laptop's size, Tom's a phone's. The
// page is XO Space's own Activity page, untouched. This script only opens it, picks the project, and looks.
// The job changes through XO Space's own address, as an agent changes it. Before every try the phone's
// page is closed and opened again, at any moment, and the job is finished at any moment after that.
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [port, tries, pictures] = process.argv.slice(2);
const film = path.resolve(import.meta.dirname, "..");
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome, chromeFlags } = await import(path.join(film, "scripts/chrome.mjs"));
const base = `http://127.0.0.1:${port}`, todos = `${base}/api/xo-projects/night-market/todos`;
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000)), now = () => Date.now() / 1000;
const send = (url, method, body) => fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.json());
const list = async () => Object.values((await (await fetch(todos)).json()).sessions).flatMap((s) => s.todos);
const poster = (await list()).find((t) => t.content === "Make the poster").id;
const become = (status) => send(`${todos}/${poster}`, "PATCH", { status });

await send(`${base}/space/theme`, "PUT", { theme: "linen" });       // one of the five looks it comes with
async function open(width, height, scale) {
  const own = fs.mkdtempSync(path.join(os.tmpdir(), "screen-"));
  const browser = await puppeteer.launch({ executablePath: chrome(), headless: true, userDataDir: own,
    args: [...chromeFlags(chrome()), "--hide-scrollbars", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  const page = await browser.newPage(), me = { page, asked: [], shown: [], close: () => browser.close().then(() => fs.rmSync(own, { recursive: true, force: true })) };
  await page.setViewport({ width, height, deviceScaleFactor: scale, isMobile: width < 500, hasTouch: width < 500 });
  page.on("request", (r) => r.url() === todos && me.asked.push(now()));
  await page.exposeFunction("shows", (status) => me.shown.at(-1)?.status !== status && me.shown.push({ at: now(), status }));
  await page.goto(`${base}/space/#/inbox/activity`);
  await page.waitForSelector('[data-activity-project-filter] option[value="night-market"]', { timeout: 60000 });
  await page.select("[data-activity-project-filter]", "night-market");
  await page.waitForSelector("[data-activity-todo-rows] .iac-todo");
  await page.evaluate(() => {
    const look = () => { for (const row of document.querySelectorAll("[data-activity-todo-rows] .iac-todo"))
      if (row.querySelector(".iac-todo-content").textContent === "Make the poster") window.shows(row.querySelector(".iac-todo-status").textContent); };
    new MutationObserver(look).observe(document.querySelector("[data-activity-todo-rows]"), { childList: true, subtree: true }); look();
  });
  return me;
}
const says = (s) => s.shown.at(-1)?.status;

const laptop = await open(1280, 800, 2), apart = [], waits = [], gaps = [];
for (let k = 1; k <= Number(tries); k++) {
  await become("in_progress"); await sleep(Math.random() * 30);
  const phone = await open(390, 780, 3), both = [laptop, phone];
  while (!both.every((s) => says(s) === "in progress")) await sleep(0.05);
  await sleep(Math.random() * 30);
  await become("completed"); const t = now();
  const knew = (s) => s.shown.find((x) => x.at > t - 0.05 && x.status === "completed")?.at;
  for (let shot = !pictures; !both.every(knew); await sleep(0.02)) {
    if (shot || !both.some(knew)) continue;                          // the same moment, two answers: take both
    shot = true; await sleep(0.4);
    if (!both.every(knew)) await Promise.all(both.map((s) => s.page.screenshot({ path: path.join(pictures, `try-${k}-${s === laptop ? "laptop" : "phone"}.png`) })));
  }
  const [a, b] = both.map((s) => knew(s) - t);
  apart.push(Math.abs(a - b)); waits.push(a, b);
  console.log(`   try ${String(k).padStart(2)}  Nina's screen shows it after ${a.toFixed(1).padStart(4)} s, Tom's after ${b.toFixed(1).padStart(4)} s: two answers for ${Math.abs(a - b).toFixed(1).padStart(4)} s`);
  gaps.push(...phone.asked.slice(2).map((x, i) => x - phone.asked[i + 1])); await phone.close();
}
gaps.push(...laptop.asked.slice(2).map((x, i) => x - laptop.asked[i + 1]));
const mean = (x) => x.reduce((p, q) => p + q, 0) / x.length;
console.log(`   a screen asks for the list every ${Math.min(...gaps).toFixed(1)} to ${Math.max(...gaps).toFixed(1)} s, from the moment it was opened`);
console.log(`   ${tries} tries: a screen shows it after ${Math.min(...waits).toFixed(1)} to ${Math.max(...waits).toFixed(1)} s; two answers for ${mean(apart).toFixed(1)} s on average, ${Math.max(...apart).toFixed(1)} s at most`);
await laptop.close();
