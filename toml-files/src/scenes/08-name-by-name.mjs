// 08 · Name by name. The picker comes up from below the ground, where the program's side is, and
// stops under the branch for tools. Then the names it asks for, in its own order: first the branch,
// then 25 settings (lab/out.txt, part 8; the list is Black 24.8.0's own). Nothing else on the wall
// exists for it: the tree goes dim, and your forty hangs in plain light with nobody looking.

import { act } from "./_act.mjs";
import { file, stageCss, theApple, thePicker, tree, ZONE } from "./_stage.mjs";

// the names as you would write them in the file; Black itself puts _ for -
const NAMES = "code line-length target-version pyi ipynb python-cell-magics skip-source-first-line skip-string-normalization skip-magic-trailing-comma preview unstable enable-unstable-feature check diff color line-ranges fast required-version exclude extend-exclude force-exclude include workers quiet verbose".split(" ");

export default {
  id: "08",
  css: `${stageCss("#s08")}
#s08 .cap { bottom: auto; top: 604px; }
#s08 .cap .cap-unit { font-size: 22px; letter-spacing: 4px; }
#s08 .ask { position: absolute; left: ${ZONE.x + 30}px; width: 800px; }
#s08 .first { top: 644px; display: flex; gap: 22px; align-items: center; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s08 .first svg { width: 34px; height: 20px; fill: none; stroke: var(--ink2); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
#s08 .all { top: 698px; display: flex; flex-wrap: wrap; gap: 0 24px; font: 500 20px/30px "JetBrains Mono", monospace; color: var(--ink2); }
#s08 .all b { color: var(--link); font-weight: 700; }
`,
  html(ctx) {
    const arrow = `<svg viewBox="0 0 34 20"><path pathLength="100" d="M2 10H31M23 3l8 7l-8 7"/></svg>`;
    return `${ctx.fig(4, "ITS OWN BRANCH, THEN ITS OWN SETTINGS")}
${tree(ctx, "s08")}${theApple("s08-apple")}${thePicker("s08")}
${file("s08")}
${ctx.cap("s08", { big: "25", unit: "settings", title: "Asked for by name", line: "but only if its own branch is there" })}
<div class="ask first"><span id="s08-q0">tool</span><span id="s08-a0" style="display:flex">${arrow}</span><span id="s08-q1">tool.black</span><span id="s08-a1" style="display:flex"><svg viewBox="0 0 34 20"><path pathLength="100" d="M2 4H20V18M12 11l8 8l8 -8"/></svg></span></div>
<div class="ask all">${NAMES.map((n) => (n === "line-length" ? `<b class="nm1">${n}</b>` : `<span class="nm1">${n}</span>`)).join("")}</div>`;
  },
  motion: act(({ S, T, k, w, tw, show, rise, gone, hot, fig, hang, $$ }) => {
    fig();
    k.capBlock("s08", w("ask") - 0.25);
    // it comes up and stops under the branch for tools
    tw("#s08 .pk", { y: 420 }, { y: 0 }, w("program") - 0.35, 1.15, "power3.out");
    // first for its own branch
    const q = w("First") - 0.05;
    rise("#s08-q0", q, 10, 0.35);
    hot("tool", q, w("each") - 0.2);
    hot("toolT", q, w("each") - 0.2);
    show("#s08-a0", w("own") - 0.05, 0.25);
    rise("#s08-q1", w("branch") - 0.25, 10, 0.35);
    // then for each setting, one by one
    show("#s08-a1", w("then") - 0.05, 0.25);
    $$("#s08 .nm1").forEach((e, i) => tw(e, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, w("then") + 0.1 + i * 0.058, 0.2, "power2.out"));
    // what else is there stays dark, and the one thing you wanted is in the light
    tw("#s08-tree", { opacity: 1 }, { opacity: 0.3 }, w("never") - 0.1, 0.8, "none");
    hang("#s08-apple", w("what") - 0.1, 8);
    gone(".cap, .ask", S + T - 0.34, 0.3); // 09 goes straight on
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("program") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("has") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("First"), vol: 0.14 },
      { name: "tick", at: ctx.word("branch") - 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("then") + 0.15, vol: 0.16 },
      { name: "tick", at: ctx.word("what"), vol: 0.1 },
    ];
  },
};
