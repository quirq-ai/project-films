// 04 · The picture is its own answer key. The game, twice: the card covers a piece of the photo, and
// a bigger card covers the last picture of a clip. On "answer key" both cards turn to glass: what
// they hid is the answer, and it was there all along. So nobody has to label anything.

import { CARD, card, cupCard, kitCss, print } from "./_kit.mjs";

const A = { x: 134, y: 268, u: 13 }, C = { y: 325, u: 9.4, x: [700, 1062, 1424] };
const CUPS = [4, 9, 14];

export default {
  id: "04",
  css: `${kitCss("#s04")}
#s04 .key { position: absolute; border: 3px solid var(--link); border-radius: 10px; }
#s04 .tick { position: absolute; width: 54px; height: 54px; border-radius: 50%; background: var(--link); display: grid; place-items: center; }
#s04 .tick svg { width: 30px; height: 30px; fill: none; stroke: var(--surface); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
#s04 .arr { stroke: var(--ink2); stroke-width: 2.2; fill: none; }
#s04 .slot { position: absolute; left: 126px; top: 736px; width: 88px; height: 136px; border: 2.6px dashed var(--link); border-radius: 12px; }
#s04 .zero { left: 135px; top: 742px; font-size: 150px; line-height: 0.86; color: var(--link); }
#s04 .zt { left: 240px; top: 746px; font-size: 58px; line-height: 1; }
#s04 .zs { left: 242px; top: 818px; font-size: 25px; }
#s04 .sm { left: 694px; top: 664px; width: 1050px; }
`,
  html(ctx) {
    const { x, y, u } = A, s = 32 * C.u, b = 7;
    const tick = (id, l, t) => `<div class="tick" id="${id}" style="left:${l}px;top:${t}px" data-layout-allow-overlap><svg viewBox="0 0 24 24"><path d="M4 12.6l5.2 5.4L20 6.6"/></svg></div>`;
    return `${ctx.fig(1, "EXAMPLE · THE GAME")}
<div class="lab" id="s04-h1" style="left:126px;top:226px">A PIECE OF A PHOTO</div>
<div class="lab" id="s04-h2" style="left:694px;top:284px">THE NEXT MOMENT OF A CLIP</div>
${print({ id: "s04-p", x, y, u, sw: 2.1 })}
${C.x.map((cx, i) => print({ id: "s04-c" + i, x: cx, y: C.y, u: C.u, cup: CUPS[i], lod: 1, sw: 1.8 })).join("\n")}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path class="arr" id="s04-ar0" pathLength="100" d="M1017 475H1046M1037 467L1046 475L1037 483"/><path class="arr" id="s04-ar1" pathLength="100" d="M1379 475H1408M1399 467L1408 475L1399 483"/></svg>
<div class="key" id="s04-k1" style="left:${x + CARD.x * u}px;top:${y + CARD.y * u}px;width:${CARD.w * u}px;height:${CARD.h * u}px"></div>
<div class="key" id="s04-k2" style="left:${C.x[2] - b}px;top:${C.y - b}px;width:${s + 2 * b}px;height:${s + 2 * b}px"></div>
${cupCard({ id: "s04-k", x, y, u })}
${card({ id: "s04-K", x: C.x[2] - b, y: C.y - b, w: s + 2 * b, h: s + 2 * b, q: 0.36 })}
${tick("s04-t1", x + (CARD.x + CARD.w) * u - 27, y + CARD.y * u - 27)}${tick("s04-t2", C.x[2] + s - 20, C.y - 34)}
<div class="src sm" id="s04-s">V-JEPA (2024) hides blocks all through a clip. This film’s lab, and the robot version, hide what comes next.</div>
<div class="slot" id="s04-sl"></div><div class="dis zero" id="s04-z" data-layout-allow-overlap>0</div><div class="dis zt" id="s04-zt">labels needed</div><div class="src zs" id="s04-zs">V-JEPA 2 (2025) learned this way from over a million hours of video.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s04-p"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("#s04-h1"), S + 0.2, { y: 8, dur: 0.4 });
    tl.fromTo(["#s04-c0", "#s04-c1", "#s04-c2"].map($), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.12 }, S + 0.24);
    k.rise($("#s04-h2"), S + 0.45, { y: 8, dur: 0.4 });
    k.draw([$("#s04-ar0"), $("#s04-ar1")], S + 0.8, 0.4, 0.3);
    // the two cards land
    const land = (id, at, dx) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none" }, at - 0.55);
      tl.fromTo($(id), { x: dx, y: -70, rotation: 10 }, { x: 0, y: 0, rotation: 0, duration: 0.75, ease: "power3.out" }, at - 0.55);
    };
    land("#s04-k", w("piece"), 300);
    land("#s04-K", w("moment"), 260);
    k.rise($("#s04-s"), w("clip") + 0.2, { y: 10, dur: 0.5 });
    k.pop([$("#s04-k-q"), $("#s04-K-q")], w("what's") - 0.1, { from: 0.4, stagger: 0.12 });
    // and turn to glass
    const g = w("own") - 0.05;
    tl.fromTo([$("#s04-k1"), $("#s04-k2")], { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, g);
    tl.fromTo([$("#s04-k"), $("#s04-K")], { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.inOut", immediateRender: false }, g);
    k.pop([$("#s04-t1"), $("#s04-t2")], w("key") - 0.1, { from: 0.4, stagger: 0.12 });
    const n = w("Nobody");
    k.rise($("#s04-z"), n - 0.05, { y: 26, dur: 0.6 });
    k.rise([$("#s04-sl"), $("#s04-zt")], S + 0.95, { y: 10, dur: 0.5, stagger: 0.08 });
    tl.fromTo($("#s04-sl"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, n + 0.2);
    k.rise($("#s04-zs"), w("own") - 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("piece") + 0.05, vol: 0.24 },
      { name: "seal", at: ctx.word("moment") + 0.05, vol: 0.24 },
      { name: "tick", at: ctx.word("key"), vol: 0.22 },
    ];
  },
};
