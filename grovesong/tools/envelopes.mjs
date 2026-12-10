// The shape of each instrument's D4, for the voices plate: Grovesong's own voice functions
// (Iw and the nine voices it picks from, cut unchanged from the served bundle as in
// tools/notes.mjs) each play one D4 (293.66 Hz) dry into an OfflineAudioContext in headless
// Chrome, without the engine's reverb and compressor, so the drawing is the instrument alone.
// Writes tools/out/envelopes.json: per voice, the peak level in 10 ms steps for 1.8 s, and
// the first 14 ms of the wave.
//
//   node tools/envelopes.mjs .src/served/assets/index-MnVsmvq2.js

import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const bundle = fs.readFileSync(process.argv[2], "utf8");
const a = bundle.indexOf("ww=[{id:`bells`");
const b = bundle.indexOf("var fT=", a);
if (a < 0 || b < 0) throw new Error("the bundle no longer has the instrument list or the world code where expected");
const CODE = "var " + bundle.slice(a, b);

const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const browser = await puppeteer.launch({ executablePath: chrome(), headless: true });
let out;
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(`  page exception: ${e.message}`));
  await page.goto("about:blank");
  await page.addScriptTag({ content: `window.__grove = (function () { ${CODE}\nreturn { ww, Iw }; })();` });
  out = await page.evaluate(async () => {
    const SR = 48000, SECS = 1.8, D4 = 440 * 2 ** ((62 - 69) / 12);
    const res = {};
    let seed = 7;
    for (const v of window.__grove.ww) {
      let s = (seed += 101) >>> 0;
      Math.random = function () { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const ctx = new OfflineAudioContext(1, Math.ceil(SR * SECS), SR);
      window.__grove.Iw(ctx, v.id, D4, 0.005, ctx.destination, 1);
      const buf = await ctx.startRendering();
      const x = buf.getChannelData(0);
      const step = SR / 100, env = [];
      for (let i = 0; i < x.length; i += step) {
        let m = 0;
        for (let j = i; j < Math.min(x.length, i + step); j++) m = Math.max(m, Math.abs(x[j]));
        env.push(+m.toFixed(5));
      }
      const wave = [];
      const w0 = Math.round(0.06 * SR); // 60 ms in, past the attack
      for (let j = 0; j < Math.round(0.014 * SR); j += 4) wave.push(+x[w0 + j].toFixed(5));
      res[v.id] = { name: v.name, place: v.place, env, wave, peak: Math.max(...env) };
    }
    return { hz: D4, sampleRate: SR, stepMs: 10, waveFromMs: 60, waveStepSamples: 4, voices: res };
  });
} finally {
  await browser.close();
}
fs.writeFileSync(path.join(film, "tools/out/envelopes.json"), JSON.stringify(out));
for (const [id, v] of Object.entries(out.voices)) {
  const db = (x) => (x > 0 ? (20 * Math.log10(x)).toFixed(1) : "-inf");
  const t60 = v.env.findIndex((x, i) => i > 5 && x < v.peak / 1000);
  console.log(`${id.padEnd(8)} peak ${db(v.peak)} dBFS, under -60 dB after ${t60 < 0 ? ">1.8" : (t60 / 100).toFixed(2)} s`);
}
