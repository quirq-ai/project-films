// 07 · Only what it is sent. The main view of the film, whole for the first time: the agent's board on the
// left, the small computer in its wall, and, far off and faint, the web. Two receipts go in through the
// one slot, along the first of the two thin arrows. Totals from lab/out.txt, section 2.

import { WORLD as W, WIDE, B, mountCss, plateCss, px, at, without } from "./_mount.mjs";
import { slip, screen, arrow, board, boardCss } from "./_parts.mjs";

const b = W.box, [sx] = at(b, B.MON[0], 0);
const bx = px(WIDE, [W.board.x, 214]), bw = Math.round(W.board.w * WIDE.s);

export default {
  id: "07",
  css: `${plateCss("#s07")}${boardCss("#s07", bx, bw)}
${mountCss("#s07 .pw", WIDE)}
#s07 .know { position: absolute; left: 540px; top: 806px; width: 620px; text-align: center; font: italic var(--serif-w) 32px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .know b { font: var(--display-w) 46px/1 var(--display); color: var(--link); padding-left: 14px; }
#s07 .web { position: absolute; left: 1480px; top: 806px; width: 330px; text-align: center; font: italic var(--serif-w) 32px/1.2 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const [wx, wy, ww] = W.web.win;
    return `${ctx.fig(6, "LOCAL RUN · A SMALL VIRTUAL COMPUTER ON A MAC, NOT SPACE")}
<div class="head" id="s07-h">Only what it is sent</div>
<div class="pw" id="s07-pw">${without(ctx.plate("world"), ["booth", "arm"])}</div>
${board("s07", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"]])}
<div class="pw" id="s07-ow"><svg class="ov" viewBox="0 0 1600 1000">
  ${arrow("s07-ar", 312, sx - 6, W.line)}
  ${screen(b, "s07", { t12: 12, t32: 32 })}
  ${slip("s07-a", 12, 92, W.line)}${slip("s07-bb", 20, 172, W.line)}
  ${slip("s07-c", 8, wx + ww / 2, wy + 98, { w: 62 })}
  <text class="mo" id="s07-url" x="${wx + 58}" y="${wy + 20.5}" font-size="14.5" fill="currentColor">receipts.example</text>
</svg></div>
<div class="know" id="s07-k">all it knows of yours:<b id="s07-k1">12</b><b id="s07-k2">20</b></div>
<div class="web" id="s07-w">out on the web</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s07-h"), S + 0.05, { y: 14, dur: 0.5 });
    // the box was put together a moment ago: here it is already standing
    tl.fromTo($("#s07-pw"), { opacity: 0.35 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    k.rise($("#s07-b"), S + 0.05, { y: 16, dur: 0.5 });
    k.draw(sh($("#s07-code")), S + 0.35, 0.4, 0.3);
    // the web is there from the start, faint and out of reach
    tl.fromTo(G("web"), { opacity: 0 }, { opacity: 0.22, duration: 0.8, ease: "none" }, S + 0.2);
    k.pop([$("#s07-a"), $("#s07-bb")], S + 0.35, { from: 0.7, stagger: 0.12 });
    k.rise($("#s07-k"), w("knows") - 0.1, { y: 12, dur: 0.5 });
    k.draw([$("#s07-ar")], w("sends") - 0.15, 0.5, 0);
    const go = (id, at, row, tot, chip, val) => {
      tl.fromTo($(id), { x: 0 }, { x: 200, duration: 0.4, ease: "power2.in", immediateRender: false }, at - 0.35);
      tl.fromTo($(id), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, at);
      k.fade($(row), at + 0.1, 0.2);
      k.fade($(tot), at + 0.12, 0.15);
      k.pop($(chip), at + 0.15, { from: 0.6, dur: 0.4 });
      k.counter(at + 0.1, "TOTAL", val, 0.4);
    };
    go("#s07-a", w("twelve"), "#s07-r1", "#s07-t12", "#s07-k1", 12);
    go("#s07-bb", w("twenty"), "#s07-r2", "#s07-t32", "#s07-k2", 32);
    tl.fromTo($("#s07-t12"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, w("twenty") + 0.1);
    k.fade($("#s07-lab"), w("twelve") + 0.12, 0.15);
    // the third receipt is somewhere else
    tl.fromTo(G("web"), { opacity: 0.22 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, w("third") - 0.35);
    k.fade($("#s07-url"), w("third") - 0.1, 0.3);
    k.pop($("#s07-c"), w("receipt") - 0.1, { from: 0.6 });
    k.rise($("#s07-w"), w("third") + 0.1, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("twelve") + 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("twenty") + 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("receipt"), vol: 0.18 },
    ];
  },
};
