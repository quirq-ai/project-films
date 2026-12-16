// The same three clocks and the same list, one under the other: they stand beside the thread in
// chapters II and III, so that what Codex does and what it has written down are seen together.
import { P, path_, rect } from "./lib.mjs";
import * as A from "./art.mjs";
import { COL } from "./places.mjs";
import { FRIENDS, HOURS, NAMES } from "./things.mjs";
const out = [];
COL.ys.forEach((y, i) => {
  const base = y + 1.2 * COL.R;
  out.push(A.obj("ledge", { F: [rect(COL.x0, base, COL.x1 - COL.x0, 11)], main: [rect(COL.x0, base, COL.x1 - COL.x0, 11)], det: [path_(`M${P(COL.x0 + 18, base + 11)}l0,12l14,-12M${P(COL.x1 - 18, base + 11)}l0,12l-14,-12`)] }, { w: { main: 1.8 } }));
  out.push(A.clock(COL.x, y, COL.R, i, { small: true }));
  out.push(`<g class="O O-under${i} u${i}" stroke="none"><g class="L-lbl nm${i}">${A.text(COL.tx, y - 4, NAMES[i], { f: "serif-i", size: 28 })}</g>${HOURS[i].map((h, k) => `<g class="L-lbl t${i} t${i}-${k}">${A.text(COL.tx, y + 32, h, { size: 30, weight: 600 })}</g>`).join("")}</g>`);
});
out.push(A.card(COL.card.x, COL.card.y, COL.card.w, COL.card.h, "friends.txt", FRIENDS, { name: "friends", size: 23, pitch: 25.5, head: 18, top: 29 }));
A.writeStage("column", "Three small clocks, one under the other", out);
