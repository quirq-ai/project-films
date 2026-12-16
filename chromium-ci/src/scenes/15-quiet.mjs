// 15 · The box goes quiet. Four weeks of repairs, nothing new, and the release is closed and sent
// out. Then frame 01 again, dot for dot the same view, in the Chrome of this Mac: one click, and
// the glass shows no cursor.

import { act } from "./_act.mjs";
import { glass, lead, page, pageCss, pointer } from "./_page.mjs";
import { AT, AT2, plainSheet, TR, trunk, trunkCss } from "./_trunk.mjs";

const L = { x0: 180, x1: 1750, y: 806 }, wk = (L.x1 - L.x0) / (29 / 7);
// a repair is a small sheet with a plaster on it
const repair = (id) => plainSheet(id, { w: 44, h: 55 }).replace("</svg>", `<g class="pla"><rect x="18" y="46" width="60" height="28" rx="12" transform="rotate(-24 48 60)"/><path d="M40 57l6 14M52 50l6 14"/></g></svg>`);
export default {
  id: "15",
  css: `${trunkCss("#s15")}${pageCss("#s15")}
#s15 .pla rect { fill: var(--link); stroke: var(--link); }
#s15 .pla path { stroke: var(--surface) !important; stroke-width: 4 !important; }
#s15 .cal { stroke: var(--ink); stroke-width: 2.6; }
#s15 .run { stroke-width: 7; }
#s15 #s15-wall { stroke-width: 6; }
#s15 .end { font-size: 18px; top: ${L.y + 24}px; }
#s15 .we { width: 200px; text-align: center; top: ${L.y + 22}px; font-size: 29px; color: var(--ink2); }
#s15 #s15-rep { left: ${AT2.x}px; width: ${TR.w}px; text-align: center; top: 694px; }
#s15 #s15-new { font-size: 30px; width: 120px; text-align: center; }
#s15 .ask { position: absolute; left: 120px; top: 784px; font: var(--display-w) 98px/1 var(--display); color: var(--ink); letter-spacing: -.005em; white-space: nowrap; }
#s15 .ask span { display: inline-block; margin-right: .235em; }
#s15 .ask .hot { color: var(--link); }
#s15 #s15-sign { left: 1196px; top: 664px; }
`,
  html(ctx) {
    return `<div id="s15-f0">${ctx.fig(13, "THE RELEASE BRANCH, FOUR WEEKS")}</div><div id="s15-f1">${ctx.fig(13, "OUR OWN PAGE, IN CHROME 159, ON THIS MAC")}</div>
<div id="s15-one">
${trunk(ctx, "s15", { tag: "MAIN", n: 38, fix: 30 })}
${trunk(ctx, "s15b", { at: AT2, tag: "RELEASE", n: 37, fix: 30 })}
<svg class="wire"><path pathLength="100" id="s15-wall" d="M${AT2.x - 16} 216V640"/></svg>
${[0, 1, 2].map((i) => repair(`s15-r${i}`)).join("")}${plainSheet("s15-n", { w: 64, h: 80 })}
<div class="word" id="s15-rep">repairs, but nothing new</div>
<svg class="wire"><path pathLength="100" class="cal" id="s15-l" d="M${L.x0} ${L.y}H${L.x1}"/>${[0, 1, 2, 3, 4].map((i) => `<path pathLength="100" class="cal wkt" d="M${L.x0 + i * wk} ${L.y - 10}v20"/>`).join("")}<path pathLength="100" class="run" id="s15-run" d="M${L.x0} ${L.y}H${L.x1}"/></svg>
<div class="lab end" id="s15-e0" style="left:${L.x0 - 60}px">9 NOVEMBER</div><div class="lab end" id="s15-e1" style="right:${1920 - L.x1 - 60}px">8 DECEMBER</div>
${[1, 2, 3, 4].map((i) => `<div class="say we" id="s15-w${i}" style="left:${L.x0 + i * wk - wk / 2 - 100}px">week ${i}</div>`).join("")}
</div>
<div id="s15-two"><div id="s15-view">${page(ctx, "s15", { quiet: "159-quiet.png" })}</div>
${lead("s15")}${glass(ctx, "s15", { quiet: "lens-159-quiet.png" })}
<div class="lab" id="s15-sign">GOOGLE BUILDS AND SIGNS THE FINAL CHROME<br>IN A SYSTEM OUTSIDERS CANNOT SEE.</div>
${pointer("s15")}
<div class="ask">${["Same", "page,", "same", "click,", "<b style='font-weight:inherit'>no</b>", "<b style='font-weight:inherit'>cursor.</b>"].map((x, i) => `<span id="s15-q${i}"${i > 3 ? ' class="hot"' : ""}>${x}</span>`).join("")}</div></div>`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, swap, line, fig, $, $$, G }) => {
    tw("#s15-f0 .fig", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.15, 0.6);
    hold("#s15-two", { opacity: 0 });
    hold("#s15-f1", { opacity: 0 });
    hold("#s15b-rack-all", { opacity: 0.14 });
    // four weeks
    line("#s15-l", S + 0.1, 0.7);
    line(".wkt", S + 0.3, 0.2, 0.08);
    show("#s15-e0", S + 0.3, 0.3);
    show("#s15-e1", S + 0.8, 0.3);
    for (let i = 1; i < 5; i++) show("#s15-w" + i, S + 0.35 + i * 0.12, 0.3);
    line("#s15-run", w("few") - 0.1, w("new") - w("few") + 0.5);
    // repairs go in ...
    for (let i = 0; i < 3; i++) {
      const at = w("gets") - 0.25 + i * 0.34;
      tw("#s15-r" + i, { x: 1180 + i * 70, y: 120, opacity: 0, rotation: 20 }, { x: 1180 + i * 40, y: 250, opacity: 1, rotation: -6 }, at, 0.3, "power2.out");
      tw("#s15-r" + i, { y: 250, scaleY: 1, opacity: 1 }, { y: 352, scaleY: 0.2, opacity: 0 }, at + 0.3, 0.26, "power2.in");
      tw("#s15b-s" + (34 + i), { opacity: 0 }, { opacity: 1 }, at + 0.5, 0.08, "none");
    }
    rise("#s15-rep", w("repairs") - 0.1, 14);
    // ... and nothing else does
    const n = w("new") - 0.02;
    tw("#s15-n", { x: 560, y: 330, opacity: 0, rotation: 0 }, { x: 640, y: 320, opacity: 1, rotation: -3 }, n - 0.62, 0.22, "power2.out");
    tw("#s15-n", { x: 640, y: 320, rotation: -3 }, { x: 944, y: 372, rotation: 8 }, n - 0.4, 0.4, "power2.in");
    line("#s15-wall", n - 0.04, 0.14);
    gone("#s15-wall", n + 0.3, 0.35);
    tw("#s15-n", { x: 944, y: 372, rotation: 8 }, { x: 560, y: 330, rotation: -14 }, n + 0.02, 0.6, "expo.out");
    gone("#s15-n", n + 0.4, 0.25);
    // out to everyone
    const o = w("goes") - 0.15;
    gone("#s15-rep", w("it") - 0.1, 0.25);
    tw("#s15b-R", { scaleX: 1 }, { scaleX: 0.001 }, o, 0.4, "power2.in");
    k.counter(o, "DAYS SINCE THE PROPOSAL", 31, 1.0);
    tw("#s15b-tk", { x: 0, y: 0, scale: 1 }, { x: 180, y: 10, scale: 0.94 }, o, 0.45, "power2.inOut", { transformOrigin: "25% 50%" });
    tw("#s15b-tk", { x: 180, y: 10, scale: 0.94, opacity: 1 }, { x: 1150, y: -60, scale: 0.8, opacity: 1 }, o + 0.5, 0.75, "power3.in", { transformOrigin: "25% 50%" });
    // frame 01 again
    const p = w("Same") - 0.55;
    gone("#s15-one", p, 0.35);
    gone("#s15-f0", p, 0.3);
    show("#s15-f1", p + 0.35, 0.3);
    hold("#s15-f1 .fig", { opacity: 1 });
    tw("#s15-two", { opacity: 0 }, { opacity: 1 }, p + 0.2, 0.05, "none");
    tw("#s15-view", { opacity: 0, y: 26, scale: 0.985 }, { opacity: 1, y: 0, scale: 1 }, p + 0.25, 0.6, "power3.out");
    const c = w("click") + 0.06, at = { x: 351.6, y: 661.4 };
    hold("#s15-ping", { opacity: 0 });
    tw("#s15-ptr", { x: 1010, y: 470, opacity: 0 }, { x: at.x, y: at.y, opacity: 1 }, c - 0.85, 0.75, "power3.inOut");
    tw("#s15-ping", { x: at.x, y: at.y, scale: 0.3, opacity: 0.95 }, { x: at.x, y: at.y, scale: 1.35, opacity: 0 }, c, 0.7);
    tw("#s15-ptr", { x: at.x, y: at.y }, { x: at.x + 76, y: at.y + 44 }, c + 0.4, 0.5, "power2.inOut");
    line("#s15-ring", c + 0.25, 0.3);
    line("#s15-line", c + 0.4, 0.55);
    tw("#s15-lens", { opacity: 0, x: 90, rotation: 9 }, { opacity: 1, x: 0, rotation: 0 }, c + 0.25, 0.7, "expo.out");
    show("#s15-sign", c + 0.1, 0.4);
    [w("Same"), w("page"), w("same", 1), w("click"), w("stays"), w("quiet")].forEach((t, i) => tw("#s15-q" + i, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, t - 0.08, 0.45, "power3.out"));
    // the viewer's own Chrome, at last
    swap(k.$("#hud-meter b"), w("quiet"), "STILL BLINKING", "QUIET");
    k.pulseMeter(w("quiet") - 0.1, 1.9);
  }),
  sfx(ctx) {
    const c = ctx.word("click") + 0.06;
    return [
      ...[0, 1, 2].map((i) => ({ name: "page", at: ctx.word("gets") + i * 0.34, vol: 0.13 })),
      { name: "lock", at: ctx.word("new"), vol: 0.26 },
      { name: "lock", at: ctx.word("goes") + 0.2, vol: 0.22 },
      { name: "whoosh", at: ctx.word("out") + 0.1, vol: 0.2 },
      { name: "tick", at: c, vol: 0.34 },
      { name: "bell", at: ctx.word("quiet"), vol: 0.16 },
    ];
  },
};
