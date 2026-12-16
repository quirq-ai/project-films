// tubes: THE SERVER IN THE MIDDLE, close up. The same machine as in the shop plate: a nameplate,
// a glass tube for each listener, the pipe from the shop above and a pipe to each desk below. The
// report's tube is the one that fills. Keyed groups: up (the pipe in), pile (one row per slab, the
// fourth is the kettle), s32 (the scale to 32 MB), flaps (the trapdoor), o1 o2 o3 (the pipes out;
// o3b is the piece that comes off).
//
//   node assets/plates/src/tubes.mjs

import { Sheet, line } from "./ink.mjs";
import { tube } from "./parts.mjs";
import { T, level } from "./tubes-geo.mjs";
import { machine, slabs } from "./machine.mjs";

const s = new Sheet("tubes", "The server in the middle, with a glass tube for each listener");
Object.assign(s.w, { up: 2.4, s32: 1.8, flaps: 2.6, pile: 1.5, o1: 2, o2: 2, o3: 2, o3b: 2 });
machine(s);
for (const x of T.cx) tube(s, x, T.t0, T.t1, T.tw, { m: "main", d: "det", collar: 18, lip: 10 });

// ---------------------------------------------------------------- the scale, 0 to 32 MB
const sx = T.cx[2] + T.tw / 2 + 12;
s.put(`<rect class="bf" x="${sx}" y="${T.t0 - 4}" width="20" height="${T.t1 - T.t0 + 6}" stroke-width="1.6"/>`, "s32");
for (let m = 0; m <= 32; m++) { const y = level(m / 32), big = m % 8 === 0; s.add("s32", line(sx, y, sx + (big ? 20 : m % 4 === 0 ? 13 : 7), y), { w: big ? 2 : 1.1 }); }

// ---------------------------------------------------------------- the pile, the trapdoor
s.put(`<defs><clipPath id="tubes-in"><path d="M${T.cx[2] - T.tw / 2} 250H${T.cx[2] + T.tw / 2}V${T.t1 + 10}H${T.cx[2] - T.tw / 2}Z"/></clipPath></defs><g clip-path="url(#tubes-in)">${slabs(T.cx[2], 150, T.rows).join("")}</g>`, "pile");
const fx0 = T.cx[2] - T.tw / 2, fx1 = T.cx[2] + T.tw / 2;
s.put(`<defs><clipPath id="tubes-fl"><path d="M${fx0 - 20} ${T.t1 - 16}H${fx1 + 20}V${T.floor - 83}H${fx0 - 20}Z"/></clipPath></defs><g clip-path="url(#tubes-fl)"><g class="fl"><rect class="sf" x="${fx0}" y="${T.t1}" width="${T.tw / 2}" height="10" rx="2"/><circle class="sf" cx="${fx0 + 4}" cy="${T.t1 + 5}" r="6"/></g><g class="fr"><rect class="sf" x="${T.cx[2]}" y="${T.t1}" width="${T.tw / 2}" height="10" rx="2"/><circle class="sf" cx="${fx1 - 4}" cy="${T.t1 + 5}" r="6"/></g></g>`, "flaps");

s.save();
