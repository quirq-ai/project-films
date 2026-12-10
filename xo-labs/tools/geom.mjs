// Measures where the live site's words sit on a 1600x1000 page, for the callouts of frames
// 02 (the hero) and 07 (the Products panel). Reads the DOM only; changes nothing.
//
//   node tools/geom.mjs

import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const URL = "https://exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl/";
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "xolabs-geom-")),
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--use-angle=metal"],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// rects of an element, and of phrases inside an element's text (one rect per line)
const measure = (sel, phrases = []) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = (b) => [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)];
  const out = { box: r(el.getBoundingClientRect()), text: el.textContent.trim().slice(0, 120) };
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const p of phrases) {
    for (const n of nodes) {
      const i = n.textContent.indexOf(p);
      if (i < 0) continue;
      const rg = document.createRange();
      rg.setStart(n, i);
      rg.setEnd(n, i + p.length);
      out[p] = Array.from(rg.getClientRects()).map(r);
      break;
    }
  }
  return out;
};

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForSelector(".globe-label", { timeout: 90000 });
  await sleep(1500);
  const home = {};
  for (const [k, sel, ph] of [
    ["eyebrow", "#hero-eyebrow-text", ["XO Labs", "Workspaces for AI agents"]],
    ["lead", "#hero-lead", []],
    ["rot", "#rot-text", []],
    ["sub", "#hero-sub", ["Containerized workspaces for AI agents", "workspaces for AI agents", "the platform to launch", "plus the platform to launch", "and manage them"]],
    ["introName", ".intro-name", []],
    ["introLine", ".intro-line", ["We build workspaces for AI agents."]],
    ["hint", ".drag-hint", []],
    ["builtFor", "#built-for", []],
  ]) home[k] = await page.evaluate(measure, sel, ph);
  // the rotator's full first word, typed on: wait for it
  await page.waitForFunction(() => document.querySelector("#rot-text").textContent === "agent workspaces.", { timeout: 30000, polling: 20 });
  home.rotFull = await page.evaluate(measure, "#rot-text", []);
  console.log(JSON.stringify({ home }, null, 1));

  await page.goto(URL + "#products", { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForSelector("body.panel-open", { timeout: 90000 });
  await sleep(2500);
  const panel = {};
  for (const [k, sel, ph] of [
    ["title", "#panel-title", []],
    ["count", "#panel-count", []],
    ["intro", "#panel-intro p", ["Two layers that stack", "Coworker is the workspace", "Swarm is the platform", "Swarm is the platform that runs a fleet of", "them."]],
    ["panel", "#panel", []],
    ["firstCard", "#cards .card", []],
  ]) panel[k] = await page.evaluate(measure, sel, ph);
  console.log(JSON.stringify({ panel }, null, 1));
} finally {
  await browser.close();
}
