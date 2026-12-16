// 20 · It guesses what it means. Dawn, and the first frame again: the same photo, the same card, the
// same question, all in the same places. The card leaves the way it came. Under it there is no cup:
// there are the film's eight numbers. Then where to read more, and stillness.

import { closeCss, closeHtml } from "./_close.mjs";
import { KEY } from "./_bench.mjs";
import { HOME } from "./_home.mjs";
import { CARD, cupCard, kitCss, list, print } from "./_kit.mjs";

const { x, y, u } = HOME;

export default {
  id: "20",
  css: `${kitCss("#s20")}${closeCss("#s20")}
#s20 .g { position: absolute; inset: 0; transform-origin: ${x - 15}px ${y - 15}px; }
#s20 .q1 { left: 884px; top: 206px; font-size: 128px; line-height: 1; }
#s20 .nm { left: 806px; top: 168px; font-size: 262px; line-height: 1; }
#s20 .l1 { left: 818px; top: 474px; font-size: 60px; line-height: 1.1; color: var(--link); }
#s20 .l2 { left: 818px; top: 552px; font-size: 60px; line-height: 1.1; color: var(--ink2); }
`,
  html() {
    return `<div class="g" id="s20-g">${print({ id: "s20-p", x, y, u, sw: 2.4 })}
${list({ id: "s20-L", x: x + CARD.x * u, y: y + CARD.y * u, w: CARD.w * u, h: CARD.h * u, v: KEY, d: 2, fs: 27 })}
${cupCard({ id: "s20-c", x, y, u })}</div>
<div class="dis q1" id="s20-q1" data-layout-allow-overlap>What’s behind<br>the card?</div>
<div class="dis nm" id="s20-nm">JEPA</div>
<div class="it l1" id="s20-l1">guesses what the hidden part means,</div>
<div class="it l2" id="s20-l2">not what it looks like</div>
${closeHtml("s20")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    // the first frame, as it was
    tl.fromTo($("#s20-g"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, S);
    tl.fromTo($("#s20-q1"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, S + 0.1);
    // the card leaves the way it came, and there is no cup under it
    const b = w("behind") - 0.05;
    tl.fromTo($("#s20-L"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, b - 0.1);
    tl.fromTo($("#s20-c"), { x: 0, y: 0, rotation: 0 }, { x: 560, y: -90, rotation: 14, duration: 0.95, ease: "power3.in" }, b);
    tl.fromTo($("#s20-c"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, b + 0.75);
    // the answer takes the question's place
    const m = w("machine");
    tl.fromTo($("#s20-q1"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, m - 0.35);
    tl.fromTo($("#s20-nm"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, m + 0.34);
    tl.fromTo($("#s20-g"), { scale: 1, x: 0, y: 0 }, { scale: 0.69, x: 88, y: 4, duration: 1.25, ease: "power3.inOut", immediateRender: false }, m - 0.1);
    k.rise($("#s20-l1"), w("what") - 0.1, { y: 20, dur: 0.6 });
    k.rise($("#s20-l2"), w("not") - 0.1, { y: 20, dur: 0.6 });
    k.pulseMeter(w("looks") - 0.2, 1.6);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s20-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s20-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s20-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("behind") + 0.15, vol: 0.24 },
      { name: "seal", at: ctx.word("means") - 0.05, vol: 0.26 },
    ];
  },
};
