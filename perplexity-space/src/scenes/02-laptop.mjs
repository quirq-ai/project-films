// 02 · Not on your computer. The plate is a laptop cut open: every kind of thing on it is a room, and no
// door is shut. The program sits in the first room, and a line goes through each door on its word.

import { LAP as L, WIDE, mountCss, plateCss } from "./_mount.mjs";

const y = L.rooms.map(([, ry, , rh]) => ry + rh / 2), [sx, sy, sw, sh] = L.sheet, x0 = sx + sw + 10, mid = sy + sh / 2;
const stop = [1052, 1070, 1056];

export default {
  id: "02",
  css: `${plateCss("#s02")}
${mountCss("#s02 .pw", WIDE)}
#s02 .plate-svg [class*="K-on"] { color: var(--link); }
#s02 .big { position: absolute; left: 118px; top: 300px; font: var(--display-w) 104px/0.98 var(--display); color: var(--ink); }
#s02 .big span { display: block; white-space: nowrap; }
#s02 .sub { left: 120px; top: 540px; width: 460px; font-size: 36px; line-height: 1.28; }
#s02 .sub b { font-weight: var(--serif-w); color: var(--link); }
`,
  html(ctx) {
    const p = `class="dr" pathLength="100"`;
    return `${ctx.fig(2, "YOUR COMPUTER, CUT OPEN")}
<div class="big"><span id="s02-h1" data-layout-allow-overlap>Not on your</span><span id="s02-h2" data-layout-allow-overlap>computer</span></div>
<div class="sub" id="s02-s">What you can open there,<br/>a program you start<br/>can open <b>too</b>.</div>
<div class="pw" id="s02-pw">${ctx.plate("laptop")}
<svg class="ov" viewBox="0 0 1600 1000">
  <path ${p} id="s02-sh" d="M${sx} ${sy}H${sx + sw * 0.8}L${sx + sw} ${sy + sw * 0.2}V${sy + sh}H${sx}Z"/>
  ${y.map((q, i) => `<path ${p} id="s02-a${i}" d="M${x0} ${mid}C${x0 + 52} ${mid} ${L.wall - 66} ${q} ${L.wall} ${q}"/><path ${p} id="s02-b${i}" d="M${L.wall} ${q}H${stop[i]}M${stop[i] - 12} ${q - 7}L${stop[i]} ${q}L${stop[i] - 12} ${q + 7}"/>`).join("")}
</svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s02-h1"), S + 0.1, { y: 22, dur: 0.55 });
    k.rise($("#s02-h2"), S + 0.22, { y: 22, dur: 0.55 });
    k.drawPlate(svg, S - 0.1, T, { lbl: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo($("#s02-pw"), { scale: 1.025, transformOrigin: "62% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.draw([$("#s02-sh")], w("program") - 0.1, 0.7, 0);
    k.rise($("#s02-s"), w("reach") - 0.2, { y: 14, dur: 0.6 });
    [0, 1, 2].forEach((i) => k.draw([$("#s02-a" + i)], w("reach") + i * 0.16, 0.7, 0, "power2.out"));
    [["files", 0], ["mail", 1], ["passwords", 2]].forEach(([x, i]) => {
      const t = w(x) - (i === 2 ? 0.35 : 0.1), on = G("on" + i);
      k.draw([$("#s02-b" + i)], t - 0.1, 0.4, 0, "power2.out");
      tl.fromTo(on, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.12);
    });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("files"), vol: 0.2 },
      { name: "tick", at: ctx.word("mail"), vol: 0.2 },
      { name: "seal", at: ctx.word("passwords") - 0.2, vol: 0.22 },
    ];
  },
};
