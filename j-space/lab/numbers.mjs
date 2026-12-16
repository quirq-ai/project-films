// Prints the film's numbers from the data files behind the paper's figures. The files give
// natural-log probabilities and layer indices 0 to 24; this turns them into percentages and the
// paper's own 0 to 100 depth. Nothing here is measured again: it is the paper's data, recounted.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const dir = process.argv[2];
const raw = (n) => fs.readFileSync(path.join(dir, `${n}.json`));
const read = (n) => JSON.parse(raw(n));
const pct = (x) => `${(x * 100).toFixed(1)}%`;
const depth = (i) => Math.round((i / 24) * 100);
const say = (s) => console.log(`\n=== ${s}`);

console.log("source: transformer-circuits.pub/2026/workspace (6 July 2026), data behind the figures");
for (const n of ["patching", "swaps", "probe", "capacity", "strength", "tasks", "sentence"])
  console.log(`${n.padEnd(9)} sha256 ${createHash("sha256").update(raw(n)).digest("hex").slice(0, 16)}  ${raw(n).length} bytes`);

say("the sentence (figures 12 and 13)");
const sentence = read("sentence");
const p = read("patching").panels[0];
const words = sentence.ctxTokens.join("").trim();
console.log(words);
console.log(`"spider" in the sentence: ${/spider/i.test(words) ? "yes" : "no"}   pieces the model reads: ${sentence.ctxTokens.length}`);

say("the swap, spider for ant: the five likeliest next words (figure 13)");
const row = (xs) => xs.map((x) => `${x.t} ${pct(Math.exp(x.lp))}`).join("   ");
console.log(`swap      ${p.swap.map((s) => s.join(" -> ")).join(", ")}`);
console.log(`before    ${row(p.clean)}`);
console.log(`after     ${row(p.patched)}`);

say("fifty two-step questions: the new answer came first (figure 15)");
const swaps = read("swaps");
for (const m of swaps.models) console.log(`${m.label.padEnd(11)} ${pct(m.p)} of 50 = ${Math.round(m.p * 50)}`);

say("which part of the numbers carries it, ninety questions (figure 16)");
for (const s of read("probe").bars.series) console.log(`${s.label.replace(/<[^>]+>/g, " ").padEnd(40)} ${s.k} of ${s.n} = ${pct(s.frac)}`);

say("words held at once, by depth (figure 30; middle of all positions)");
const cap = read("capacity");
const med = cap.occ.series.find((s) => s.label === "50" || s.label === "median") ?? cap.occ.series[Math.floor(cap.occ.series.length / 2)];
console.log(`series: ${cap.occ.series.map((s) => s.label).join(", ")} (using "${med.label}")`);
console.log(med.y.map((y, i) => `${depth(i)}:${y}`).join("  "));
const band = med.y.filter((_, i) => i >= cap.band[0] && i <= cap.band[1]).sort((a, b) => a - b);
console.log(`band ${depth(cap.band[0])} to ${depth(cap.band[1])}: median of the layers ${band[Math.floor(band.length / 2)]}`);
console.log(`share of the activity: ${cap.fve.series.map((s) => `${s.label} ${pct(typeof s.y === "number" ? s.y : Math.max(...s.y))}`).join("   ")}`);

say("the words switched off (figures 22 and 24)");
const st = read("strength");
console.log(`untouched: ${pct(st.clean_acc)} of ${st.n_items} two-step questions right`);
for (const r of st.rows) console.log(`${r.name.padEnd(7)} layers ${r.layers.replace(/[^0-9]+/, " to ")}   two-step questions ${pct(r.mh_acc)}   same next word in plain text ${pct(r.pt_acc)}`);
const t = read("tasks");
const heavy = t.traces.find((x) => /heavy/.test(x.name));
const haiku = t.traces.find((x) => /haiku/.test(x.name));
console.log("score under heavy ablation, as a share of the untouched model (the smaller model, untouched, in brackets)");
t.display.forEach((n, i) => console.log(`  ${n.padEnd(26)} ${pct(heavy.y[i]).padStart(6)}  (${pct(haiku.y[i])})`));
