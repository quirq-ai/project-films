// 19 · Motion yes, photos no. The published comparison, one test for all four models: the same four
// names in two lists, each sorted by its own score, on one scale. JEPA stands at the top of the
// first and at the bottom of the second.

import { kitCss, print } from "./_kit.mjs";

const PX = [132, 1016], BX = 262, SC = 4.15, Y0 = 452, DY = 80;
const A = [["V-JEPA 2", 75.3, 1], ["PE", 55.4], ["DINOv2", 50.7], ["SigLIP2", 49.9]];
const B = [["SigLIP2", 88.0], ["PE", 87.6], ["DINOv2", 86.1], ["V-JEPA 2", 84.6, 1]];
const f = (v) => v.toFixed(1);

export default {
  id: "19",
  css: `${kitCss("#s19")}
#s19 .n { font-size: 34px; line-height: 1; color: var(--ink2); white-space: nowrap; }
#s19 .n.j { color: var(--link); }
#s19 .bar { position: absolute; height: 42px; border-radius: 3px; border: 2px solid var(--ink2); background: repeating-linear-gradient(-45deg, color-mix(in oklab, var(--ink2) 60%, transparent) 0 1.6px, transparent 1.6px 9px); transform-origin: 0 50%; }
#s19 .bar.j { border-color: var(--link); background: var(--link); }
#s19 .v { font-size: 50px; line-height: 1; }
#s19 .v.j { color: var(--link); }
#s19 .ax { position: absolute; top: ${Y0 - 12}px; width: 2px; height: ${DY * 4 - 14}px; background: var(--ink2); transform-origin: 50% 0; }
#s19 .q { font-size: 66px; line-height: 1; }
#s19 .go { stroke: var(--ink2); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s19 .fall { stroke: var(--link); stroke-width: 3; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s19 .rl { position: absolute; left: 958px; top: 226px; width: 2px; height: 536px; background: var(--line); transform-origin: 50% 0; }
#s19 .sm { font-size: 23px; line-height: 1.42; white-space: nowrap; }
`,
  html(ctx) {
    const rows = (p, list, x) => `<div class="ax" id="s19-x${p}" style="left:${x + BX}px"></div>${list.map(([n, v, j], i) => `<div class="src n ${j ? "j" : ""}" id="s19-n${p}${i}" style="left:${x}px;top:${Y0 + i * DY + 4}px">${n}</div><div class="bar ${j ? "j" : ""}" id="s19-b${p}${i}" style="left:${x + BX}px;top:${Y0 + i * DY}px;width:${Math.round(v * SC)}px"></div><div class="dis v ${j ? "j" : ""}" id="s19-v${p}${i}" style="left:${x + BX + Math.round(v * SC) + 16}px;top:${Y0 + i * DY - 5}px">${f(v)}</div>`).join("")}`;
    const u = 4.6;
    return `${ctx.fig(14, "FROM THE SOURCE · ALL FOUR TESTED THE SAME WAY")}
${[3, 9, 15].map((c, i) => print({ id: "s19-p" + i, x: PX[0] + 6 + i * 186, y: 236, u, cup: c, lod: 1, sw: 1.4 })).join("")}
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">${[0, 1].map((i) => { const x = PX[0] + 6 + i * 186 + 32 * u + 10; return `<path class="go" id="s19-a${i}" pathLength="100" d="M${x} 310H${x + 18}M${x + 11} 303L${x + 18} 310L${x + 11} 317"/>`; }).join("")}</svg>
<div class="dis q" id="s19-q0" style="left:${PX[0] + 566}px;top:262px;font-size:54px;line-height:1.1">What<br>moves?</div>
${print({ id: "s19-p3", x: PX[1] + 6, y: 236, u, cup: 12, lod: 1, sw: 1.4 })}
<div class="dis q" id="s19-q1" style="left:${PX[1] + 190}px;top:262px;font-size:54px;line-height:1.1">What is<br>in the photo?</div>
<div class="rl" id="s19-rl"></div>
${rows("a", A, PX[0])}${rows("b", B, PX[1])}
<div class="lab" id="s19-l0" style="left:${PX[0]}px;top:404px">SOMETHING-SOMETHING V2, % RIGHT</div><div class="lab" id="s19-l1" style="left:${PX[1]}px;top:404px">IMAGENET, % RIGHT</div>
<div class="src sm" id="s19-s0" style="left:${PX[0]}px;top:782px">V-JEPA 2, 2025, Table 4. Photo models: PE (Perception Encoder), DINOv2, SigLIP2.</div><div class="src sm" id="s19-s1" style="left:${PX[0]}px;top:815px">Newer: V-JEPA 2.1 (2026), 77.7. DINOv3 (2025), in its own test, 70.1.</div>
<div class="src sm" id="s19-s2" style="left:${PX[1]}px;top:782px">Same table.</div><div class="src sm" id="s19-s3" style="left:${PX[1]}px;top:815px">Newer: V-JEPA 2.1, 85.5. DINOv3, in its own test, 88.4.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo([0, 1, 2].map((i) => $("#s19-p" + i)), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.12 }, S + 0.02);
    k.draw([$("#s19-a0"), $("#s19-a1")], S + 0.4, 0.35, 0.24);
    k.rise($("#s19-q0"), S + 0.4, { y: 14, dur: 0.5 });
    tl.fromTo($("#s19-rl"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "expo.inOut" }, S + 0.3);
    tl.fromTo($("#s19-p3"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.55);
    k.rise($("#s19-q1"), S + 0.75, { y: 14, dur: 0.5 });
    ["a", "b"].forEach((p, q) => { tl.fromTo($("#s19-x" + p), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power3.out" }, S + 0.8 + q * 0.2); k.rise([0, 1, 2, 3].map((i) => $("#s19-n" + p + i)), S + 0.9 + q * 0.2, { y: 8, dur: 0.4, stagger: 0.06 }); });
    const bar = (p, i, at) => { k.fade($("#s19-b" + p + i), at, 0.08); tl.fromTo($("#s19-b" + p + i), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out" }, at); k.rise($("#s19-v" + p + i), at + 0.35, { y: 10, dur: 0.4 }); };
    bar("a", 0, w("motion") - 0.15);
    [1, 2, 3].forEach((i, n) => bar("a", i, w("three") - 0.05 + n * 0.28));
    k.rise([$("#s19-l0"), $("#s19-l1")], S + 0.85, { y: 8, dur: 0.4, stagger: 0.2 });
    k.rise($("#s19-s0"), w("photo", 0), { y: 8, dur: 0.5 });
    k.rise($("#s19-s1"), w("tested"), { y: 8, dur: 0.5 });
    bar("b", 3, w("naming") + 0.1);
    [2, 1, 0].forEach((i, n) => bar("b", i, w("all") - 0.05 + n * 0.28));
    k.rise($("#s19-s2"), w("naming"), { y: 8, dur: 0.5 });
    k.rise($("#s19-s3"), w("naming") + 0.15, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("motion") + 0.2, vol: 0.2 },
      { name: "tick", at: ctx.word("three"), vol: 0.14 },
      { name: "tick", at: ctx.word("naming") + 0.3, vol: 0.18 },
      { name: "tick", at: ctx.word("all"), vol: 0.14 },
      { name: "tick", at: ctx.word("beat", 1), vol: 0.14 },
    ];
  },
};
