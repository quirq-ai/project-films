// 03 · An offer: please take it in. The stage stays as 02 left it. An arrow shows where the heron
// is meant to go (the empty page of the guide). The offer is written in plain words, in the sky
// between the stations; on "GitHub" its place appears on the board, and there it gets its name.

import { worldCss, world, heronArt, wagon, EASEL, NOTICE } from "./_world.mjs";

const O = { x: 478, y: 222, w: 602, h: 190 };

export default {
  id: "03",
  css: `${worldCss("#s03", { show: ["place"] })}
#s03 .offer { position: absolute; left: ${O.x}px; top: ${O.y}px; width: ${O.w}px; height: ${O.h}px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 3px; box-shadow: 0 34px 60px -28px rgba(28,27,24,.4); }
#s03 .offer svg { position: absolute; left: 22px; top: 15px; width: 117px; height: 156px; overflow: hidden; }
#s03 .offer p { position: absolute; left: 172px; font: italic var(--serif-w) 47px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s03 .name { font: var(--display-w) 74px/1 var(--display); }
`,
  html(ctx) {
    const cx = NOTICE.x + NOTICE.w / 2, p = `pathLength="100"`;
    const over = `${heronArt({ ...EASEL, id: "s03-art", bold: 1.45 })}<g transform="translate(545 815)">${wagon("s03-wg")}</g>
<path class="a pen" ${p} id="s03-go" stroke-width="3" d="M614 700C780 610 1100 610 1320 744M1305 725L1321 745L1296 743"/>
<path class="a pen" ${p} id="s03-up" stroke-width="3" d="M1096 330C1180 330 1214 420 1262 482M1259 464L1263 484L1245 475"/>
<text class="li name" id="s03-n1" data-layout-allow-overlap x="${cx}" y="${NOTICE.y + 132}" text-anchor="middle">a pull</text><text class="li name" id="s03-n2" x="${cx}" y="${NOTICE.y + 204}" text-anchor="middle">request</text>`;
    return `${ctx.fig(2, "WHAT YOU WANT, SAID IN TWO SENTENCES")}
${world(ctx, "s03", over)}
<div class="offer" id="s03-o">${heronArt({ x: 0, y: 0, w: 117, bold: 1.5 })}<p id="s03-o1" style="top:44px">Here's my work.</p><p id="s03-o2" style="top:108px">Please take it in.</p></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw([$("#s03-go")], w("get") - 0.1, 0.9, 0, "power2.inOut");
    const o = $("#s03-o");
    tl.fromTo(o, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("you") + 0.1);
    tl.fromTo(o, { y: 26 }, { y: 0, duration: 0.6, ease: "power3.out" }, w("you") + 0.1);
    k.rise($("#s03-o1"), w("here's") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s03-o2"), w("please") - 0.1, { y: 12, dur: 0.45 });
    const place = $(".K-place");
    tl.fromTo(place, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("On") - 0.05);
    k.draw([$("#s03-up")], w("GitHub") + 0.1, 0.7, 0);
    k.rise($("#s03-n1"), w("pull") - 0.15, { y: 14, dur: 0.5 });
    k.rise($("#s03-n2"), w("request") - 0.15, { y: 14, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("you") + 0.15, vol: 0.2 }, { name: "tick", at: ctx.word("pull"), vol: 0.14 }];
  },
};
