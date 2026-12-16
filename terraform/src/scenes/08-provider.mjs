// 08 · A program that knows what a database is. Left, what Terraform has: the order off the map,
// and a block whose inside it cannot read. Right, a workshop with its shutter down and no name
// over it. Terraform rings; the shutter goes up on a room where a database is standing.

import { BELL, OPEN, SIGN } from "../../assets/plates/src/hatch-geo.mjs";
import { arrowHead, P } from "../../assets/plates/src/lib.mjs";
import { eye, flag, pth, theodolite } from "../../assets/plates/src/shapes.mjs";
import { art, artCss, cardCss, g } from "./_art.mjs";

const I = [238, 868, 300], e = eye(...I), end = [BELL[0] - 54, BELL[1] - 34]; // the instrument; its call to the bell
const call = `M${P(e[0] + 12, e[1])}C${P(e[0] + 250, e[1] - 6)} ${P(end[0] - 260, end[1] - 14)} ${P(...end)}${arrowHead(...end, 0.06, 26)}`;
const F = [[138, 318, 1, 236], [698, 318, 2, 796]]; // the two flags: pole, foot, number, where the words start

export default {
  id: "08",
  css: `${artCss("#s08")}${cardCss("#s08", { font: 30, lh: 46, pad: 16, padX: 30 })}
#s08 .fn { position: absolute; width: 50px; text-align: center; font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
#s08 .od { position: absolute; top: 224px; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .od em { font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); margin: 0 4px; }
#s08 .blk { left: 120px; top: 358px; width: 700px; height: 170px; }
#s08 .un { display: inline-flex; gap: 18px; align-items: center; height: 46px; padding-left: 36px; }
#s08 .un i { display: block; height: 16px; border-radius: 8px; background: color-mix(in oklab, var(--ink) 17%, var(--surface)); }
#s08 .un span { font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s08 .q1 { position: absolute; left: 846px; top: 364px; font: var(--display-w) 170px/0.9 var(--display); color: var(--link); }
#s08 .tf { position: absolute; left: 388px; top: 806px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .ca { position: absolute; left: 400px; top: 690px; width: 400px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s08 .sg { position: absolute; left: ${SIGN.x}px; top: ${SIGN.y}px; width: ${SIGN.w}px; height: ${SIGN.h}px; display: grid; place-items: center; font: var(--display-w) 54px/1 var(--display); letter-spacing: 1px; color: var(--link); white-space: nowrap; }
#s08 .nm { position: absolute; left: ${OPEN[0]}px; top: 738px; width: ${OPEN[2]}px; text-align: center; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s08 .rg { position: absolute; left: 1166px; top: 780px; display: flex; gap: 24px; align-items: center; white-space: nowrap; }
#s08 .rg b { font: var(--display-w) 96px/0.95 var(--display); color: var(--ink); }
#s08 .rg div { font: italic var(--serif-w) 28px/1.16 var(--serif); color: var(--ink2); }
#s08 .rg small { display: block; margin-top: 7px; font: 500 15px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 2.4px; color: var(--muted); }
`,
  html(ctx) {
    return `<div class="pw" id="s08-pw">${ctx.plate("hatch")}</div>
${ctx.fig(4, "EXAMPLE, FROM THE SOURCE")}
${art("s08-art", [g("f1", flag(F[0][0], F[0][1])), g("f2", flag(F[1][0], F[1][1])), g("instr", theodolite(...I)), g("call", [pth(call, "a", 6)])])}
${F.map(([x, y, n], i) => `<div class="fn" id="s08-fn${i + 1}" style="left:${x + 1}px;top:${y - 96}px">${n}</div>`).join("")}
<div class="od" id="s08-o1" style="left:${F[0][3]}px">the password <em>and</em> the photos</div>
<div class="od" id="s08-o2" style="left:${F[1][3]}px">the database</div>
<div class="term blk" id="s08-blk"><div class="body"><div class="ln">resource <span class="hl">"aws_db_instance"<u id="s08-u"></u></span> "shop" {</div><div class="ln"><div class="un" id="s08-un"><i style="width:120px"></i><i style="width:64px"></i><i style="width:96px"></i><span id="s08-ur">kept, but not understood</span></div></div><div class="ln">}</div></div></div>
<div class="q1" id="s08-q1">?</div>
<div class="ca" id="s08-ca">starts another program</div>
<div class="tf" id="s08-tf">Terraform</div>
<div class="sg" id="s08-sg">a provider</div>
<div class="nm" id="s08-nm">terraform-provider-aws</div>
<div class="rg" id="s08-rg"><b>8,019</b><div>providers in the public registry,<br>34 of them official<small>COUNTED 16 DEC 2026</small></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
      return g;
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the wall, its shutter down; the room behind it stays dark until it goes up
    G("shutter", S + 0.05, 0.6, 0.6);
    G("wall", S + 0.1, 0.8, 0.7);
    G("sign", S + 0.35, 0.5, 0.3);
    G("bell", S + 0.6, 0.5, 0.4);
    // what Terraform has
    G("f1", S + 0.1, 0.45, 0.3); G("f2", S + 0.25, 0.45, 0.3);
    k.fade($("#s08-fn1"), S + 0.35, 0.2); k.fade($("#s08-fn2"), S + 0.5, 0.2);
    k.rise($("#s08-o1"), S + 0.2, { y: 10, dur: 0.45 }); k.rise($("#s08-o2"), S + 0.35, { y: 10, dur: 0.45 });
    G("instr", S + 0.45, 0.8, 0.9);
    k.rise($("#s08-tf"), w("Terraform") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($("#s08-blk"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.5);
    // and what it has no idea of
    k.fade($("#s08-ur"), w("no") - 0.05, 0.35);
    k.strike($("#s08-u"), w("database") - 0.1, 0.45, 0);
    k.pop($("#s08-q1"), w("idea") - 0.05, { from: 0.5, dur: 0.5 });
    // it rings, and the shutter goes up
    const r = w("starts") - 0.15;
    G("call", r, 0.65, 0);
    k.rise($("#s08-ca"), r + 0.1, { y: 8, dur: 0.4 });
    const bx = "840 640"; // the bell's foot, in the plate's own units
    [0, 1, 2, 3].forEach((i) => tl.fromTo(el.querySelector(".K-bell"), { rotation: i % 2 ? 7 : -7, svgOrigin: bx }, { rotation: i === 3 ? 0 : i % 2 ? -7 : 7, duration: 0.08, ease: "sine.inOut", immediateRender: false }, r + 0.62 + i * 0.08));
    const up = w("program") - 0.15;
    tl.fromTo(el.querySelector(".K-shutter .slats"), { y: 0 }, { y: -316, duration: 0.95, ease: "power3.inOut" }, up);
    const behind = ["room", "tools", "g1", "g2", "drum", "pail"].map((i) => el.querySelector(".K-" + i));
    tl.fromTo(behind, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, up);
    tl.fromTo(behind[2], { rotation: 0, svgOrigin: "1066 406" }, { rotation: 108, duration: S + T - up, ease: "none" }, up);
    tl.fromTo(behind[3], { rotation: 0, svgOrigin: "1148.5 439" }, { rotation: -168, duration: S + T - up, ease: "none" }, up);
    tl.fromTo($("#s08-q1"), { opacity: 1 }, { opacity: 0.25, duration: 0.5, ease: "none", immediateRender: false }, w("does") - 0.1);
    k.rise($("#s08-sg"), w("provider") - 0.15, { y: 10, dur: 0.4 });
    k.rise($("#s08-nm"), w("provider") + 0.3, { y: 10, dur: 0.4 });
    k.rise($("#s08-rg"), w("provider") + 0.45, { y: 14, dur: 0.5 }); // up early enough to be read by the end of "Anyone can write one"
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("starts") - 0.1, vol: 0.16 },
      { name: "bell", at: ctx.word("starts") + 0.5, vol: 0.3 },
      { name: "whoosh", at: ctx.word("program") - 0.1, vol: 0.22 },
      { name: "seal", at: ctx.word("provider"), vol: 0.22 },
    ];
  },
};
