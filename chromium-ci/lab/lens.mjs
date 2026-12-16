// The same click as in run.mjs, seen closer: the part of the box round the cursor, taken by the same
// two Chromes at five dots to the point instead of two, so that the film's magnifying glass shows
// real letters and a real cursor and not an enlarged picture. Writes shots/lens-158-quiet.png,
// shots/lens-158-cursor.png and shots/lens-159-quiet.png, 425 by 425 dots.
//
//   node lab/lens.mjs
import puppeteer from "puppeteer-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const scratch = path.resolve(here, "../.hyperframes/lab-homes");
const shots = path.join(here, "shots");
fs.mkdirSync(scratch, { recursive: true });
const CHROMES = [
  ["158", `${os.homedir()}/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.88/chrome-headless-shell-mac-arm64/chrome-headless-shell`],
  ["159", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"],
];
const CLIP = { x: 139, y: 301, width: 85, height: 85 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [name, exe] of CHROMES) {
  const home = fs.mkdtempSync(path.join(scratch, "home-"));
  const br = await puppeteer.launch({
    executablePath: exe, headless: true, userDataDir: path.join(home, "profile"),
    env: { PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" },
    args: ["--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-sync", "--lang=en-US", "--host-resolver-rules=MAP * ~NOTFOUND"],
  });
  const p = await br.newPage();
  await p.setViewport({ width: 800, height: 460, deviceScaleFactor: 5 });
  await p.goto("file://" + path.join(here, "page.html"));
  await p.bringToFront();
  const r = await (await p.$("#box")).boundingBox();
  const before = Buffer.from(await p.screenshot({ clip: CLIP }));
  await p.mouse.click(r.x + 118, r.y + r.height / 2);
  const t0 = performance.now();
  let n = 0, cursor = null;
  while (performance.now() - t0 < 4000) { const s = Buffer.from(await p.screenshot({ clip: CLIP })); n++; if (!s.equals(before)) cursor = s; await sleep(30); }
  fs.writeFileSync(path.join(shots, `lens-${name}-quiet.png`), before);
  if (cursor) fs.writeFileSync(path.join(shots, `lens-${name}-cursor.png`), cursor);
  console.log(`Chrome ${(await br.version()).split("/")[1]}: ${n} pictures in 4 seconds, ${cursor ? "a cursor in some of them" : "every one the same as before the click"}`);
  await br.close();
}
// As in run.mjs: only helpers of these two Chromes that carry our scratch folder are ours to stop.
const programs = CHROMES.map(([, exe]) => (exe.includes(".app/") ? `${exe.split(".app/")[0]}.app/` : `${path.dirname(exe)}/`));
for (const line of execFileSync("ps", ["-axww", "-o", "pid=,command="], { maxBuffer: 1 << 28 }).toString().split("\n")) {
  const [, pid, command] = line.match(/^\s*(\d+) (.*)$/) ?? [];
  if (!pid || !programs.some((p) => command.startsWith(p)) || !command.includes(`=${scratch}/home-`)) continue;
  try { process.kill(+pid); } catch { /* already gone */ }
}
await sleep(800);
fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
process.exit(0);
