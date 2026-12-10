// Evaluates Rosin's own fingering code (pretty bundle lines 19-81, 41000, 41026-41066) on a
// Four Seasons movement and prints its first fingered events and its orchestra parts. The
// movement's events are built from DE as the app's RE does (bundle lines 41021-41025).
//
//   node tools/facts/spring.mjs .src/pretty/bundle.js .src/site/assets/orchestra-DcDRw5uA.js spring-1 12
import fs from "node:fs";
import vm from "node:vm";
const [pretty, orchPath, id = "spring-1", n = "12"] = process.argv.slice(2);
const L = fs.readFileSync(pretty, "utf8").split("\n");
const take = (a, b) => L.slice(a - 1, b).join("\n");
const code = [take(19, 81), take(41000, 41000), "var LE = 96;", take(41026, 41057), take(41058, 41066)].join("\n") + `
var RE = DE.seasons.flatMap((s) => s.movements.map((m) => {
  let out = [], tr = new Map(m.trills ?? []);
  for (let k = 0; k < m.notes.length; k += 4) out.push({ midi: m.notes[k + 2], beat: m.notes[k] / LE, beats: m.notes[k + 1] / LE, velocity: 0.35 + 0.6 * (m.notes[k + 3] / 100), trill: tr.get(k / 4) ?? 0 });
  return { id: m.id, title: s.name + " · " + m.title, bpm: Math.round(m.tempos[0][1]), tempos: m.tempos, timed: out };
}));
var piece = BE(RE.find((r) => r.id === ID));
var result = { title: piece.title, bpm: piece.baseBpm, events: piece.events.length, seconds: piece.seconds(piece.totalBeats),
  first: piece.events.slice(0, N).map((e) => [e.beat, e.midi, e.string, e.step, e.label ?? e.finger, e.position ?? null]),
  strings: piece.events.reduce((a, e) => (a[e.string] = (a[e.string] || 0) + 1, a), {}),
  positions: piece.events.reduce((a, e) => { const k = e.position ?? "open"; a[k] = (a[k] || 0) + 1; return a; }, {}) };
`;
const ctx = { ID: id, N: Number(n), Math, Map, Set, Number, String, Array, Object, JSON, Infinity };
vm.runInNewContext(code, ctx, { timeout: 5000 });
const r = ctx.result; console.log(r.title, r.bpm, r.events, r.seconds.toFixed(1)); for (const f of r.first) console.log(JSON.stringify(f)); console.log(JSON.stringify(r.strings), JSON.stringify(r.positions));
const orch = fs.readFileSync(orchPath, "utf8");
const m = new RegExp(`"${id}":JSON\\.parse\\(\`([^\`]*)\`\\)`).exec(orch);
const d = JSON.parse(m[1]);
for (const p of Object.keys(d).filter((k) => k !== "trills")) console.log(p, d[p].length / 3, "first", d[p].slice(0, 9).join(","));
