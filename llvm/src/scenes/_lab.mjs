// The lab's own output, read once and handed to the scenes and the plates, so that nothing on
// screen is retyped. Everything comes out of lab/out.txt (Apple clang 17.0.0, arm64, this Mac).
// The counts are asserted here: if the lab is run again and changes, the build stops.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = fs.readFileSync(path.join(root, "lab/out.txt"), "utf8");
const part = (n) => {
  const m = OUT.split(/^=== /m).find((s) => s.startsWith(`${n}. `));
  return m.slice(m.indexOf("\n") + 1);
};
const must = (name, got, want) => {
  if (String(got) !== String(want)) throw new Error(`_lab.mjs: ${name} is ${got}, the script says ${want}`);
};
/** A step as the film shows it: without the notes at its end (alignment, type notes, attributes). */
export const bare = (s) => s.replace(/, !tbaa.*$/, "").replace(/, !llvm\.loop.*$/, "").replace(/, align \d+$/, "").replace(/ #\d+$/, "").trim();

// 1. the file
export const FILE = part(1).split("\n## ")[0].split("\n");
must("lines in sum.c", FILE.length, 6);
must("characters in sum.c", FILE.join("\n").length + 1, 97);

// 2. the words and signs
export const WORDS = [...part(2).split("\n")[0].matchAll(/'([^']+)'/g)].map((m) => m[1]);
must("words", WORDS.length, 41);

// 4, 7, 8. the lists: { blocks: [{ name, steps: [line, ...] }], steps: [line, ...] }
const list = (n) => listIn(part(n));
const listIn = (text) => {
  const blocks = [];
  for (const l of text.split("\n}")[0].split("\n").slice(1)) {
    const b = l.match(/^([\w.]+):/);
    if (b) blocks.push({ name: b[1], steps: [] });
    else if (/^  \S/.test(l)) blocks[blocks.length - 1].steps.push(l.trim());
  }
  return { blocks, steps: blocks.flatMap((b) => b.steps) };
};
/** The list between run 7 (SimplifyCFG) and run 8 (SROA): lab/after7.txt. */
export const SECOND = listIn(fs.readFileSync(path.join(root, "lab/after7.txt"), "utf8"));
must("the list after run 7", SECOND.steps.length, 31);
export const FIRST = list(4);
export const TWELVE = list(7);
export const LAST = list(8);
must("first list", FIRST.steps.length, 33);
must("short list", TWELVE.steps.length, 12);
must("finished list", LAST.steps.length, 46);

// the nine trips of one round of the loop
export const TRIPS = part(4).split("go to memory:\n")[1].split("\n").filter((l) => l.startsWith("   ")).map((l) => ({ line: bare(l.replace(/<- .*/, "").trim()), number: l.includes("the number itself") }));
must("trips", TRIPS.length, 9);
must("trips for the number", TRIPS.filter((t) => t.number).length, 1);

// 6. every version: [{ pass, steps, answer }]
export const VERSIONS = [...part(6).matchAll(/^ ?\d+\s+(\S.*?)\s+(\d+) steps\s+answer (\d+)$/gm)].map((m) => ({ pass: m[1], steps: +m[2], answer: +m[3] }));
must("versions", VERSIONS.length, 33);
must("versions with the right answer", VERSIONS.filter((v) => v.answer === 500500).length, 33);

// the named values of the finished list: the two inputs and every result
export const NAMES = ["a", "n", ...LAST.steps.map((s) => s.match(/^%([\w.]+) = /)?.[1]).filter(Boolean)];
must("named values", NAMES.length, 40);

// 9. this chip's instructions and their bytes
const asm = (text) => [...text.matchAll(/^ +([0-9a-f]+):\s+(.+?)\s*$/gm)].map((m) => ({ at: parseInt(m[1], 16), text: m[2].replace(/\s*;.*$/, "").replace(/\s+/g, " ").trim() }));
const nine = part(9);
export const CODE = asm(nine.split("## instructions:")[0]);
export const BYTES = nine.split("as they lie in the file\n")[1].split("\n---")[0].trim().split(/\s+/);
must("instructions", CODE.length, 41);
must("bytes", BYTES.length, 164);
must("the four bytes of the add", BYTES.slice(0x90, 0x94).join(" "), "48 01 08 0b");
must("the add", CODE.find((c) => c.at === 0x90).text, "add w8, w10, w8");
export const PLACES = nine.match(/## places used in the end: 14: (.*)/)[1].split(/[ |]+/);
must("places", PLACES.length, 14);

// 10. the same file for an Intel chip: [{ at, bytes, text }]
export const INTEL = [...part(10).matchAll(/^ +([0-9a-f]+): ((?:[0-9a-f]{2} )+)\s+(.+?)\s*$/gm)].map((m) => ({ at: parseInt(m[1], 16), bytes: m[2].trim().split(" "), text: m[3].replace(/\s*##.*$/, "").replace(/\s+/g, " ").trim() }));
must("Intel bytes", INTEL.reduce((a, i) => a + i.bytes.length, 0), 141);

// 5. The 123 pass runs, in order: which of them changed sum, and the steps left after each change.
// From the lab's own log (clang -O2 -mllvm -print-changed); the count and the changes are the ones
// in step 5 and step 6 of lab/out.txt, and the order is checked against step 6 in lab/order.txt.
export const RUNS = fs.readFileSync(path.join(root, "lab/order.txt"), "utf8").trim().split("\n").filter((l) => /^\s*\d/.test(l)).map((l) => {
  const [n, pass, steps] = l.trim().split(/\s+/);
  return { n: +n, pass, steps: steps === "." ? null : +steps };
});
must("pass runs", RUNS.length, 123);
must("runs that changed it", RUNS.filter((r) => r.steps !== null).length, 32);
must("the order of the changes", RUNS.filter((r) => r.steps !== null).map((r) => r.pass + r.steps).join(), VERSIONS.slice(1).map((v) => v.pass + v.steps).join());

// 13. the same loop from three languages: { name, tool, code, rows: [{ n, text }] }, where rows are
// the three steps of each compiler's main loop that do the work (n: its place in that loop).
const heredoc = (f) => fs.readFileSync(path.join(root, "lab/run.sh"), "utf8").split(`cat > ${f} <<'E'\n`)[1].split("\nE\n")[0].split("\n");
const loopOf = (text) => text.split("\n").filter((l) => /^  \S/.test(l)).map((l) => bare(l));
const three = (steps) => ["%wide.load = load", "= add <4 x i32> %wide.load, %vec.phi", "%index.next = add"].map((k) => {
  const i = steps.findIndex((s) => s.includes(k));
  if (i < 0) throw new Error("_lab.mjs: no " + k);
  return { n: i + 1, text: steps[i] };
});
const thirteen = part(13);
export const SAME = "add <4 x i32> %wide.load, %vec.phi";
export const LANGS = [
  { name: "C", tool: "clang", code: [FILE[2].trim(), "  " + FILE[3].trim()], rows: three(LAST.blocks.find((b) => b.name === "vector.body").steps.map(bare)) },
  { name: "Swift", tool: "swiftc", code: [heredoc("sum.swift").find((l) => l.includes("for x")).trim()], rows: three(loopOf(thirteen.split("--- Swift's loop:")[1].split("\n\n")[0])) },
  { name: "Rust", tool: "rustc", code: [heredoc("sum.rs").find((l) => l.includes("for x")).trim()], rows: three(loopOf(thirteen.split("--- Rust's loop:")[1])) },
];
for (const l of LANGS) must(l.name + " has the same add", l.rows[1].text.endsWith(SAME), true);

// The list on both sides of run 95, LoopVectorize (lab/before95.txt, lab/after95.txt).
export const BEFORE95 = listIn(fs.readFileSync(path.join(root, "lab/before95.txt"), "utf8"));
export const AFTER95 = listIn(fs.readFileSync(path.join(root, "lab/after95.txt"), "utf8"));
must("the list before LoopVectorize", BEFORE95.steps.length, 16);
must("the list after LoopVectorize", AFTER95.steps.length, 57);
must("LoopVectorize is run", RUNS[94].pass, "LoopVectorize");
/** What clang itself said about that loop (step 8, -Rpass=loop-vectorize). */
export const REMARK = OUT.match(/remark: (vectorized loop) (\(vectorization width: 4, interleaved count: 4\))/).slice(1);

// one decimal sum, exactly (lab/decimals.py): { a, b, exact, kept }
export const ROUND = fs.readFileSync(path.join(root, "lab/decimals.txt"), "utf8").match(/^sum 100: (?<a>\S+) \+ (?<b>\S+) = (?<exact>\S+), kept (?<kept>\S+)$/m).groups;
const twelve = part(12);
export const FLOATS = twelve.match(/decimals +([\d.]+) +([\d.]+)/).slice(1);
must("the two decimal answers", FLOATS.join(), "7.4854784,7.4854717");
must("the same two, worked out again", [...fs.readFileSync(path.join(root, "lab/decimals.txt"), "utf8").matchAll(/(?:last|first): ([\d.]+)/g)].map((m) => m[1]).join(), FLOATS.join());
/** The same file with decimals (step 11), and the times of step 12. */
export const FLOATFILE = part(11).split("\n").slice(0, 6);
must("the decimal file", FLOATFILE[0] + FLOATFILE[5], "float sum(float *a, int n) {}");
export const TIMES = { o0: +twelve.match(/no rewrites \(clang -O0\) +([\d.]+) ns/)[1], twelve: +twelve.match(/the 12-step version +([\d.]+) ns/)[1], all: +twelve.match(/all rewrites \(clang -O2\) +([\d.]+) ns/)[1], decimal: 0, tick: +twelve.match(/before it\): ([\d.]+) ns/)[1] };
TIMES.decimal = +twelve.split("decimals 1/1")[1].match(/all rewrites \(clang -O2\) +([\d.]+) ns/)[1];
TIMES.free = +twelve.match(/order does not matter +([\d.]+) ns/)[1];
must("the times", JSON.stringify(TIMES), '{"o0":589.4,"twelve":254.9,"all":41.9,"decimal":531.4,"tick":0.246,"free":53.8}');
