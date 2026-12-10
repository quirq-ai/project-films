// Reads the saved Rosin bundle (path as arg) and prints facts about its Four Seasons data (DE):
// seasons, movements, solo note counts, tempos, lengths and ranges. The app's own dashes in
// movement titles are printed as [en dash] / [em dash], so this output holds none.
//
//   node tools/facts/data.mjs .src/site/assets/index-CZEuN3nf.js
import fs from "node:fs";
import vm from "node:vm";
const [bundlePath] = process.argv.slice(2);
const plain = (t) => String(t).replace(/\u2013/g, "[en dash]").replace(/\u2014/g, "[em dash]");
const src = fs.readFileSync(bundlePath, "utf8");
const start = src.indexOf("DE={source:`The Mutopia Project`");
if (start < 0) throw new Error("DE not found");
let i = src.indexOf("{", start), depth = 0, j = i, inStr = null;
for (; j < src.length; j++) {
  const ch = src[j];
  if (inStr) { if (ch === "\\") { j++; continue; } if (ch === inStr) inStr = null; continue; }
  if (ch === "`" || ch === '"' || ch === "'") { inStr = ch; continue; }
  if (ch === "{") depth++;
  else if (ch === "}") { depth--; if (depth === 0) break; }
}
const lit = src.slice(i, j + 1);
const DE = vm.runInNewContext("(" + lit + ")", Object.create(null), { timeout: 2000 });
console.log("source:", DE.source, "| license:", DE.license, "| keys:", Object.keys(DE));
let total = 0;
for (const s of DE.seasons) {
  console.log(`\n${s.name} (${s.italian}), ${s.key}, ${s.page}, keys: ${Object.keys(s)}`);
  for (const m of s.movements) {
    const n = m.notes.length / 4;
    total += n;
    const lastEnd = Math.max(...Array.from({ length: n }, (_, k) => m.notes[k * 4] + m.notes[k * 4 + 1])) / 96;
    // seconds with tempo map
    const tempos = m.tempos;
    const secs = (beat) => { let sec = 0; for (let k = 0; k < tempos.length; k++) { const b0 = tempos[k][0], bpm = tempos[k][1]; const b1 = k + 1 < tempos.length ? tempos[k + 1][0] : Infinity; if (beat <= b0) break; sec += (Math.min(beat, b1) - b0) * 60 / bpm; } return sec; };
    const midis = Array.from({ length: n }, (_, k) => m.notes[k * 4 + 2]);
    console.log(`  ${m.id} ${plain(m.title)} notes=${n} tempos=${JSON.stringify(tempos).slice(0, 80)} beats=${lastEnd.toFixed(1)} secs=${secs(lastEnd).toFixed(1)} range=${Math.min(...midis)}..${Math.max(...midis)} trills=${(m.trills || []).length} keys=${Object.keys(m)}`);
  }
}
console.log("\nTOTAL solo notes", total);
// The orchestra parts are counted by orch.mjs, which evaluates the whole chunk.

