// The film's evidence on this Mac: one click in a greyed-out box, in the Chromes already here.
// 153 is from before the change that caused the mistake, 158 has the mistake, 159 has the fix.
// Scratch home folders, no network, made-up page. Writes page.html, out.txt, out.json, shots/.
//
//   node lab/run.mjs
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
fs.rmSync(shots, { recursive: true, force: true });
fs.mkdirSync(shots, { recursive: true });
const H = os.homedir();
const shell = (d) => path.join(d, "chrome-headless-shell-mac-arm64/chrome-headless-shell");
const CHROMES = [
  ["before the mistake", shell(`${H}/Library/Caches/ms-playwright/chromium_headless_shell-1243`), "engine only, no window"],
  ["with the mistake", shell(`${H}/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.88`), "engine only, no window"],
  ["with the fix", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "the Chrome installed on this Mac, run without a window"],
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lines = [];
const say = (s = "") => { lines.push(s); console.log(s); };
const kept = {};

// ---------------------------------------------------------------- the pages
// The film's page. The box sits in a part of the page that can take the focus (tabindex="-1"),
// which is what it takes to see the mistake.
const FILM = `<!doctype html>
<meta charset="utf-8">
<title>Your order</title>
<style>
  body    { margin: 0; background: #fff; color: #222; font: 26px/1.4 Georgia; }
  section { padding: 44px 56px; outline: none; }
  h1      { font-size: 40px; font-weight: 400; margin: 0 0 28px; }
  label   { display: block; margin: 0 0 8px; }
  input   { font: 30px Georgia; width: 620px; box-sizing: border-box; padding: 14px 18px; margin: 0 0 26px; }
</style>
<section tabindex="-1">
  <h1>Your order</h1>
  <label>Name</label>
  <input id="open" value="Ada">
  <label>Discount code</label>
  <input id="box" value="You can't type here" disabled>
</section>
`;
fs.writeFileSync(path.join(here, "page.html"), FILM);
// The fix's own test, frame_caret_test.cc, done by hand: the same three boxes, then the one that
// must still show a cursor.
const CASES = [
  ["<input id='control' disabled value='disabled'>", false],
  ["<input id='control' readonly disabled value='both'>", false],
  ["<textarea id='control' disabled>textarea</textarea>", false],
  ["<input id='control' readonly value='readonly'>", true],
];
const caseFile = (i) => path.join(scratch, `case-${i}.html`);
CASES.forEach(([c], i) => fs.writeFileSync(caseFile(i), `<!doctype html><meta charset="utf-8">
<style>body{margin:30px} section,input,textarea{outline:none!important} input,textarea{font:30px Georgia;padding:10px;border:1px solid #999;color:#555}</style>
<section id="section" tabindex="-1">${c}</section>`));

// ---------------------------------------------------------------- comparing two pictures
const judgeHome = fs.mkdtempSync(path.join(scratch, "home-"));
const launch = (exe, home) => puppeteer.launch({
  executablePath: exe, headless: true, userDataDir: path.join(home, "profile"),
  env: { PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" },
  args: ["--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-sync", "--lang=en-US", "--host-resolver-rules=MAP * ~NOTFOUND"],
});
const judge = await launch(CHROMES[2][1], judgeHome);
const desk = await judge.newPage();
/** Which dots differ between two pictures: how many, and the box around them. */
const diff = (a, b) => desk.evaluate(async (a, b) => {
  const px = async (s) => {
    const im = new Image(); im.src = "data:image/png;base64," + s; await im.decode();
    const c = new OffscreenCanvas(im.width, im.height), x = c.getContext("2d"); x.drawImage(im, 0, 0);
    return [x.getImageData(0, 0, im.width, im.height).data, im.width, im.height];
  };
  const [p, w, h] = await px(a), [q] = await px(b);
  let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < p.length; i += 4) if (p[i] !== q[i] || p[i + 1] !== q[i + 1] || p[i + 2] !== q[i + 2]) {
    const x = (i / 4) % w, y = Math.floor(i / 4 / w); n++;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return n ? { dots: n, wide: x1 - x0 + 1, high: y1 - y0 + 1 } : { dots: 0 };
}, Buffer.from(a).toString("base64"), Buffer.from(b).toString("base64"));

// ---------------------------------------------------------------- one click in each Chrome
say("ONE CLICK IN A GREYED-OUT BOX (lab/page.html), then 6 seconds of watching the box");
say();
for (const [label, exe, note] of CHROMES) {
  const home = fs.mkdtempSync(path.join(scratch, "home-"));
  const br = await launch(exe, home);
  const version = (await br.version()).split("/")[1], major = version.split(".")[0];
  const p = await br.newPage();
  await p.setViewport({ width: 800, height: 460, deviceScaleFactor: 2 });
  await p.goto("file://" + path.join(here, "page.html"));
  await p.bringToFront();
  const r = await (await p.$("#box")).boundingBox();
  const clip = { x: r.x, y: r.y, width: r.width, height: r.height };
  const snap = () => p.screenshot({ clip, encoding: "binary" });
  const before = await snap();
  // click just after "can", in the middle of the sentence
  await p.mouse.click(r.x + 118, r.y + r.height / 2);
  const t0 = performance.now(), seen = [], kinds = new Map();
  while (performance.now() - t0 < 6000) {
    const shot = await snap(), at = performance.now() - t0, key = Buffer.from(shot).toString("base64");
    if (!kinds.has(key)) { kinds.set(key, (await diff(before, shot)).dots > 0); await p.screenshot({ path: path.join(shots, `${major}-${kinds.get(key) ? "cursor" : "quiet"}.png`) }); }
    seen.push([at, kinds.get(key)]);
    await sleep(20);
  }
  const turns = seen.filter(([, v], i) => i && v !== seen[i - 1][1]);
  const gaps = turns.slice(1).map(([t], i) => t - turns[i][0]);
  const withCursor = [...kinds].find(([, v]) => v);
  const mark = withCursor ? await diff(before, Buffer.from(withCursor[0], "base64")) : { dots: 0 };
  await p.keyboard.type("hello");
  const state = await p.evaluate(() => ({ value: document.querySelector("#box").value, focus: document.activeElement.tagName.toLowerCase(), disabled: document.querySelector("#box").disabled }));
  const on = seen.some(([, v]) => v);
  say(`Chrome ${version}  (${label}; ${note})`);
  say(`  pictures taken     ${seen.length}`);
  say(`  a cursor in it     ${on ? `YES, ${mark.wide / 2} by ${mark.high / 2} points; it went on or off ${turns.length} times, every ${(gaps.reduce((a, b) => a + b, 0) / gaps.length / 1000).toFixed(2)} seconds` : "no, every picture is the same as before the click"}`);
  say(`  typing "hello"     the box still says: ${state.value}`);
  say(`  who has the focus  the ${state.focus} around it, not the box`);
  say();
  kept[major] = { version, label, note, pictures: seen.length, cursor: on, turns: turns.length, gaps: gaps.map((g) => Math.round(g)), mark, state };

  // ---------------------------------------------------------------- the fix's own test, by hand
  const verdicts = [];
  for (let i = 0; i < CASES.length; i++) {
    const [html, want] = CASES[i];
    const q = await br.newPage();
    await q.setViewport({ width: 700, height: 200, deviceScaleFactor: 2 });
    await q.goto("file://" + caseFile(i));
    await q.bringToFront();
    await q.evaluate(() => document.querySelector("#section").focus());
    const c = await (await q.$("#control")).boundingBox();
    const was = await q.screenshot();
    await q.mouse.click(c.x + 12, c.y + 24); // at the start of the text
    let cursor = false;
    for (let k = 0; k < 14 && !cursor; k++) { cursor = (await diff(was, await q.screenshot())).dots > 0; await sleep(80); }
    verdicts.push({ html, want, cursor, ok: cursor === want });
    await q.close();
  }
  kept[major].test = verdicts;
  await br.close();
}
await judge.close();

say("THE FIX'S OWN TEST, DONE BY HAND: ShouldNotShowCaretInDisabledInputInFocusedAncestor");
say("The same boxes as in frame_caret_test.cc, each inside <section tabindex='-1'>, clicked at the start of the text.");
say();
say("box".padEnd(58) + "must show".padEnd(12) + Object.keys(kept).map((m) => `Chrome ${m}`.padEnd(14)).join(""));
CASES.forEach(([html, want], i) => say(html.padEnd(58) + (want ? "a cursor" : "nothing").padEnd(12) + Object.values(kept).map((k) => `${k.test[i].cursor ? "cursor" : "nothing"}${k.test[i].ok ? "" : "  WRONG"}`.padEnd(14)).join("")));
fs.writeFileSync(path.join(here, "out.txt"), lines.join("\n") + "\n");
fs.writeFileSync(path.join(here, "out.json"), JSON.stringify(kept, null, 1) + "\n");

// On a busy Mac, Chrome's helpers can outlive their browser and keep this script waiting. Ours
// are programs of these three Chromes that carry our scratch folder in their arguments: stop
// those and no others, then tidy up.
const programs = CHROMES.map(([, exe]) => (exe.includes(".app/") ? `${exe.split(".app/")[0]}.app/` : `${path.dirname(exe)}/`));
for (const line of execFileSync("ps", ["-axww", "-o", "pid=,command="], { maxBuffer: 1 << 28 }).toString().split("\n")) {
  const [, pid, command] = line.match(/^\s*(\d+) (.*)$/) ?? [];
  if (!pid || !programs.some((p) => command.startsWith(p)) || !command.includes(`=${scratch}/home-`)) continue;
  try { process.kill(+pid); } catch { /* already gone */ }
}
await sleep(1000);
fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
process.exit(0);
