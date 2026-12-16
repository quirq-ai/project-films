// 13 · Ask again, then build. The password drops into the gap in the database block, and the same
// question goes to the same workshop a second time. Below, the two answers line by line: the one
// that was approved and the one that came now. A filled gap is fine. Anything else that differs
// turns its sign over, the shutter comes down, and nothing is built.

import { arrowHead, P } from "../../assets/plates/src/lib.mjs";
import { pth, smallHatch } from "../../assets/plates/src/shapes.mjs";
import { art, artCss, bar, cardCss, g, strip, stripCss } from "./_art.mjs";

const H = smallHatch(1064, 304, 330, 182, 0.62), B = [H.BELL[0] - 34, H.BELL[1] - 22];
const F = 30, C = 18, CW = 18, SY = 584, RH = 66; // the two answers: first row, row height
const AX = 120, NX = 1070, SW = 730;
const call = `M${P(706, 344)}C${P(800, 344)} ${P(B[0] - 110, B[1] - 60)} ${P(...B)}${arrowHead(...B, 0.46, 22)}`;
const rowTop = (i) => SY + 66 + RH * i;

export default {
  id: "13",
  css: `${artCss("#s13")}${stripCss("#s13")}${cardCss("#s13", { font: F, lh: 56, pad: 12, padX: 34 })}
#s13 .blk { left: 120px; top: 222px; width: 576px; height: 182px; }
#s13 .sh { position: absolute; top: ${SY}px; width: ${SW}px; height: 282px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); }
#s13 .sh i { position: absolute; left: 24px; right: 24px; height: 1.5px; background: var(--con); opacity: .55; }
#s13 .hd { position: absolute; top: ${SY + 12}px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .r { position: absolute; height: ${RH}px; font: 400 ${F}px/${RH}px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s13 .r em { font-style: normal; color: var(--link); }
#s13 .si { position: absolute; left: 858px; width: 204px; height: ${RH}px; display: grid; place-items: center; font: var(--display-w) 78px/0.7 var(--display); color: var(--link); }
#s13 .si.t { font: italic var(--serif-w) 36px/1 var(--serif); }
#s13 .qn { position: absolute; left: 716px; top: 262px; width: 300px; font: italic var(--serif-w) 35px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .ru { position: absolute; left: 122px; top: 462px; font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s13 .sg { position: absolute; left: ${H.SIGN[0]}px; top: ${H.SIGN[1]}px; width: ${H.SIGN[2]}px; height: ${H.SIGN[3]}px; display: grid; place-items: center; font: var(--display-w) 34px/1 var(--display); color: var(--link); white-space: nowrap; }
#s13 .no { position: absolute; left: 1456px; top: 374px; font: var(--display-w) 58px/1.0 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .er { position: absolute; left: 1458px; top: 296px; font: 400 22px/30px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const val = (i, k2, v, id, x) => `<div class="r" id="s13-${id}" style="left:${x}px;top:${rowTop(i)}px">${k2}${v}</div>`;
    const sx = (x) => x + 34 + C * 11, sy = rowTop(1) + (RH - 26) / 2;
    return `${ctx.fig(9, "EXAMPLE, FROM THE SOURCE")}
<div class="term blk" id="s13-blk">${bar("THE DATABASE BLOCK")}<div class="body"><div class="ln">engine   = "mysql"</div><div class="ln">password = </div></div></div>
${strip("s13-gap", 120 + 2 + 34 + C * 11, 222 + 2 + 44 + 12 + 56 + 15, CW, { state: "plan" })}
${strip("s13-fill", 120 + 2 + 34 + C * 11, 222 + 2 + 44 + 12 + 56 + 15, CW, { state: "made", dots: true })}
${art("s13-art", [g("room", H.room), g("shutter", H.shutter), g("wall", H.wall), g("sign", H.sign), g("bell", H.bell), g("call", [pth(call, "a", 6)])])}
<div class="sg" id="s13-sg">the provider</div>
<div class="qn" id="s13-qn">What would you do?</div>
<div class="sh" id="s13-sa" style="left:${AX}px">${[0, 1, 2].map((i) => `<i style="top:${62 + RH * i}px"></i>`).join("")}</div>
<div class="sh" id="s13-sn" style="left:${NX}px">${[0, 1, 2].map((i) => `<i style="top:${62 + RH * i}px"></i>`).join("")}</div>
<div class="hd" id="s13-ha" style="left:${AX + 34}px">the answer you approved</div>
<div class="hd" id="s13-hn" style="left:${NX + 34}px">the answer now</div>
<div class="hd" id="s13-hx" style="left:${NX + 34}px" data-layout-allow-overlap>if it were another answer</div>
${val(0, "engine   = ", '"mysql"', "a0", AX + 34)}${val(1, "password = ", "", "a1", AX + 34)}${val(2, "address  = ", "(known after apply)", "a2", AX + 34)}
${strip("s13-ag", sx(AX), sy, CW, { state: "plan" })}
${val(0, "engine   = ", "", "n0", NX + 34)}${val(1, "password = ", "", "n1", NX + 34)}${val(2, "address  = ", "(known after apply)", "n2", NX + 34)}
<div class="r" id="s13-v0" style="left:${NX + 34 + C * 11}px;top:${rowTop(0)}px">"mysql"</div>
<div class="r" id="s13-v1" style="left:${NX + 34 + C * 11}px;top:${rowTop(0)}px" data-layout-allow-overlap><em>"postgres"</em></div>
${strip("s13-nf", sx(NX), sy, CW, { state: "made", dots: true })}
<div class="si" id="s13-e0" style="top:${rowTop(0)}px">=</div>
<div class="si" id="s13-x0" style="top:${rowTop(0)}px" data-layout-allow-overlap>&ne;</div>
<div class="si t" id="s13-e1" style="top:${rowTop(1)}px">filled</div>
<div class="si" id="s13-e2" style="top:${rowTop(2)}px">=</div>
<div class="ru" id="s13-ru">Gaps may be filled. Nothing else may change.</div>
<div class="no" id="s13-no">Terraform<br>refuses to build</div>
<div class="er" id="s13-er">Error: Provider produced<br>inconsistent final plan</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s13-blk"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, S + 0.02);
    k.fade($("#s13-gap"), S + 0.2, 0.3);
    G("shutter", S + 0.1, 0.5, 0.5); G("wall", S + 0.15, 0.5, 0.5); G("sign", S + 0.25, 0.4, 0.3); G("bell", S + 0.35, 0.4, 0.3);
    k.fade($("#s13-sg"), S + 0.5, 0.3);
    tl.fromTo([$("#s13-sa"), $("#s13-sn")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.1 }, S + 0.2);
    for (const i of ["ha", "a0", "a1", "a2", "ag"]) k.fade($("#s13-" + i), S + 0.35, 0.35);
    k.fade($("#s13-hn"), S + 0.5, 0.35);
    // the gap is filled
    const fill = $("#s13-fill"), f = w("filled");
    tl.fromTo(fill, { opacity: 0, y: -70 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.in" }, f - 0.35);
    tl.fromTo($("#s13-gap"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, f + 0.1);
    // the same question, again
    const a = w("asks") - 0.1, slats = el.querySelector(".K-shutter .slats"), open = -(slats.ownerSVGElement.height.baseVal.value - 18), bell = el.querySelector(".K-bell");
    G("call", a, 0.5, 0);
    k.rise($("#s13-qn"), a, { y: 8, dur: 0.4 });
    [0, 1, 2, 3].forEach((j) => tl.fromTo(bell, { rotation: j % 2 ? 7 : -7, svgOrigin: "1012 486" }, { rotation: j === 3 ? 0 : j % 2 ? -7 : 7, duration: 0.08, ease: "sine.inOut", immediateRender: false }, a + 0.45 + j * 0.08));
    tl.fromTo(el.querySelector(".K-room"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, a + 0.4);
    tl.fromTo(slats, { y: 0 }, { y: open, duration: 0.5, ease: "power3.out" }, a + 0.5);
    // the answer comes back, line by line
    const n = w("again") - 0.45;
    [["n0", "v0", "e0"], ["n1", "nf", "e1"], ["n2", "e2"]].forEach((ids, i) => ids.forEach((id) => (id[0] === "e" ? k.pop($("#s13-" + id), n + 0.2 + i * 0.2, { from: 0.6, dur: 0.35 }) : k.fade($("#s13-" + id), n + i * 0.2, 0.2))));
    k.rise($("#s13-ru"), w("If") - 0.35, { y: 10, dur: 0.45 });
    // unless it is another one
    const x = w("isn't") - 0.1, swap = (from, to, t) => {
      tl.fromTo($(from), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, t);
      tl.fromTo($(to), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t + 0.05);
    };
    swap("#s13-hn", "#s13-hx", w("If") - 0.05);
    swap("#s13-v0", "#s13-v1", x - 0.3);
    swap("#s13-e0", "#s13-x0", x);
    tl.fromTo($("#s13-x0"), { scale: 1.7 }, { scale: 1, duration: 0.35, ease: "power3.out" }, x + 0.05);
    k.fade($("#s13-er"), x + 0.45, 0.35);
    const r = w("refuses") - 0.15;
    tl.fromTo(slats, { y: open }, { y: 0, duration: 0.3, ease: "power3.in", immediateRender: false }, r);
    k.rise($("#s13-no"), r - 0.2, { y: 12, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("filled") + 0.05, vol: 0.22 },
      { name: "bell", at: ctx.word("asks") + 0.35, vol: 0.28 },
      { name: "tick", at: ctx.word("again") - 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("isn't"), vol: 0.24 },
      { name: "seal", at: ctx.word("refuses") + 0.1, vol: 0.28 },
    ];
  },
};
