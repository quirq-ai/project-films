// 16 · The shape was already settled. The order on the left, the semicolon on the right, and under
// them the same eight characters in two places: typed into the line the semicolon is read for shape
// and starts a new command; in a value it comes too late for that, and is part of a name.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, tilesCss, tiles } from "./_bench.mjs";

const BX = 900, BC = 110, BY = 456, BH = 128; // the value, large
const A = 134, B = 986, RC = 56, RY = 696, RH = 80; // the two rows under it
const under = (x, a, b) => `M${x + a * RC + 4} ${RY + RH + 10}V${RY + RH + 21}H${x + (b + 1) * RC - 4}V${RY + RH + 10}`;
const mid = (x, a, b) => x + ((a + b + 1) * RC) / 2;

export default {
  id: "16",
  css: `${stageCss("#s16")}${smallCss("#s16")}${tilesCss("#s16")}
#s16 .st2 { position: absolute; left: 134px; display: flex; align-items: center; gap: 24px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .st2 i { width: 50px; height: 50px; box-sizing: border-box; border: 3px solid var(--link); border-radius: 50%; text-align: center; font: 600 26px/44px "JetBrains Mono", monospace; color: var(--link); }
#s16 .mark { stroke: var(--link); stroke-width: 5; }
#s16 .hd { position: absolute; top: 648px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s16 .ul { position: absolute; top: ${RY + RH + 27}px; transform: translateX(-50%); font: italic var(--serif-w) 34px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s16 .ul.on { color: var(--link); }
#s16 .res { position: absolute; top: ${RY + 14}px; font: var(--display-w) 50px/1 var(--display); color: var(--link); white-space: nowrap; }
#s16 .wait { stroke: var(--con); stroke-width: 2; stroke-dasharray: 10 9 !important; }
#s16 .bx { stroke: var(--link); stroke-width: 3; }`,
  html(ctx) {
    const row = (id, x) => tiles(`s16-${id}`, "cp my; boom", { x, y: RY, cell: RC, h: RH, font: 50 });
    return `${ctx.fig(11, "BASH · THE SHAPE COMES FIRST")}
${stage(ctx, "s16", { words: ["cp", "bare", "quoted", "echo", "saved"], frame: true, soft: [16, 21, 26], patch: [["boom", 3, 7, "my; boom", 30]] })}
<div class="st2" id="s16-o1" style="top:464px"><i>1</i><span id="s16-o1t">the shape is settled</span></div>
<div class="st2" id="s16-o2" style="top:546px"><i>2</i><span id="s16-o2t">a value is looked at</span></div>
${tiles("s16-v", "my; boom", { x: BX, y: BY, cell: BC, h: BH, font: 96 })}
<svg class="ov"><rect id="s16-ring" class="mark" pathLength="100" x="${BX + 2 * BC + 1}" y="${BY - 3}" width="${BC - 2}" height="${BH + 6}" rx="8"/></svg>
<div class="hd" id="s16-ha" style="left:${A}px">TYPED INTO THE LINE, IT IS READ FOR SHAPE</div><div class="hd" id="s16-hb" style="left:${B}px">AS A VALUE, IT COMES TOO LATE FOR THAT</div>
<svg class="ov" id="s16-wait"><rect class="wait" x="${A + 1}" y="${RY + 1}" width="${11 * RC - 2}" height="${RH - 2}" rx="4"/><rect class="wait" x="${B + 1}" y="${RY + 1}" width="${11 * RC - 2}" height="${RH - 2}" rx="4"/></svg>
${row("a", A)}${row("b", B)}
<svg class="ov"><path id="s16-a1" class="br" pathLength="100" d="${under(A, 0, 4)}"/><path id="s16-a2" class="bx" pathLength="100" d="${under(A, 7, 10)}"/>
<path id="s16-b0" class="br" pathLength="100" d="${under(B, 0, 1)}"/><path id="s16-b1" class="bx" pathLength="100" d="${under(B, 3, 5)}"/><path id="s16-b2" class="bx" pathLength="100" d="${under(B, 7, 10)}"/></svg>
<div class="ul" id="s16-la" style="left:${mid(A, 0, 4)}px">a command</div><div class="ul on" id="s16-lb" style="left:${mid(A, 7, 10)}px">a new command</div>
<div class="ul on" id="s16-lc" style="left:${mid(B, 3, 5)}px">a name</div><div class="ul on" id="s16-ld" style="left:${mid(B, 7, 10)}px">a name</div>
<div class="small" id="s16-ex" style="left:${B}px;top:858px">EXCEPT IN eval, bash -c AND SUMS</div>
${glass("s16", { n: 2 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(1, { hidden: true });
    G.show(S + 0.35, 0.3);
    // back to the moment before the value is looked at: it lifts off again
    const pb = own("patch-boom");
    tl.fromTo(pb, { opacity: 1, y: 0, scale: 1 }, { opacity: 1, y: 0, scale: 1, duration: 0.01 }, S);
    tl.fromTo(pb, { opacity: 1, y: 0 }, { opacity: 0, y: -22, duration: 0.35, ease: "power2.in", immediateRender: false }, S + 0.35);
    const lock = own("chase").querySelector(".K-lock");
    // the order
    tl.fromTo(own("v"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    tl.fromTo(own("v-t3"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo([own("o1"), own("o2")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, S + 0.15);
    tl.fromTo(own("wait"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.3);
    tl.fromTo(own("wait"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("then") + 0.15);
    G.in(own("o1t"), w("shape") - 0.1, { y: 14, dur: 0.45 });
    const s = w("settled") - 0.05;
    tl.fromTo(lock, { y: 0 }, { y: -9, duration: 0.16, ease: "power2.out" }, s - 0.2);
    tl.fromTo(lock, { y: -9 }, { y: 0, duration: 0.14, ease: "power3.in", immediateRender: false }, s - 0.02);
    G.in(own("o2t"), w("looked") - 0.1, { y: 14, dur: 0.45 });
    G.go(3, w("bash") - 0.05, 0.5);
    tl.fromTo(pb, { opacity: 0, y: 26, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, w("value") - 0.1);
    G.go(8, w("value") - 0.05, 0.5);
    G.go(9, w("By") - 0.1, 0.35);
    // by then, even a semicolon
    tl.fromTo([own("a"), own("b")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.12 }, w("then") - 0.1);
    tl.fromTo([own("a-t2"), own("a-t6"), own("b-t2"), own("b-t6")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo([own("ha"), own("hb")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none", stagger: 0.12 }, w("then"));
    k.draw([own("ring")], w("semicolon") - 0.1, 0.6, 0);
    for (const c of ["v-c2", "a-c5", "b-c5"]) tl.fromTo(own(c), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.25, ease: "none" }, w("semicolon"));
    // read for shape, it starts a new command
    k.draw([own("a1")], w("which") - 0.05, 0.4, 0, "power2.out");
    tl.fromTo(own("la"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("which") + 0.15);
    k.draw([own("a2")], w("new") - 0.15, 0.4, 0, "power2.out");
    G.in(own("lb"), w("new"), { y: 6, dur: 0.4 });
    G.in(own("ex"), w("starts") - 0.2, { y: 8, dur: 0.4 });
    // in a value, it is part of a name
    const j = w("is") - 0.1;
    k.draw([own("b0")], j, 0.35, 0, "power2.out");
    k.draw([own("b1")], j + 0.1, 0.4, 0, "power2.out");
    G.in(own("lc"), j + 0.25, { y: 6, dur: 0.4 });
    k.draw([own("b2")], w("just") + 0.05, 0.4, 0, "power2.out");
    G.in(own("ld"), w("just") + 0.2, { y: 6, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("settled") + 0.04, vol: 0.34 },
      { name: "pencil", at: ctx.word("semicolon"), vol: 0.14 },
      { name: "tick", at: ctx.word("new"), vol: 0.18 },
      { name: "tick", at: ctx.word("just"), vol: 0.18 },
    ];
  },
};
