// 01 · The prompt. The hook: a prompt card, marked EXAMPLE, where the README's own example
// request (README.md:21) types on with the narrator. "sentence" underlines it; on "agent" a
// leader drops from the card to step 1, and the run engraves left to right under it, the ten
// steps of SKILL.md (SKILL.md:87-142), the film frame of step 10 landing in the accent on
// "job". SKILLS counts 0 to 1: the skills on main (11 Dec 2026).

import { promptCss, promptCard } from "./_term.mjs";

export default {
  id: "01",
  css: promptCss("#s01"),
  html(ctx) {
    return promptCard(ctx, "s01");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-card"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.05);
    k.typeOn($("#s01-cmd"), S + 0.32, 1.95);
    k.strike($("#s01-u"), k.word(seg, "sentence") - 0.1, 0.55, 0);
    const lead = k.word(seg, "agent") - 0.1;
    k.draw([$("#s01-lead")], lead, 0.5, 0, "power2.inOut");
    k.draw([$("#s01-head")], lead + 0.42, 0.18, 0, "power2.out");
    const rail = $("#s01-rail .plate-svg");
    k.drawPlate(rail, lead + 0.2, 1.8, { acc: k.word(seg, "job") - 0.15, mainSpread: 0.5, detSpread: 0.45, lbl: 0.4 });
    tl.fromTo($("#s01-rail"), { y: 10 }, { y: 0, duration: 2.0, ease: "power2.out" }, lead + 0.2);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.32, vol: 0.32 },
      { name: "keys", at: ctx.seg.start + 1.2, vol: 0.22 },
      { name: "pencil", at: ctx.word("agent") + 0.15, vol: 0.16 },
    ];
  },
};
