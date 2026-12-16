// agents: FOUR AGENTS. One speaking machine, four times, the same size and the same ink, in the
// order the film always keeps: Claude Code, Codex, Hermes, OpenClaw. Only their mouths differ: each
// has to be asked in its own way.
//
//   node assets/plates/src/agents.mjs
//
// Names, eyes, the cranks and the addresses belong to the scenes (src/scenes/_agents.mjs).

import { Sheet, writeSheet } from "./engrave.mjs";
import { agent } from "./figures.mjs";
import { HERO } from "./agents-geo.mjs";

const S = new Sheet();
// the ground they stand on
S.stroke("main", [[110, HERO.foot], [1810, HERO.foot]]);
for (let i = 0; i < 4; i++) {
  const x = HERO.xs[i];
  S.add("det", Array.from({ length: 26 }, (_, j) => [[x + 18 + j * 13.4, HERO.foot + 3], [x + 8 + j * 13.4, HERO.foot + 15 - (j % 3) * 2.2]]), 1.1);
}
for (let i = 0; i < 4; i++) agent(S, "main", HERO.xs[i], HERO.y, HERO.s, { kind: i, detail: "det" });
writeSheet("agents", "Four agents, one machine drawn four times", S, {});
