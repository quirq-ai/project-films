// 03 · The rules are files. The trunk opens: beside the code stand three shelves, and they are all
// files of the same copy. Their real names come out to the right. The fix waits beyond them, a
// proposal, with its way to the code drawn past the rules.

import { act } from "./_act.mjs";
import { AT, fixSheet, ROOMS, SHELF, TR, trunk, trunkCss } from "./_trunk.mjs";

const ROWS = [
  ["list", "OWNERS", "who may approve a change"],
  ["jobs", "infra/config/", "which jobs run, and what they test"],
  ["tests", "*_test.cc", "the tests themselves"],
];
const mid = (k) => AT.y + (ROOMS[k].y + ROOMS[k].s + SHELF) / 2 + 2;
const X0 = AT.x + TR.w + 12, X1 = 990;
export const FIX03 = { x: 1660, y: 296, w: 124, h: 155 };
const WAY = FIX03.y + 77.5;
const low = AT.y + TR.h;
export default {
  id: "03",
  css: `${trunkCss("#s03")}
#s03 .row { position: absolute; left: ${X1 + 14}px; height: 92px; }
#s03 .row b { display: block; font: 700 35px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s03 .row i { display: block; margin-top: 10px; font: italic var(--serif-w) 35px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .brk { stroke: var(--ink); stroke-width: 2.2; }
#s03 .way { stroke: var(--ink); stroke-width: 2.4; }
#s03 #s03-code { left: ${AT.x}px; width: ${TR.half}px; text-align: center; top: ${low + 26}px; }
#s03 #s03-rules { left: ${AT.x + TR.rx}px; width: ${TR.half}px; text-align: center; top: ${low + 26}px; }
#s03 #s03-same { left: ${AT.x}px; width: ${TR.w}px; text-align: center; top: ${low + 134}px; font-size: 40px; }
#s03 .fix span { font-size: 38px; margin-top: 12px; }
`,
  html(ctx) {
    return `${ctx.fig(3, "THE RULES, BESIDE THE CODE")}
<svg class="wire"><g id="s03-way"><path pathLength="100" class="way" d="${Array.from({ length: 66 }, (_, i) => `M${FIX03.x - 22 - i * 17} ${WAY}h-9`).join("")}"/><path pathLength="100" class="way" id="s03-head" d="M${AT.x + TR.half + 32} ${WAY - 11}l-17 11l17 11"/></g></svg>
${trunk(ctx, "s03", { tag: "MAIN", n: 30 })}
<svg class="wire">${ROWS.map(([key]) => `<path pathLength="100" id="s03-w-${key}" d="M${X0} ${mid(key)}H${X1}"/>`).join("")}
<path pathLength="100" class="brk" id="s03-brk" d="M${AT.x + 2} ${low + 98}v12a8 8 0 0 0 8 8H${AT.x + TR.w - 10}a8 8 0 0 0 8 -8v-12"/></svg>
${ROWS.map(([key, a, b]) => `<div class="row" id="s03-r-${key}" style="top:${mid(key) - 41}px"><b>${a}</b><i>${b}</i></div>`).join("")}
<div class="word" id="s03-code">the code</div><div class="word" id="s03-rules">its rules</div>
<div class="say" id="s03-same">one and the same copy</div>
${fixSheet("s03-fix", { ...FIX03, label: "a proposal" })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, rise, hop, line, fig, $, $$, G }) => {
    fig();
    // the sheet goes from where it waited to a place of its own
    tw("#s03-fix", { x: 936 - G.f.x, y: 236 - G.f.y, scale: 96 / G.f.w }, { x: 0, y: 0, scale: 1 }, S + 0.15, 0.95, "power3.inOut", { transformOrigin: "0 0" });
    hold("#s03-fix span", { opacity: 0 });
    rise("#s03-fix span", w("proposal") - 0.08, 12);
    // its way to the code is open, until the trunk opens
    line("#s03-way path", w("fix") + 0.2, 0.75, 0.6);
    const o = w("pass") - 0.1;
    tw("#s03-R", { scaleX: 0.001, opacity: 1 }, { scaleX: 1, opacity: 1 }, o, 1.05, "power3.out");
    ["list", "jobs", "tests"].forEach((x, i) => hop("#s03-lb-" + x, w("rules") + 0.05 + i * 0.16, 1.07));
    tw("#s03-way", { opacity: 1 }, { opacity: 0.3 }, w("files") - 0.3, 0.5, "none");
    // three kinds of file
    ["list", "jobs", "tests"].forEach((x, i) => {
      const at = w("files") - 0.15 + i * 0.42;
      line("#s03-w-" + x, at, 0.4);
      tw("#s03-r-" + x, { opacity: 0, x: -26 }, { opacity: 1, x: 0 }, at + 0.12, 0.55, "power3.out");
    });
    // the same copy
    line("#s03-brk", w("same") - 0.15, 0.8);
    rise("#s03-same", w("same") + 0.05, 14);
    rise("#s03-rules", w("beside") - 0.35, 18);
    rise("#s03-code", w("code") - 0.1, 18);
  }, { f: FIX03 }),
  sfx(ctx) {
    return [
      { name: "page", at: 0.3 + ctx.word("So") - 0.45, vol: 0.14 },
      { name: "lock", at: ctx.word("pass") + 0.75, vol: 0.2 },
      ...[0, 1, 2].map((i) => ({ name: "pencil", at: ctx.word("files") - 0.15 + i * 0.42, vol: 0.2 })),
    ];
  },
};
