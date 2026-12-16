// 16 · A late picture, a wrong one, and how far a mistake travels. The three pictures are the lab's
// (lab/pictures.mjs): the page after the click; the same page with one pixel too much space above
// and below the answer; and the dots that differ between the two, 84,127 of 1,920,000, and nothing
// else. Above them the whole workshop, where the mistake, made in layout, goes on to the screen.

import { act } from "./_act.mjs";
import { ASK } from "./14-question.mjs";
import { farIn, layoutIn, pageIn, paintIn, shopCss, strip, styleIn, world } from "./_shop.mjs";

const p = "s16";
/** The building over the lower half of the frame: frames 16, 17 and the start of 18. */
export const TOP = strip(268);
export const allRooms = (ctx, p) => ({ page: pageIn(ctx, p), style: styleIn(ctx, p), layout: layoutIn(ctx, p), paint: paintIn(ctx, p), far: farIn(ctx, p) });
const MARKS = [["x1", 965], ["x2", 1308], ["x3", 1684]]; // the cases of layout, paint and the far side
export const marksCss = (sc) => `
${sc} .bad { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; }
${sc} .bad svg { width: 44px; height: 44px; fill: none; stroke: var(--bg); stroke-width: 4.6; stroke-linecap: round; }
${sc} .bad circle { fill: var(--ink); stroke: var(--bg); stroke-width: 3; }
${sc} .go { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 4.4; stroke-linecap: round; }
${sc} .go path { stroke-dasharray: 100 110; }
`;
export const marks = (p) => `<svg class="go"><path pathLength="100" id="${p}-w1" d="M989 370H1284"/><path pathLength="100" id="${p}-w2" d="M1332 370H1660"/></svg>
${MARKS.map(([id, x]) => `<div class="bad" id="${p}-${id}" style="left:${x}px;top:370px"><svg viewBox="-22 -22 44 44"><circle r="19"/><path d="M-7 -7L7 7M7 -7L-7 7"/></svg></div>`).join("")}`;

const PX = [120, 725, 1330];
export default {
  id: "16",
  css: `${shopCss("#s16", { scale: 0.48 })}${marksCss("#s16")}
#s16 .place { position: absolute; top: 474px; width: 480px; height: 360px; box-sizing: border-box; border: 2px dashed var(--ink2); border-radius: 4px; }
#s16 .shot { position: absolute; top: 474px; width: 480px; height: 360px; background: #fff; outline: 2px solid var(--ink); outline-offset: 5px; overflow: hidden; }
#s16 .shot img { width: 480px; display: block; }
#s16 .shot.dots { background: var(--surface); }
#s16 .says { position: absolute; top: 852px; width: 560px; margin-left: -40px; text-align: center; font: italic var(--serif-w) 32px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const shot = (i, f, cls = "") => `<div class="shot ${cls}" id="s16-pic${i}" style="left:${PX[i]}px"><img src="${ctx.capture(f)}" alt=""></div>`;
    return `${ctx.fig(10, "TWO PICTURES AND THEIR DIFFERENCE · MEASURED IN CHROME 159")}
${world(ctx, p, { rooms: allRooms(ctx, p), views: { ask: ASK, all: TOP }, at: "ask", names: ["style", "layout", "paint"], bare: true, roof: true })}
${marks(p)}
${PX.map((x) => `<div class="place" style="left:${x}px"></div>`).join("")}
${shot(0, "open.png")}${shot(1, "wrong.png")}${shot(2, "diff.png", "dots")}
${["late, but right", "one pixel too much space", "84,127 of 1,920,000 dots are wrong"].map((t, i) => `<div class="says" id="s16-cap${i}" style="left:${PX[i]}px">${t}</div>`).join("")}`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, veil }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    hold(".brs span", { opacity: 0 });
    go("all", S + 0.1, 1.1);
    tw($("#s16-roof"), { opacity: 0 }, { opacity: 1 }, S + 0.6, 0.5, "none");
    tw($$(".place"), { opacity: 0 }, { opacity: 1 }, S + 0.35, 0.4, "none", { stagger: 0.1 });
    k.pop($("#s16-pic0"), w("picture") + 0.3, { from: 0.92, dur: 0.45 });
    k.rise($("#s16-cap0"), w("picture") + 0.4, { y: 10, dur: 0.4 });
    k.pop($("#s16-pic1"), w("wrong") - 0.1, { from: 0.92, dur: 0.45 });
    k.rise($("#s16-cap1"), w("wrong") + 0.05, { y: 10, dur: 0.4 });
    tw($("#s16-pic2"), { opacity: 0 }, { opacity: 1 }, w("worse") - 0.1, 0.35, "none");
    tw($("#s16-pic2 img"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }, w("worse") - 0.05, 0.9, "power1.inOut");
    k.rise($("#s16-cap2"), w("worse") + 0.1, { y: 10, dur: 0.4 });
    // each step trusts the ones before it
    const d = w("Each") - 0.15;
    ["style", "layout", "paint", "far"].forEach((r, i) => {
      veil(r, 0, 0.66, d, 0.3);
      veil(r, 0.66, 0, [w("trusts"), w("ones"), w("before"), w("it") + 0.1][i] - 0.1, 0.3);
    });
    // so one mistake goes all the way
    k.pop($("#s16-x1"), w("mistake") - 0.1, { from: 0.3, dur: 0.45 });
    k.draw([$("#s16-w1")], w("goes") - 0.05, 0.4, 0);
    k.pop($("#s16-x2"), w("all") - 0.02, { from: 0.3, dur: 0.4 });
    k.draw([$("#s16-w2")], w("way") - 0.15, 0.5, 0);
    k.pop($("#s16-x3"), w("screen") - 0.1, { from: 0.3, dur: 0.45 });
  }),
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [
      { name: "page", at: w("picture") + 0.3, vol: 0.18 },
      { name: "page", at: w("wrong") - 0.1, vol: 0.18 },
      { name: "keys", at: w("worse"), vol: 0.12 },
      { name: "tick", at: w("mistake") - 0.05, vol: 0.28 },
      { name: "tick", at: w("all"), vol: 0.24 },
      { name: "tick", at: w("screen") - 0.05, vol: 0.28 },
    ];
  },
};
