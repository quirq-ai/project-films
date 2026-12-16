// 17  What none of it says. The front closes again. One window is lit, with its blind drawn, and
// nothing behind it moves: the film does not know, and neither do the authors.
import { act, MOUNT, box, ov, tower, worldCss } from "./_world.mjs";
import { WALL } from "../../assets/plates/src/window-geo.mjs";

const s = "#s17";
const LIT = { x: 440, y: 415, w: 36, h: 15 }; // the last window of floor 67

export default {
  id: "17",
  css: `
${worldCss(s)}
${s} .wn { position: absolute; ${box(MOUNT)}; }
${s} .wn .sheet { fill: none; }
${s} .wn .solid:not(.sheet) { fill: var(--bg); }
${s} .wn .L-main > * { stroke-width: 2.1; }
${s} .wn .L-det > * { stroke-width: 1.3; }
${s} .wn .cloth { fill: var(--link); opacity: .34; }
${s} .wn .edge { fill: var(--link); opacity: .8; }
${s} #s17-lit { position: absolute; left: ${LIT.x}px; top: ${LIT.y}px; width: ${LIT.w}px; height: ${LIT.h}px; background: var(--link); }
${s} #s17-q { font: italic var(--serif-w) 58px/1.16 var(--serif); color: var(--ink); }
${s} #s17-say { font: italic var(--serif-w) 46px/1.26 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(14, "THE QUOTATION IS FROM THE PAPER, JULY 2026")}
${ov("s17-wedge", `<path class="c" d="M${LIT.x + LIT.w},${LIT.y}L${WALL.x},${WALL.y}"/><path class="c" d="M${LIT.x + LIT.w},${LIT.y + LIT.h}L${WALL.x},${WALL.y + WALL.h}"/>`)}
<div class="wn" id="s17-w">${ctx.plate("window")}</div>
${tower(ctx, { id: "s17-o", cls: "lit" }).replace('id="s17-o-sign"', 'id="s17-o-sign" style="display:none"')}
${tower(ctx, { id: "s17-t", plate: "facade" })}
<div id="s17-lit"></div>
<div class="it" id="s17-q" style="left:1252px;top:282px">Does it feel<br>anything?</div>
${ov("s17-ln", `<path class="c" d="M1254,470H1800"/>`)}
<div class="it" id="s17-say" style="left:1252px;top:520px">“we take no position<br>on this issue”</div>
<div class="lab k" id="s17-who" style="left:1254px;top:660px">THE PAPER’S AUTHORS</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const { $, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.05, 0.35);
    // the front closes
    to("#s17-t", { opacity: 0 }, { opacity: 1 }, S + 0.05, 0.5, "none");
    show("#s17-lit", S + 0.4, 0.3);
    // one window, enlarged
    draw("#s17-wedge", S + 0.3, 0.5, 0.1);
    k.drawPlate($("#s17-w .plate-svg"), S, 1.7, { mainSpread: 0.36, detSpread: 0.34 });
    to("#s17-w .cloth", { opacity: 0 }, { opacity: 0.34 }, S + 0.7, 0.8, "none");
    to("#s17-w .edge", { opacity: 0 }, { opacity: 0.85 }, S + 0.7, 0.8, "none");
    show("#s17-q", w("whether"), 0.4);
    draw("#s17-ln", w("anything") + 0.2, 0.6, 0);
    // the authors say that themselves
    show("#s17-say", w("authors") - 0.1, 0.4);
    show("#s17-who", w("say"), 0.35);
  }`),
  sfx: (ctx) => [{ name: "lock", at: ctx.seg.start + 0.35, vol: 0.2 }],
};
