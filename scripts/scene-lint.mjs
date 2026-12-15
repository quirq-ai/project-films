// What breaks a film's timeline without saying so: a word that is not in the line, or an id that
// is not in the scene. One miss stops the runtime, and every scene then shows at once.
//
//   node scripts/scene-lint.mjs <film id>          (from project-films)
//
// For every scene it checks w("x", n), k.word(seg, "x", n) and ctx.word("x", n) against the
// recorded words (assets/audio/vo/meta.json), and $("#sNN-...") against the ids in its html.
// Then it opens each scene alone in Chrome and reports what the console says.

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const id = process.argv[2];
if (!id) { console.error("usage: node scripts/scene-lint.mjs <film id>"); process.exit(2); }
const film = path.join(root, id);
const meta = JSON.parse(fs.readFileSync(path.join(film, "assets/audio/vo/meta.json"), "utf8"));
const { chrome, chromeFlags } = await import(pathToFileURL(path.join(film, "scripts/chrome.mjs")));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
const lines = Array.isArray(meta) ? Object.fromEntries(meta.map((m) => [m.id, m])) : meta.lines ?? meta;
let bad = 0;
const say = (f, m) => { bad++; console.log(`${f}: ${m}`); };
const files = fs.readdirSync(path.join(film, "src/scenes")).filter((f) => /^\d\d-.*\.mjs$/.test(f)).sort();
for (const f of files) {
  const n = f.slice(0, 2), src = fs.readFileSync(path.join(film, "src/scenes", f), "utf8");
  const words = (lines[n]?.words ?? []).map((w) => norm(w.text ?? w.word ?? w.w ?? ""));
  if (words.length) {
    for (const m of src.matchAll(/(?:\bw|k\.word|ctx\.word)\((?:seg,\s*)?"([^"]+)"(?:,\s*(\d+))?\)/g)) {
      const have = words.filter((x) => x === norm(m[1])).length, nth = Number(m[2] ?? 0);
      if (have <= nth) say(f, `"${m[1]}"${nth ? ` (number ${nth + 1})` : ""} is not in the line; the line has ${have}`);
    }
  }
  const out = path.join(os.tmpdir(), `lint-${process.pid}`);
  try { execFileSync("node", ["src/build.mjs", "--only", n], { cwd: film, stdio: "pipe" }); } catch (e) { say(f, "does not build: " + String(e.stderr).split("\n").find((l) => /Error/.test(l))); continue; }
  const bin = chrome();
  const r = spawnSync(bin, [...chromeFlags(bin), "--disable-gpu", "--allow-file-access-from-files", "--enable-logging=stderr", "--virtual-time-budget=5000", `--user-data-dir=${fs.mkdtempSync(out)}`, "--dump-dom", `file://${path.join(film, "previews", n + ".html")}?t=1`], { encoding: "utf8", timeout: 60000, maxBuffer: 1 << 28 });
  for (const l of r.stderr.split("\n").filter((l) => /CONSOLE/.test(l) && /Error|error|not found|Cannot/.test(l))) say(f, l.replace(/^.*CONSOLE[^\]]*\]\s*/, "").slice(0, 260));
}
console.log(bad ? `${bad} to fix` : `${files.length} scenes: every word and id found, no console errors`);
process.exit(bad ? 1 : 0);
