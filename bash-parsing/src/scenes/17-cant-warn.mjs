// 17 · Why bash can't warn you. Asked to check the line, bash does its first reading and stops there:
// the glass goes over it once, the shape closes, and no word is filled in. The card is one real
// session (lab/extra.txt): no complaints, then it works, then a name comes along with a space in it.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss } from "./_bench.mjs";
import { termCss, termCard } from "./_term.mjs";

const Y = 446, LH = 50, ROW = (i) => Y + 2 + 58 + 18 + i * LH; // a card line's top

export default {
  id: "17",
  css: `${stageCss("#s17")}${smallCss("#s17")}${termCss("#s17", { font: 28, lh: LH, pad: 18, padX: 28 })}
#s17 .t { left: 134px; top: ${Y}px; width: 900px; }
#s17 .v { position: absolute; left: 1160px; display: flex; align-items: center; gap: 22px; font: var(--display-w) 66px/1 var(--display); color: var(--link); white-space: nowrap; transform: translateY(-50%); }
#s17 .v.ink { color: var(--ink); }
#s17 .v svg { width: 48px; height: 48px; fill: none; stroke: currentColor; stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s17 .only { left: 1232px; }
#s17 .wait { stroke: var(--con); stroke-width: 2.2; stroke-dasharray: 8 7.4 !important; }
#s17 .lead { stroke: var(--line); stroke-width: 2.4; }`,
  html(ctx) {
    const ok = `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21"/><path d="M14.5 25L21.5 32L34 17.5"/></svg>`;
    const no = `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21"/><path d="M16.5 16.5L31.5 31.5M31.5 16.5L16.5 31.5"/></svg>`;
    const v = (id, y, icon, t, cls = "") => `<div style="position:absolute;left:0;top:${y}px"><div class="v ${cls}" id="s17-${id}">${icon}${t}</div></div>`;
    const lead = (id, y) => `<path id="s17-${id}" class="lead" pathLength="100" d="M1044 ${y}H1140"/>`;
    return `${ctx.fig(12, "BASH · CHECKED, THEN RUN")}
${stage(ctx, "s17", { words: ["cp", "bare", "quoted", "echo", "saved"], frame: true, soft: [16, 21, 26] })}
<div class="term t" id="s17-t">${termCard("s17", { note: "line.sh HOLDS THE LINE ABOVE", lines: [
      ["c", "bash -n line.sh"],
      ["c", "file=notes.txt bash line.sh"], ["o", "saved"],
      ["c", 'file="my notes.txt" bash line.sh'], ["o", "cp: 16 Dec my notes.txt is not a directory"]] })}</div>
<svg class="ov" id="s17-wait">${[0, 2, 4].map((i) => `<circle class="wait" cx="1184" cy="${ROW(i) + 25}" r="21"/>`).join("")}</svg>
<svg class="ov">${lead("e0", ROW(0) + 25)}${lead("e1", ROW(2) + 25)}${lead("e2", ROW(4) + 25)}</svg>
${v("v0", ROW(0) + 25, ok, "no complaints")}${v("v1", ROW(2) + 25, ok, "works")}${v("v2", ROW(4) + 25, no, "fails", "ink")}
<div class="small" id="s17-sc" style="left:134px;top:812px">A SEPARATE FREE TOOL, SHELLCHECK, DOES WARN ABOUT THIS</div>
${glass("s17", { n: 1 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(0);
    tl.fromTo(own("t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    tl.fromTo(G.$$("#s17-wait circle"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, S + 0.3);
    G.$$("#s17-wait circle").forEach((c, i) => tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w(["no", "works", "space"][i]) + 0.05));
    // check the line: one reading, for the shape
    k.typeOn(own("cmd0"), w("Ask"), 1.2);
    const r = w("check") - 0.1, per = 0.052;
    const at = G.read(1, 46, r, per);
    G.bracket("cp", at(2), 0.25);
    G.bracket("bare", at(8), 0.25);
    G.bracket("quoted", at(33), 0.3);
    G.bracket("echo", at(41), 0.25);
    G.bracket("saved", at(46), 0.25);
    G.in(own("v0"), w("no") - 0.1, { y: 14, dur: 0.45 });
    k.draw([own("e0")], w("no") - 0.2, 0.4, 0);
    G.frame(w("shape") - 0.1, 0.65);
    G.in(own("sc"), w("no") + 0.5, { y: 10, dur: 0.45 });
    // it even works
    tl.fromTo(own("l1"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, w("no") - 0.1); // a new prompt, and nothing before it
    k.typeOn(own("cmd1"), w("even") - 0.75, 0.8);
    tl.fromTo(own("l2"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("works") - 0.1);
    k.draw([own("e1")], w("works") - 0.1, 0.35, 0);
    G.in(own("v1"), w("works") - 0.05, { y: 14, dur: 0.45 });
    // until a name comes along with a space in it
    tl.fromTo(own("l3"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, w("works") + 0.02);
    k.typeOn(own("cmd3"), w("until") + 0.1, 1.35);
    tl.fromTo(own("l4"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("space") - 0.05);
    k.draw([own("e2")], w("space"), 0.35, 0);
    G.in(own("v2"), w("space") + 0.08, { y: 14, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Ask") + 0.05, vol: 0.18 },
      { name: "lock", at: ctx.word("shape") + 0.5, vol: 0.26 },
      { name: "keys", at: ctx.word("even") - 0.7, vol: 0.16 },
      { name: "keys", at: ctx.word("until") + 0.15, vol: 0.18 },
      { name: "seal", at: ctx.word("space"), vol: 0.22 },
    ];
  },
};
