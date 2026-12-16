// The numbers two drawings are made from, out of a finished run of the lab: the 512 numbers of
// the remark (the trace in frame 07) and how like the question each of the forty remarks is
// (their distance from the middle of the map in frame 13).
//
//   node lab/picture.mjs <the folder run.sh filled>        writes lab/picture.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), D = process.argv[2];
if (!D) { console.error("usage: node lab/picture.mjs <the folder run.sh filled>"); process.exit(2); }
const texts = fs.readFileSync(path.join(D, "texts.txt"), "utf8").trim().split("\n");
const notes = fs.readFileSync(path.join(here, "notes.txt"), "utf8").trim().split("\n").map((l) => l.split(" | ")[1]);
const b = fs.readFileSync(path.join(D, "context.f32")), all = new Float32Array(b.buffer, b.byteOffset, b.length / 4), n = all.length / texts.length;
const of = (t) => all.subarray(texts.indexOf(t) * n, (texts.indexOf(t) + 1) * n);
const dot = (p, q) => p.reduce((s, x, i) => s + x * q[i], 0);
const ask = of("Can the client phone me at nine on Thursday?");
const out = { remark: [...of(notes[0])].map((x) => +x.toFixed(3)), near: notes.map((t) => +dot(of(t), ask).toFixed(4)) };
fs.writeFileSync(path.join(here, "picture.json"), JSON.stringify(out) + "\n");
console.log(`lab/picture.json: ${out.remark.length} numbers, ${out.near.length} remarks`);
