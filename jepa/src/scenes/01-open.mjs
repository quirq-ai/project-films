// 01 · What's behind the card? The film's photo, alone in the middle of the sheet: a window with
// leaves, a table, a cup. A card lands on half of the cup. The photo moves over, the question takes
// the other half of the sheet, and the viewer answers it in words before the line does. Then the
// machine arrives and looks at the same photo. Photo, window, cup and card stand where they will
// stand again in the last frame.

import { CARD, card, cupCard, kitCss, machine, print } from "./_kit.mjs";
import { HOME } from "./_home.mjs";

const { x, y, u } = HOME;
const M = { x: 1096, y: 596, w: 352 };

export default {
  id: "01",
  css: `${kitCss("#s01")}
#s01 .q1 { left: 884px; top: 206px; font-size: 128px; line-height: 1; }
#s01 .a1 { left: 890px; top: 492px; font-size: 62px; line-height: 1.1; color: var(--link); }
#s01 .a2 { left: 892px; top: 580px; }
#s01 .see { fill: color-mix(in oklab, var(--link) 11%, transparent); stroke: none; }
#s01 .see-l { stroke: var(--link); stroke-width: 2; fill: none; stroke-dasharray: 100 110; }
`,
  html() {
    const k = M.w / 400, eye = [M.x + 34 * k, M.y + 188 * k], cx = x + (CARD.x + CARD.w) * u, t = y + CARD.y * u, b = t + CARD.h * u;
    return `<div id="s01-g">${print({ id: "s01-p", x, y, u, sw: 2.4 })}
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="see" id="s01-cone" d="M${eye}L${cx},${t + 8}V${b - 8}Z"/><path class="see-l" id="s01-l1" pathLength="100" d="M${eye}L${cx},${t + 8}"/><path class="see-l" id="s01-l2" pathLength="100" d="M${eye}L${cx},${b - 8}"/></svg>
${cupCard({ id: "s01-c", x, y, u })}</div>
<div class="dis q1" id="s01-q1" data-layout-allow-overlap>What’s behind<br>the card?</div>
<div class="it a1" id="s01-a1">the rest of a cup</div>
<div class="lab a2" id="s01-a2">PIXELS DRAWN TO KNOW IT: 0</div>
${machine({ id: "s01-m", ...M, draw: true })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const mid = 487; // from the photo's home to the middle of the sheet
    // the photo comes to rest in the middle, the card lands on "covers"
    tl.fromTo($("#s01-p"), { opacity: 0, y: 26, scale: 1.03 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, S);
    const c = w("covers");
    tl.fromTo($("#s01-c"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c - 0.62);
    tl.fromTo($("#s01-c"), { x: 560, y: -90, rotation: 14 }, { x: 0, y: 0, rotation: 0, duration: 0.85, ease: "power3.out" }, c - 0.62);
    k.pop($("#s01-c-q"), w("behind") - 0.1, { from: 0.4 });
    // and moves over for the question
    const q = w("What's");
    tl.fromTo($("#s01-g"), { x: mid }, { x: 0, duration: 0.95, ease: "power3.inOut" }, q - 0.55);
    tl.fromTo($("#s01-q1"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, q + 0.1);
    k.rise($("#s01-a1"), w("rest") - 0.1, { y: 20, dur: 0.55 });
    k.rise($("#s01-a2"), w("drawing") - 0.1, { y: 12, dur: 0.5 });
    // the machine looks at the same photo
    const m = w("machine") - 0.35;
    tl.fromTo($("#s01-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, m);
    k.draw(Array.from($("#s01-m").querySelectorAll("path,rect,circle")), m, 0.7, 0.6);
    k.draw([$("#s01-l1"), $("#s01-l2")], w("learn"), 0.7, 0.05);
    tl.fromTo($("#s01-cone"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "none" }, w("learn") + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.05, vol: 0.2 },
      { name: "seal", at: ctx.word("covers") + 0.12, vol: 0.26 },
      { name: "pencil", at: ctx.word("machine") - 0.3, vol: 0.16 },
    ];
  },
};
