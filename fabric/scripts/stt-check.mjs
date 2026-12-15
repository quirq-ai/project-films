// Hears the narration back: compares what each line says with what the local transcriber heard
// and lists the words that disagree, which is where the voice mispronounced or slurred
// something. A reviewer that cannot listen can still read this. Runs on this machine.
//
//   node scripts/stt-check.mjs            all lines (the transcript voice.mjs saved with each take)
//   node scripts/stt-check.mjs 05 13      only these
//   node scripts/stt-check.mjs --fresh    transcribe every take again first

import fs from "node:fs";
import path from "node:path";
import * as script from "../src/script.mjs";
import { pool, root } from "./hf.mjs";
import { lcs, norm, transcribe } from "./hear.mjs";

const { LINES } = script;
// Known-good differences: [written, heard] pairs that are right as spoken (a brand name the
// transcriber spells its own way, "quirq" heard as "quirk"). Listen once before adding one.
const ACCEPT = (script.ACCEPT ?? []).map(([w, h]) => [norm(w).join(" "), norm(h).join(" ")]);
const accepted = (d) => ACCEPT.some(([w, h]) => w === d.said && h === d.heard);

const args = process.argv.slice(2);
const fresh = args.includes("--fresh");
const only = args.filter((a) => !a.startsWith("--"));
const ids = Object.keys(LINES).filter((id) => !only.length || only.includes(id));
const metaFile = path.join(root, "assets/audio/vo/meta.json");
const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, "utf8")) : {};
const missing = ids.filter((id) => !meta[id] || meta[id].text !== LINES[id]);
if (missing.length) {
  console.error(`no current take for ${missing.join(" ")}: run node scripts/voice.mjs first`);
  process.exit(1);
}

// Word-level diff between what was written and what was heard: the runs between matches.
function diff(a, b) {
  const out = [];
  let i = 0, j = 0;
  for (const [x, y] of [...lcs(a, b), [a.length, b.length]]) {
    if (x > i || y > j) out.push({ said: a.slice(i, x).join(" "), heard: b.slice(j, y).join(" ") });
    i = x + 1;
    j = y + 1;
  }
  return out;
}

const report = {};
await pool(ids, 2, async (id) => {
  const heard = fresh || meta[id].heard == null ? (await transcribe(path.join(root, meta[id].file))).text : meta[id].heard;
  report[id] = { heard, diffs: diff(norm(LINES[id]), norm(heard)).filter((d) => !accepted(d)) };
});
for (const id of ids) {
  const r = report[id];
  console.log(`${id}  ${r.diffs.length ? r.diffs.map((d) => `"${d.said}" heard as "${d.heard}"`).join("; ") : "clean"}`);
}
const dirty = ids.filter((id) => report[id].diffs.length);
console.log(dirty.length ? `${dirty.length} line(s) to fix: respell in SAY and re-take, or listen and add a known-good pair to ACCEPT` : "all clean");
process.exitCode = dirty.length ? 1 : 0;
fs.mkdirSync(path.join(root, ".hyperframes"), { recursive: true });
fs.writeFileSync(path.join(root, ".hyperframes/stt-report.json"), JSON.stringify(report, null, 2));
