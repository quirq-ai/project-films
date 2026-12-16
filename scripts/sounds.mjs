// Does the voice say the right one of two sounds? "Read" can be reed or red, "close" can be near
// or shut, "uses" can be a noun. The hearing check cannot tell: it writes both the same way. This
// lists every sentence with such a word, with the sounds the voice was given, so the wrong one
// can be seen.
//
//   node scripts/sounds.mjs <film id> [more words]          (from project-films, after scripts/voice.mjs)
//
// To put a wrong one right, respell it in SAY in the film's src/script.mjs with a word or two of its
// neighbours, so that only that place changes: ["has to read", "has to reed"], ["But close", "But cloze"],
// ["papers use", "papers uze"], ["project uses", "project uzes"]. Then record the line again.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [id, ...more] = process.argv.slice(2);
if (!id) { console.error("usage: node scripts/sounds.mjs <film id> [more words]"); process.exit(2); }
// word: [its usual sounds in the voice's alphabet, what each one means]
const TWO = {
  read: { "ɹˈiːd": "reed", "ɹˈɛd": "red" },
  live: { "lˈaɪv": "as in alive", "lˈɪv": "to live" },
  lives: { "lˈaɪvz": "more than one life", "lˈɪvz": "he lives" },
  lead: { "lˈiːd": "to lead", "lˈɛd": "the metal" },
  close: { "klˈoʊs": "near", "klˈoʊz": "to shut" },
  closes: { "klˈoʊzᵻz": "shuts" },
  use: { "jˈuːs": "a use", "jˈuːz": "to use" },
  uses: { "jˈuːsᵻz": "some uses", "jˈuːzᵻz": "it uses" },
  record: { "ɹˈɛkɚd": "a record", "ɹᵻkˈoːɹd": "to record" },
  records: { "ɹˈɛkɚdz": "some records", "ɹᵻkˈoːɹdz": "it records" },
  wind: { "wˈɪnd": "the weather", "wˈaɪnd": "to wind up" },
  tear: { "tˈɛɹ": "to rip", "tˈɪɹ": "in the eye" },
  minute: { "mˈɪnɪt": "sixty seconds", "maɪnˈuːt": "tiny" },
  row: { "ɹˈoʊ": "a line" },
};
const OTHERS = "content contents object objects present presents project projects separate separates estimate duplicate duplicates permit produce refuse reject rejects extract extracts import imports export exports convert contract transfer transfers excuse house wound bow digest compact compacts perfect process progress subject conflict conflicts abstract alternate coordinate delegate moderate deliberate elaborate approximate articulate attribute increase decrease insert segment address invalid rewrite update rebel suspect survey learned resume console desert graduate".split(" ");
const meta = JSON.parse(fs.readFileSync(path.join(root, id, "assets/audio/vo/meta.json"), "utf8"));
const words = new Set([...Object.keys(TWO), ...OTHERS, ...more.map((w) => w.toLowerCase())]);
const lines = [];
for (const [k, v] of Object.entries(meta).sort(([a], [b]) => (a < b ? -1 : 1))) {
  const text = (v.said ?? v.text ?? "").split(/(?<=[.?!:,;])\s+/);
  for (const s of text) {
    const hit = [...new Set((s.toLowerCase().match(/[a-z']+/g) ?? []).filter((w) => words.has(w)))];
    if (hit.length) lines.push({ k, s, hit });
  }
}
const py = "import sys,json\nfrom kokoro_onnx.tokenizer import Tokenizer\nt=Tokenizer()\nprint(json.dumps([t.phonemize(s,'en-us') for s in json.load(sys.stdin)]))";
const run = spawnSync("python3", ["-I", "-c", py], { input: JSON.stringify(lines.map((l) => l.s)), encoding: "utf8" });
if (run.status !== 0) { console.error(`python3 could not load the voice's alphabet:\n${run.stderr.trim().split("\n").at(-1)}`); process.exit(1); }
const sounds = JSON.parse(run.stdout);
const plain = (p) => p.replace(/[.,?!:;]/g, "");
lines.forEach(({ k, s, hit }, i) => {
  const said = plain(sounds[i]).split(/\s+/);
  const notes = hit.map((w) => {
    const known = Object.entries(TWO[w] ?? {}).filter(([p]) => said.includes(p)).map(([, m]) => m);
    return `${w}: ${known.length ? known.join(" and ") : "see the sounds"}`;
  });
  console.log(`${k}  ${notes.join("; ")}\n    ${s}\n    ${sounds[i]}`);
});
console.log(lines.length ? `${lines.length} sentence(s) to read: is each one the sound you mean?` : "no word with two sounds");
