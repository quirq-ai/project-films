// 02 · Not that it is saved. First what Kafka is, in one picture: programs at the left leave
// messages, other programs at the right take them. Then the two things the answer could be, side
// by side: "I have it", and saved on a disk. The equals sign breaks on "doesn't".

import { worldCss } from "./_world.mjs";

const win = (x, y, id, rows) => `<g id="${id}" transform="translate(${x} ${y})"><rect pathLength="100" width="216" height="84" rx="7"/><path pathLength="100" d="M0 24H216"/><circle pathLength="100" cx="14" cy="12" r="3.4"/><circle pathLength="100" cx="27" cy="12" r="3.4"/>${rows.map((w, i) => `<path pathLength="100" class="t" d="M16 ${40 + i * 14}H${16 + w}"/>`).join("")}</g>`;
const L = 128, R = 1576, Y = [214, 316, 418];
const note = (id, x, y) => `<g id="${id}"><rect class="n" pathLength="100" x="${x}" y="${y}" width="62" height="42" rx="4"/><path class="t" pathLength="100" d="M${x + 11} ${y + 15}H${x + 50}M${x + 11} ${y + 27}H${x + 40}"/></g>`;

export default {
  id: "02",
  css: `${worldCss("#s02")}
#s02 .row1 { position: absolute; inset: 0; }
#s02 .dia { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s02 .dia .t { stroke: var(--ink2); stroke-width: 1.8; }
#s02 .dia > g > *, #s02 .dia > path { stroke-dasharray: 100 110; }
#s02 .dia .n { fill: var(--surface); stroke: var(--link); }
#s02 .dia .wire { stroke: var(--ink2); stroke-width: 1.6; }
#s02 .name { position: absolute; left: 510px; width: 900px; top: 226px; text-align: center; font: var(--display-w) 300px/1 var(--display); color: var(--ink); }
#s02 .lab { top: 526px; }
#s02 .half { position: absolute; left: 160px; top: 622px; width: 1600px; height: 2px; background: var(--line); transform-origin: 50% 50%; }
#s02 .says { position: absolute; left: 214px; top: 690px; font: var(--display-w) 122px/1 var(--display); color: var(--link); white-space: nowrap; }
#s02 .eq { position: absolute; left: 766px; top: 672px; width: 150px; height: 150px; fill: none; stroke: var(--ink); stroke-width: 7; stroke-linecap: round; }
#s02 .eq .no { stroke: var(--link); }
#s02 .eq path { stroke-dasharray: 100 110; }
#s02 .ch { position: absolute; left: 968px; top: 636px; width: 330px; height: 246px; overflow: hidden; }
#s02 .ch .in { position: absolute; left: -318px; top: -70px; width: 584px; height: 365px; }
#s02 .disk { position: absolute; left: 1330px; top: 702px; font: var(--display-w) 88px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .cut { position: absolute; left: 1322px; top: 752px; width: 452px; height: 6px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const wire = (y, i) => `<path class="wire" id="s02-w${i}" pathLength="100" d="M${L + 226} ${y + 42}C${L + 330} ${y + 42} 470 358 ${540} 358"/><path class="wire" id="s02-v${i}" pathLength="100" d="M1380 358C1450 358 ${R - 110} ${y + 42} ${R - 10} ${y + 42}"/>`;
    return `<div class="row1" id="s02-top"><svg class="dia" viewBox="0 0 1920 1080">
${Y.map((y, i) => wire(y, i)).join("")}
${win(L, Y[0], "s02-p0", [120, 84])}${win(L, Y[1], "s02-p1", [92, 140])}${win(L, Y[2], "s02-p2", [136, 60])}
${win(R, Y[0], "s02-q0", [76, 130])}${win(R, Y[1], "s02-q1", [128, 96])}${win(R, Y[2], "s02-q2", [100, 72])}
${note("s02-n0", 372, 252)}${note("s02-n1", 402, 337)}${note("s02-n2", 372, 424)}${note("s02-m0", 1456, 252)}${note("s02-m1", 1426, 337)}${note("s02-m2", 1456, 424)}
</svg><div class="name" id="s02-k">Kafka</div>
<div class="lab" id="s02-l1" style="left:${L}px">PROGRAMS LEAVE MESSAGES</div><div class="lab" id="s02-l2" style="right:${1920 - R - 216}px">OTHER PROGRAMS TAKE THEM</div></div>
<div class="half" id="s02-h"></div>
<div class="says" id="s02-s">“I have it”</div>
<svg class="eq" viewBox="0 0 150 150"><path pathLength="100" id="s02-e1" d="M30 58H120"/><path pathLength="100" id="s02-e2" d="M30 96H120"/><path class="no" pathLength="100" id="s02-ne" d="M104 20L46 134"/></svg>
<div class="ch" id="s02-ch"><div class="in">${ctx.plate("vault")}</div></div>
<div class="disk" id="s02-d">saved on a disk</div><div class="cut" id="s02-x"></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const shapes = (id) => Array.from($(id).querySelectorAll("rect, path, circle"));
    const turn = w("So") - 0.12;
    // the first picture waits in the middle of the frame, then makes room
    tl.fromTo($("#s02-top"), { y: 138 }, { y: 0, duration: 0.7, ease: "power3.inOut" }, turn - 0.2);
    tl.fromTo($("#s02-k"), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }, S + 0.03);
    [0, 1, 2].forEach((i) => {
      k.draw(shapes("#s02-p" + i), S + 0.35 + i * 0.12, 0.45, 0.3);
      k.draw(shapes("#s02-q" + i), S + 0.55 + i * 0.12, 0.45, 0.3);
      const a = w("leave") - 0.1 + i * 0.2, b = w("other") - 0.1 + i * 0.16;
      k.draw([$("#s02-w" + i)], a - 0.35, 0.5, 0);
      k.draw([$("#s02-v" + i)], b - 0.35, 0.5, 0);
      tl.fromTo($("#s02-n" + i), { opacity: 0, x: -56 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, a);
      tl.fromTo($("#s02-m" + i), { opacity: 0, x: -56 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, b);
      tl.fromTo(shapes("#s02-n" + i).concat(shapes("#s02-m" + i)), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.01 }, S);
    });
    k.rise($("#s02-l1"), w("programs") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s02-l2"), w("other") - 0.05, { y: 10, dur: 0.4 });
    // then the answer, and what it ought to mean
    tl.fromTo($("#s02-h"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.inOut" }, turn);
    k.rise($("#s02-s"), w("answer") - 0.2, { y: 18, dur: 0.5 });
    k.draw([$("#s02-e1"), $("#s02-e2")], w("mean") - 0.1, 0.35, 0.15);
    k.fade($("#s02-ch"), w("message") - 0.1, 0.2);
    k.drawPlate($("#s02-ch .plate-svg"), w("message") - 0.1, 4, { mainSpread: 0.08, detSpread: 0.1, lbl: 0.4 });
    k.rise($("#s02-d"), w("saved") - 0.15, { y: 18, dur: 0.5 });
    k.draw([$("#s02-ne")], w("doesn't") - 0.12, 0.3, 0);
    k.strike($("#s02-x"), w("doesn't") - 0.02, 0.4, 0);
    k.pulseMeter(w("doesn't"), 1.6);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("leave"), vol: 0.16 },
      { name: "page", at: ctx.word("other"), vol: 0.14 },
      { name: "seal", at: ctx.word("doesn't"), vol: 0.26 },
    ];
  },
};
