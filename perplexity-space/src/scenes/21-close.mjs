// 21 · Little in, little out. The question of 01 returns with the six lines. The answer is built around them:
// the small computer, one thin arrow in, one thin arrow out. Then the computer goes, the 42 stays, and the
// last row says where to read more.

import { LAST as Z, B, WIDE, at, rectAt, mountCss, plateCss } from "./_mount.mjs";
import { sheet } from "../../assets/plates/src/parts.mjs";
import { codeLines, arrow, slip } from "./_parts.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const b = Z.box, y = Z.line, L = b.x - 12, R = b.x + (B.W + 12) * b.s, [scx, scy, scw, sch] = rectAt(b, B.SCR);

export default {
  id: "21",
  css: `${plateCss("#s21")}
${mountCss("#s21 .pw", WIDE)}
#s21 .plate-svg .K-place { color: var(--muted); }
#s21 .sh path { fill: var(--surface); stroke: var(--ink); stroke-width: 2.6; }
#s21 .sh line { stroke: var(--ink2); stroke-width: 2.4; }
#s21 .g { position: absolute; inset: 0; }
#s21 .q { position: absolute; left: 0; right: 0; top: 704px; text-align: center; font: var(--display-w) 110px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .side { position: absolute; top: 462px; width: 380px; text-align: center; font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s21 .big { position: absolute; left: 1560px; top: 296px; width: 250px; text-align: center; font: var(--display-w) 200px/1 var(--display); color: var(--link); }
#s21 .ans { position: absolute; left: 0; right: 0; top: 548px; text-align: center; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .ans span { display: inline-block; }
${closeCss("#s21")}`,
  html(ctx) {
    const s = sheet(704, 286, 192, 252);
    return `<div class="g" id="s21-g"><div class="pw">${ctx.plate("last")}
<svg class="ov" viewBox="0 0 1600 1000">
  <g class="sh" id="s21-sh">${s.main.join("")}${s.det.join("")}</g>
  ${codeLines("s21-code", [scx + 18, scy + 16, scw - 70, sch - 34])}
  ${arrow("s21-ar1", 190, L - 4, y)}${arrow("s21-ar2", R + 4, 1346, y)}
  ${slip("s21-s", 2, 252, y, { w: 60 })}
</svg></div>
<div class="side" id="s21-l" style="left:236px">little goes in</div><div class="side" id="s21-r" style="left:1208px">little gets out</div>
<div class="big" id="s21-42">42</div></div>
<div class="q" id="s21-q">Where should it run?</div>
<div class="ans" id="s21-ans"><span id="s21-a1">Little goes in,</span> <span id="s21-a2">little gets out.</span></div>
${closeHtml("s21")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    const on = (key, at, dur, spread) => {
      tl.fromTo(G(key), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      k.draw(sh(G(key)), at, dur, spread);
      const t = Array.from(G(key).querySelectorAll("text"));
      if (t.length) k.fade(t, at + dur * 0.8, 0.3);
    };
    // the question again, and the six lines nobody read
    tl.fromTo($("#s21-sh"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    k.rise($("#s21-q"), w("So") - 0.25, { y: 24, dur: 0.6 });
    k.fade(G("ground"), S + 0.2, 0.5);
    k.draw(sh(G("ground")), S + 0.2, 0.6, 0.1);
    // the answer is built around them
    const a = w("In") - 0.1;
    tl.fromTo($("#s21-q"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, a - 0.1);
    on("box", a, 0.5, 1.1);
    tl.fromTo($("#s21-sh"), { scale: 1, x: 0, y: 0 }, { scale: 0.3, x: -79.8, y: -133.2, transformOrigin: "50% 50%", duration: 0.7, ease: "power3.inOut", immediateRender: false }, a + 0.2);
    tl.fromTo($("#s21-sh"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, a + 0.8);
    k.draw(sh($("#s21-code")), a + 0.8, 0.4, 0.3);
    // little in, little out
    const i = w("Little") - 0.1, o = w("little") - 0.1;
    const i2 = w("goes") - 0.35, o2 = w("gets") - 0.35;
    k.pop($("#s21-s"), i2, { from: 0.5, dur: 0.35 });
    k.draw([$("#s21-ar1")], i2 + 0.1, 0.6, 0);
    k.rise($("#s21-l"), i2, { y: 12, dur: 0.5 });
    tl.fromTo($("#s21-s"), { x: 0 }, { x: 236, duration: 0.6, ease: "power2.in", immediateRender: false }, i2 + 0.45);
    tl.fromTo($("#s21-s"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, i2 + 0.95);
    k.draw([$("#s21-ar2")], o2, 0.6, 0);
    k.rise($("#s21-r"), o2, { y: 12, dur: 0.5 });
    k.pop($("#s21-42"), o2 + 0.4, { from: 0.6 });
    // and it is gone
    const g = w("missed") - 0.1;
    tl.fromTo([G("box"), $("#s21-code")], { opacity: 1 }, { opacity: 0, duration: 1.0, ease: "power1.inOut", immediateRender: false }, g);
    tl.fromTo(G("place"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "none" }, g + 0.4);
    tl.fromTo([G("ground"), $("#s21-l"), $("#s21-r")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("gone"));
    tl.fromTo($("#s21-g"), { scale: 1, y: 0 }, { scale: 0.7, y: -14, transformOrigin: "50% 206px", duration: 1.0, ease: "power3.inOut", immediateRender: false }, w("gone") + 0.1);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s21-a1"), end + 0.4, { y: 22, dur: 0.6 });
    k.rise($("#s21-a2"), end + 0.6, { y: 22, dur: 0.6 });
    k.rise($("#s21-more"), end + 1.0, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 1.2, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 1.6, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("In"), vol: 0.18 },
      { name: "tick", at: ctx.word("goes") + 0.5, vol: 0.2 },
      { name: "tick", at: ctx.word("gets") + 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("gone") + 0.1, vol: 0.28 },
    ];
  },
};
