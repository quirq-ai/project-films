// Is every piece of text up long enough to read? Opens a copy of the built film, steps through it
// and lists the text that is readable (opacity 0.6 or more) for under LIMIT seconds.
//
//   node scripts/text-times.mjs <film id> [limit = 2]          (from project-films, after src/film.mjs)
//
// Only text with a word in it is listed, not lone numbers or bytes. Nothing in the film is changed.
// Text that moves on to another place may be listed too, and is fine. A label, a note or a
// heading in the list is not.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const id = process.argv[2];
if (!id) { console.error("usage: node scripts/text-times.mjs <film id> [limit = 2]"); process.exit(2); }
const film = path.join(root, id);
const { chrome, chromeFlags } = await import(pathToFileURL(path.join(film, "scripts/chrome.mjs")));
fs.mkdirSync(path.join(film, ".hyperframes/scratch"), { recursive: true });
const limit = Number(process.argv[3] ?? 2);
const step = 0.1;
const probe = `
<script>
addEventListener("load", () => document.fonts.ready.then(() => {
  const tl = window.__timelines.main, total = window.FILM_DATA.total, out = {};
  const scenes = [...document.querySelectorAll("[id^=s]")].filter((e) => /^s\\d\\d$/.test(e.id));
  const items = scenes.map((s) => {
    const l = [];
    const walk = (e) => { for (const c of e.children) walk(c); if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) l.push(e); };
    walk(s);
    return [s, l];
  });
  const N = Math.round(total / ${step});
  for (let i = 0; i <= N; i++) {
    const t = i * ${step};
    tl.seek(t, false);
    for (const [s, l] of items) {
      const cs = getComputedStyle(s);
      if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity < 0.05) continue;
      const memo = new Map();
      const op = (e) => {
        if (memo.has(e)) return memo.get(e);
        const c = getComputedStyle(e);
        let v = c.visibility === "hidden" || c.display === "none" ? 0 : +c.opacity;
        if (e !== s && v > 0) v *= op(e.parentElement);
        memo.set(e, v);
        return v;
      };
      l.forEach((e, j) => {
        if (op(e) < 0.6) return;
        const key = s.id + "|" + j;
        const r = out[key] ??= { id: e.id, cls: String(e.className.baseVal ?? e.className), tag: e.tagName, runs: [], txt: new Set() };
        r.txt.add(e.textContent.trim().replace(/\\s+/g, " ").slice(0, 60));
        const last = r.runs[r.runs.length - 1];
        if (last && t - last[1] < ${step} * 1.5) last[1] = t; else r.runs.push([t, t]);
      });
    }
  }
  const pre = document.createElement("pre");
  pre.id = "probe";
  pre.textContent = JSON.stringify(Object.entries(out).map(([k, r]) => [k.split("|")[0], r.id, r.cls, r.tag, r.runs.map(([a, b]) => [+a.toFixed(2), +(b + ${step}).toFixed(2)]), [...r.txt].slice(0, 2), r.txt.size]));
  document.body.replaceChildren(pre);
}));
</script>`;
const html = fs.readFileSync(path.join(film, "index.html"), "utf8");
const page = path.join(film, ".hyperframes/scratch/text-times.html");
fs.writeFileSync(page, html.replace(/<head>/, `<head><base href="file://${film}/">`).replace("</body>", probe + "</body>"));
const home = fs.mkdtempSync(path.join(os.tmpdir(), "tt-"));
const bin = chrome();
const r = spawnSync(bin, [...chromeFlags(bin), "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1920,1080", "--virtual-time-budget=60000", "--enable-logging=stderr", `--user-data-dir=${home}`, "--dump-dom", `file://${page}?t=0`], { encoding: "utf8", timeout: 570000, maxBuffer: 1 << 29 });
fs.rmSync(page);
fs.rmSync(home, { recursive: true, force: true });
const m = r.stdout.match(/<pre id="probe">([\s\S]*?)<\/pre>/);
if (!m) { console.error("no answer", r.status, r.stderr.split("\n").filter((l) => /CONSOLE/.test(l)).slice(0, 5).join("\n")); process.exit(1); }
const rows = JSON.parse(m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"));
console.log(rows.length, "pieces of text were readable at some moment");
const short = rows.map((x) => ({ s: x[0], id: x[1], cls: x[2], runs: x[4], txt: x[5], n: x[6], best: Math.max(...x[4].map(([a, b]) => b - a)) })).filter((x) => x.best < limit && /[a-z]{3}/i.test(x.txt[0]));
const by = {};
for (const x of short) (by[x.s] ??= []).push(x);
for (const [s, l] of Object.entries(by)) {
  console.log(`\n${s}: ${l.length} under ${limit} s`);
  for (const x of l.sort((a, b) => a.runs[0][0] - b.runs[0][0]).slice(0, 40)) console.log(`  ${x.best.toFixed(1)} s from ${x.runs[0][0].toFixed(1)}  ${x.id || x.cls || ""}  "${x.txt[0]}"${x.n > 1 ? ` (${x.n} texts)` : ""}`);
  if (l.length > 40) console.log(`  ... and ${l.length - 40} more`);
}
