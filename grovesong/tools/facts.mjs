// Prints the planet's numbers with Grovesong's own world code, cut unchanged from the bundle
// the live app serves (the same span tools/notes.mjs uses). FACTS.md quotes this output.
//
//   node tools/facts.mjs .src/served/assets/index-MnVsmvq2.js [--json]

import fs from "node:fs";

const bundle = fs.readFileSync(process.argv[2], "utf8");
const a = bundle.indexOf("ww=[{id:`bells`");
const b = bundle.indexOf("var fT=", a);
if (a < 0 || b < 0) throw new Error("the bundle no longer has the instrument list or the world code where expected");
const app = new Function("var " + bundle.slice(a, b) + "\nreturn { ww, Jw, dT, rT, Hw, uT, cT, Lw, DT: typeof DT === 'undefined' ? null : DT };")();
const world = app.dT({ start: app.rT(app.Hw.lat, app.Hw.lon) });

const out = {
  trees: world.trees.length,
  regions: world.regions.length,
  start: app.Hw,
  scale: app.cT.map((m) => { const n = app.uT(m); return { midi: m, name: n.name, hz: +n.freq.toFixed(2) }; }),
  maxVoices: app.Lw,
  regionsList: world.regions.map((r) => {
    const t = r.trees.slice().sort((x, y) => y.height - x.height);
    return { name: r.name, voice: r.voice.name, trees: r.trees.length, tallest: t[0].height, shortest: t[t.length - 1].height, low: t[0].note.name, high: t[t.length - 1].note.name };
  }),
};
const pairs = new Set(world.trees.map((t) => `${t.voice.id}:${t.note.name}`));
out.distinctPairs = pairs.size;
const bell = world.regions.find((r) => r.name === "Bell Hollow").trees.slice().sort((x, y) => y.height - x.height);
out.bellHollow = bell.map((t) => ({ id: t.id, height: t.height, note: t.note.name, hz: +t.note.freq.toFixed(2) }));
const h = world.trees.map((t) => t.height);
out.heightRange = [Math.min(...h), Math.max(...h)];

if (process.argv.includes("--json")) console.log(JSON.stringify(out, null, 1));
else {
  console.log(`trees ${out.trees}, regions ${out.regions}, distinct instrument:note pairs ${out.distinctPairs}, live voices max ${out.maxVoices}`);
  console.log(`start point ${JSON.stringify(out.start)}; tree heights ${out.heightRange[0]} to ${out.heightRange[1]}`);
  console.log(`scale (${out.scale.length} notes): ${out.scale.map((s) => `${s.name} ${s.hz}`).join(", ")}`);
  for (const r of out.regionsList) console.log(`${r.name.padEnd(14)} ${r.voice.padEnd(8)} ${r.trees} trees, heights ${r.tallest} to ${r.shortest}, notes ${r.low} to ${r.high}`);
  console.log(`Bell Hollow, tallest first: ${out.bellHollow.map((t) => `#${t.id} ${t.height} ${t.note}`).join(", ")}`);
}
