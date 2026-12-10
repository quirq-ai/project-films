// 03 · Find. The live home page (10 Dec 2026, find.mp4, a 1600 x 1000 recording, no sign-in):
// "planet" is typed into the search a letter at a time and the grid narrows to the four films
// whose tagline or summary says it (none has it in its name); then the search is cleared and
// the Games and simulations chip picks its eleven. All of it happens in the page, without a
// reload (FACTS.md). The side column echoes the query as it is typed and names what each step
// found; the HUD counts the films shown. The pointer marks are drawn: the recording carries no
// cursor.

import { clip, overlay, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
// find.mp4, measured from its frames: the search box is clicked, the first and last letters
// land, the chip is clicked (seconds into the recording)
const REC = { click: 0.73, first: 1.0, last: 2.23, chip: 3.53 };
// where they are on the page (page px, the home page at 1600 x 1000): the search box's centre
// and the Games and simulations chip's, where the clicks land
const BOX = { x: 847, y: 32 };
const CHIP = { x: 578, y: 239 };
// what the live catalog gave that day (tools/live.mjs in the scratchpad; FACTS.md)
const Q = "planet";
const HITS = "four films say it in a tagline or summary; not one in its name";
const CAT = "Games and simulations";
const CATN = "eleven";
const SHOWN = { all: 41, q: 4, cat: 11 };

const times = (ctx) => {
  // the first letter lands just after "Type"
  const from = Math.max(0, REC.first - (ctx.word("Type") + 0.15 - ctx.seg.start));
  const at = (r) => ctx.seg.start + (r - from);
  return { from, click: at(REC.click), first: at(REC.first), last: at(REC.last), chip: at(REC.chip) };
};

export default {
  id: "03",
  css: CALLOUT_CSS("s03") + SIDE_CSS("s03") + `
#s03 #s03-l0 { top: 246px; }
#s03 #s03-q { top: 282px; }
#s03 #s03-l1 { top: 398px; }
#s03 #s03-rule { top: 528px; width: 560px; }
#s03 #s03-l2 { top: 556px; }
#s03 #s03-l3 { top: 592px; }
#s03 #s03-l4 { top: 714px; }
`,
  html(ctx) {
    const t = times(ctx);
    const m = clip(ctx, "find.mp4", M, { id: "s03-m", start: ctx.seg.start, dur: ctx.seg.dur, from: t.from });
    return `${LIVE("QTUBE · SEARCH AND CATEGORIES")}
${m.frame}
<i id="s03-t" hidden data-click="${t.click.toFixed(3)}" data-first="${t.first.toFixed(3)}" data-last="${t.last.toFixed(3)}" data-chip="${t.chip.toFixed(3)}" data-all="${SHOWN.all}" data-q="${SHOWN.q}" data-cat="${SHOWN.cat}"></i>
<div class="sd ml" id="s03-l0">SEARCH, AS YOU TYPE</div>
<div class="sd nm" id="s03-q">${Q}</div>
<div class="sd ln" id="s03-l1">${HITS}</div>
<div class="sd rl" id="s03-rule"></div>
<div class="sd ml" id="s03-l2">OR A CATEGORY</div>
<div class="sd ln" id="s03-l3">${CAT}: <em>${CATN}</em></div>
<div class="sd ml" id="s03-l4">IN THE PAGE · NO RELOAD</div>`;
  },
  extra(ctx) {
    const t = times(ctx);
    const m = clip(ctx, "find.mp4", M, { id: "s03-m", start: ctx.seg.start, dur: ctx.seg.dur, from: t.from });
    const tap = (id, p) => `<g id="${id}"><circle pathLength="100" class="halo" cx="${m.X(p.x)}" cy="${m.Y(p.y)}" r="18"/><circle pathLength="100" class="thick" cx="${m.X(p.x)}" cy="${m.Y(p.y)}" r="18"/></g>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${tap("s03-tb", BOX)}
  ${tap("s03-tc", CHIP)}
</svg>`;
    return `${m.video}\n${overlay("s03-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    const d = $("s03-t").dataset;
    const click = +d.click, first = +d.first, last = +d.last, chip = +d.chip;
    tl.fromTo([$("s03-m"), $("s03-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the search box is clicked, and the query is typed: echoed beside it as it lands
    const tb = $("s03-tb");
    k.draw(Array.from(tb.querySelectorAll("circle")), click - 0.05, 0.3, 0, "power2.out");
    tl.fromTo(tb, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, click + 0.6);
    k.fade($("s03-l0"), S + 0.3, 0.4);
    k.typeOn($("s03-q"), first - 0.02, Math.max(0.3, last - first + 0.05));
    k.rise($("s03-l1"), last + 0.3, { y: 12 });
    k.counter(S + 0.05, "SHOWN", +d.all, 0.01);
    k.counter(last + 0.1, "SHOWN", +d.q, 0.6);
    // the chip
    const tc = $("s03-tc");
    k.draw(Array.from(tc.querySelectorAll("circle")), chip - 0.05, 0.3, 0, "power2.out");
    tl.fromTo(tc, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, chip + 0.7);
    k.strike($("s03-rule"), chip - 0.4, 0.5);
    k.fade($("s03-l2"), chip - 0.3, 0.4);
    k.rise($("s03-l3"), chip + 0.1, { y: 12 });
    k.counter(chip + 0.1, "SHOWN", +d.cat, 0.6);
    k.rise($("s03-l4"), W("reload") - 0.2, { y: 10 });
  },
  sfx(ctx) {
    const t = times(ctx);
    return [
      { name: "keys", at: t.first - 0.02, vol: 0.16 },
      { name: "tick", at: t.chip, vol: 0.16 },
    ];
  },
};
