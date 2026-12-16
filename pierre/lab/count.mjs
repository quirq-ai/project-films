// The counting behind the film, done again here from the real list: the 76,872 files of the
// Linux v6.0 to v7.0 change, as lab/live.mjs saved them from diffshub.com (name, lines to lay
// out, pieces). It uses none of DiffsHub's code. It follows the rules read in it:
//   a file's height: 20 px a line, 8 px at the foot, 44 px of header, 40 or 48 px a gap
//   a file's place: the running total of the heights before it, 1 px between files
//   a folder's count: 1 for itself plus its children while open, 1 while closed
//
//   node lab/count.mjs
import fs from "node:fs";
const list = JSON.parse(fs.readFileSync(".hyperframes/live/linux-counted.json", "utf8")); // [name, top, height, lines, hunks, unified]
const n = list.length, fmt = (x) => x.toLocaleString("en-US");
const say = (s = "") => console.log(s);

say(`1. Heights from line counts alone`);
let exact = 0, kinds = {};
for (const [, , h, lines, hunks] of list) {
  const base = 44 + (hunks ? 8 + 20 * lines + 48 * (hunks - 1) : 0);
  const left = h - base; // 40 if the first piece does not start at line 1; 20 more for a "no newline" marker
  if ([0, 20, 40, 60].includes(left)) exact++;
  kinds[left] = (kinds[left] ?? 0) + 1;
}
say(`   the rule gives the page's own height for ${fmt(exact)} of ${fmt(n)} files (left over: ${JSON.stringify(kinds)})`);
const f0 = list[0];
say(`   the first file, ${f0[0]}: ${f0[3]} lines x 20 = ${fmt(f0[3] * 20)}; ${f0[4]} gaps = ${40 + 48 * (f0[4] - 1)}; header and foot = 52; in all ${fmt(f0[3] * 20 + 40 + 48 * (f0[4] - 1) + 52)} px (the page says ${fmt(f0[2])})`);
const lines = list.reduce((a, r) => a + r[3], 0);
say(`   lines to lay out, side by side: ${fmt(lines)}`);

say(); say(`2. Places from running totals`);
let t0 = process.hrtime.bigint();
const top = new Float64Array(n); let run = 0;
for (let i = 0; i < n; i++) { top[i] = run; run += list[i][2] + (i < n - 1 ? 1 : 0); }
const us = Number(process.hrtime.bigint() - t0) / 1e3;
let same = 0; for (let i = 0; i < n; i++) if (top[i] === list[i][1]) same++;
say(`   ${fmt(n)} additions took ${(us / 1000).toFixed(1)} ms; ${fmt(same)} of ${fmt(n)} places equal the page's own`);
say(`   the end of the last file: ${fmt(run)} px, which is ${(run / 96 * 0.0254 / 1000).toFixed(1)} km at 96 px an inch, or ${fmt(Math.round(run / 951))} screens of 951 px`);

say(); say(`3. What is halfway down?`);
const find = (y) => { let lo = 0, hi = n - 1, at = n; const looks = []; while (lo <= hi) { const m = (lo + hi) >> 1; looks.push(m); if (top[m] + list[m][2] > y) { at = m; hi = m - 1; } else lo = m + 1; } return { at, looks }; };
const y = Math.floor(run / 2), hit = find(y);
say(`   ${fmt(y)} px down is file ${fmt(hit.at + 1)} of ${fmt(n)}: ${list[hit.at][0]}, found in ${hit.looks.length} looks`);
say(`   files looked at: ${hit.looks.map((i) => fmt(i + 1)).join(", ")}`);
let most = 0; for (let k = 0; k <= 200000; k++) most = Math.max(most, find((run * k) / 200000).looks.length);
say(`   the most looks in 200,001 tries spread over the whole change: ${most}`);

say(); say(`4. The list of files, with its folders open`);
const root = { name: "", kids: new Map(), dir: true, up: null };
for (const [name] of list) { const parts = name.split("/"); let d = root; parts.forEach((p, i) => { const dir = i < parts.length - 1; const key = (dir ? "d:" : "f:") + p; if (!d.kids.has(key)) d.kids.set(key, { name: p, kids: dir ? new Map() : null, dir, up: d, open: true }); d = d.kids.get(key); }); }
// a folder whose only child is a folder shares one row with it ("packages / trees")
const only = (d) => { if (d === root || d.kids.size !== 1) return null; const k = d.kids.values().next().value; return k.dir ? k : null; };
let written = 0;
const own = (d) => { if (!d.dir) return 1; let s = 0; for (const k of d.kids.values()) s += k.count; return d === root || only(d) ? s : d.open ? 1 + s : 1; };
(function fill(d) { if (d.dir) for (const k of d.kids.values()) fill(k); d.count = own(d); })(root);
const folders = (function c(d) { let s = 0; if (d.dir) for (const k of d.kids.values()) s += (k.dir ? 1 : 0) + c(k); return s; })(root);
say(`   ${fmt(n)} files in ${fmt(folders)} folders; rows with everything open: ${fmt(root.count)} (folders with one folder inside share a row)`);
const close = (path) => { let d = root; for (const p of path.split("/")) d = d.kids.get("d:" + p); const before = root.count; d.open = false; written = 0; for (let x = d; x; x = x.up) { const c = own(x); if (c !== x.count) { x.count = c; written++; } } return { before, after: root.count, written, d }; };
const reopen = (d) => { d.open = true; for (let x = d; x; x = x.up) x.count = own(x); };
// rows above and below a folder, to see how many running totals would go stale
const rowOf = (d) => { let r = 0; for (let x = d; x.up; x = x.up) { for (const k of x.up.kids.values()) { if (k === x) break; r += k.count; } if (x.up !== root && !only(x.up)) r += 1; } return r; };
for (const p of ["drivers", "drivers/net", "drivers/net/ethernet/intel"]) {
  let d = root; for (const q of p.split("/")) d = d.kids.get("d:" + q);
  const at = rowOf(d), rowsBelow = root.count - at - d.count;
  const c = close(p);
  say(`   close ${p}: row ${fmt(at + 1)}; ${fmt(c.before)} rows become ${fmt(c.after)} (${fmt(c.before - c.after)} gone); counts that changed: ${c.written}; rows below it that moved: ${fmt(rowsBelow)}`);
  reopen(c.d);
}
