// 01 · You click a link. The star guide fills the screen, the pointer rests on Orion and clicks, and
// the next page is there. Then the two pages are pulled apart, and what is between them is the
// film's question. The counter has no number yet: it shows a question mark.

import { win, winCss, pointer, onPage, withKit } from "./_parts.mjs";

const W = { x: 440, y: 196, w: 1040, h: 604 };
const [PX, PY] = onPage(W, 270, 366); // on Orion, in the second row

export default {
  id: "01",
  css: `${winCss("#s01")}
#s01 .half { position: absolute; inset: 0; transform-origin: 960px 521px; }
#s01 .q { position: absolute; left: 810px; top: 330px; width: 300px; text-align: center; font: var(--display-w) 330px/1 var(--display); color: var(--link); }
#s01 .btw { position: absolute; left: 810px; top: 732px; width: 300px; text-align: center; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); }
#s01 .hq { position: absolute; right: 86px; top: 94px; font: var(--display-w) 52px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    return `<div class="half" id="s01-l">${win(ctx, { id: "s01-w1", ...W, pages: [["s01-p1", "list.png", "/"]] })}</div>
<div class="half" id="s01-r">${win(ctx, { id: "s01-w2", ...W, pages: [["s01-p2", "orion.png", "/stars/orion", { plain: true }]] })}</div>
<div class="half" id="s01-pw">${pointer("s01-ptr", PX, PY)}</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path pathLength="100" id="s01-d" d="M804 704H1116M820 694L804 704L820 714M1100 694L1116 704L1100 714"/></svg>
<div class="q" id="s01-q">?</div>
<div class="btw" id="s01-b">in between</div>
<div class="hq" id="s01-hq">?</div>`;
  },
  motion: withKit("s01", function (tl, S, T, k, seg, el, h) {
    const { id, w } = h;
    // the film opens on the guide itself
    tl.fromTo(id("l"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    tl.fromTo(id("w1"), { y: 26 }, { y: 0, duration: 1.1, ease: "expo.out" }, S);
    const click = w("click") + 0.06;
    h.glide(id("ptr"), [[S + 0.1, 430, 150], [click - 0.2, 0, 0]], "power2.inOut");
    h.on(id("ptr"), S + 0.1, 0.2);
    h.press(id("ptr"), click);
    h.on(id("r"), click + 0.034, 0.034);
    // pulled apart: the list to the left, Orion's page to the right
    const cut = w("What") - 0.12;
    h.off(id("pw"), cut - 0.4, 0.3);
    tl.fromTo(id("l"), { x: 0, scale: 1 }, { x: -512, scale: 0.64, duration: 1.0, ease: "expo.inOut", immediateRender: false }, cut);
    tl.fromTo(id("r"), { x: 0, scale: 1 }, { x: 512, scale: 0.64, duration: 1.0, ease: "expo.inOut", immediateRender: false }, cut);
    k.draw([id("d")], w("in") - 0.05, 0.5, 0);
    k.pop(id("q"), w("happens") + 0.1, { from: 0.5 });
    k.rise(id("b"), w("between") - 0.12, { y: 10, dur: 0.4 });
    // the counter: no number yet
    k.fade(id("hq"), S + 0.25, 1.2);
    tl.fromTo("#hud-val", { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, S + T);
  }),
  sfx(ctx) {
    const click = ctx.word("click") + 0.06;
    return [{ name: "tick", at: click, vol: 0.34 }, { name: "page", at: ctx.word("What") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("in"), vol: 0.12 }];
  },
};
