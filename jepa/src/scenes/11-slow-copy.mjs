// 11 · Guard one: a slow copy. The machine as it was, round after round, fading into the past; all
// those selves run together into the helper, which is never corrected itself, only averaged. At the
// right, what happens when the copy stops being slow, and the paper that does without one.

import { kitCss, machine } from "./_kit.mjs";

const N = 5, W = 190, k = W / 400, X0 = 122, STEP = 214, Y = 262;
const H = { x: 432, y: 594, w: 288 }, hx = H.x + 172 * (H.w / 400), hy = H.y - 8;
const top = (i) => [X0 + i * STEP + 172 * k, Y + 320 * k + 10];

export default {
  id: "11",
  css: `${kitCss("#s11")}
#s11 .flow { stroke: var(--link); fill: none; stroke-dasharray: 100 110; }
#s11 .fix { stroke: var(--ink2); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s11 .rl { position: absolute; left: 1248px; top: 226px; width: 2px; height: 640px; background: var(--line); transform-origin: 50% 0; }
#s11 .cl { left: 1290px; white-space: nowrap; }
#s11 .hb { position: absolute; left: 1290px; height: 34px; border-radius: 3px; background: repeating-linear-gradient(-45deg, var(--link) 0 2px, transparent 2px 9px), color-mix(in oklab, var(--link) 22%, transparent); border: 2px solid var(--link); transform-origin: 0 50%; }
#s11 .hb.z { border-color: var(--ink); background: var(--ink); }
#s11 .tr { position: absolute; left: 1290px; width: 380px; height: 34px; border-radius: 3px; border: 2px solid var(--line); }
#s11 .wait { fill: none; stroke: var(--muted); stroke-width: 1.8; stroke-dasharray: 7 7; }
#s11 .nu { font-size: 58px; line-height: 1; }
#s11 .t1 { font-size: 27px; color: var(--ink2); }
#s11 .sm { font-size: 22px; line-height: 1.38; }
#s11 .it { font-size: 30px; }
`,
  html(ctx) {
    const bar = (v) => Math.max(3, Math.round(v * 3.8));
    return `${ctx.fig(7, "FROM THE SOURCE")}
<div class="lab" id="s11-h0" style="left:126px;top:222px">THE MACHINE’S PAST SELVES</div>
<div class="lab" id="s11-h1" style="left:${X0 + 4 * STEP + 2}px;top:222px">NOW</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">${[0, 1, 2, 3].map((i) => `<rect class="wait" id="s11-e${i}" x="${X0 + i * STEP - 4}" y="${Y - 12}" width="${W + 8}" height="${Math.round(330 * k) + 14}" rx="12"/>`).join("")}</svg>
${Array.from({ length: N }, (_, i) => `<div id="s11-m${i}" style="opacity:0"><div style="opacity:${[0.3, 0.42, 0.56, 0.74, 1][i]}">${machine({ id: "s11-mm" + i, x: X0 + i * STEP, y: Y, w: W, lod: i === 4 ? 2 : 1, sw: 1.7 })}</div></div>`).join("")}
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">${Array.from({ length: N }, (_, i) => { const [x, y] = top(i); return `<path class="flow" id="s11-f${i}" pathLength="100" style="stroke-width:${[1.6, 2.2, 2.9, 3.6, 4.4][i]}" d="M${x} ${y}C${x} ${y + 92} ${hx + (i - 2) * 22} ${hy - 110} ${hx + (i - 2) * 16} ${hy}"/>`; }).join("")}
<path class="fix" id="s11-fix" pathLength="100" d="M${X0 + 4 * STEP + 182} ${Y + 92}C${X0 + 4 * STEP + 246} ${Y + 110} ${X0 + 4 * STEP + 226} ${Y + 222} ${X0 + 4 * STEP + 136} ${Y + 164}M${X0 + 4 * STEP + 145} ${Y + 180}L${X0 + 4 * STEP + 136} ${Y + 164}L${X0 + 4 * STEP + 154} ${Y + 165}"/></svg>
${machine({ id: "s11-H", ...H, sw: 2, draw: true })}
<div class="lab" id="s11-hh" style="left:748px;top:660px">THE HELPER</div><div class="it blue" id="s11-hs" style="left:746px;top:686px">a slow copy: their average</div>
<div class="src" id="s11-hn" style="left:748px;top:738px;width:430px">No correction ever reaches it.<br>It keeps 0.996 of itself each round (I-JEPA).</div>
<div class="src ctr" id="s11-fx" style="left:${X0 + 4 * STEP - 30}px;width:260px;top:${Y + 222}px">corrected every round</div>
<div class="rl" id="s11-rl"></div>
<div class="lab cl" id="s11-c0" style="top:222px">HOW WELL IT LEARNED</div>
<div class="src cl t1" id="s11-a0" style="top:266px">with a slow copy</div><div class="tr" id="s11-t0" style="top:306px"></div><div class="hb" id="s11-b0" style="top:306px;width:${bar(72.5)}px"></div><div class="dis nu" id="s11-n0" style="left:1688px;top:296px;color:var(--link)">72.5</div>
<div class="src cl t1" id="s11-a1" style="top:366px">with a copy that keeps up at once</div><div class="tr" id="s11-t1" style="top:406px"></div><div class="hb z" id="s11-b1" style="top:406px;width:${bar(0.3)}px"></div><div class="dis nu" id="s11-n1" style="left:1688px;top:396px">0.3</div>
<div class="src cl sm" id="s11-s0" style="top:464px">% of photos named right: BYOL, 2020, Table 5a.</div><div class="src cl sm" id="s11-s3" style="top:496px">In the toy, a quick copy fell in 4 times in 5.</div>
<div class="lab cl" id="s11-c1" style="top:574px">BUT WHY?</div>
<div class="src cl t1" id="s11-a2" style="top:610px">without a slow copy: SimSiam, 2020</div><div class="tr" id="s11-t2" style="top:650px"></div><div class="hb" id="s11-b2" style="top:650px;width:${bar(67.7)}px"></div><div class="dis nu" id="s11-n2" style="left:1688px;top:640px;color:var(--link)">67.7</div>
<div class="src cl sm" id="s11-s1" style="top:706px">Its helper is never corrected either. If it is: 0.1.</div>
<div class="src cl sm" id="s11-s2" style="top:752px">Still argued: “Drive vs Decay”, NeurIPS 2026.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the machine now, and the helper that needs a guard
    k.fade($("#s11-m4"), S + 0.02, 0.35);
    k.rise([$("#s11-h0"), $("#s11-h1")], S + 0.25, { y: 8, dur: 0.4 });
    for (let i = 0; i < 4; i++) tl.fromTo($("#s11-e" + i), { opacity: 0 }, { opacity: 0.75, duration: 0.4, ease: "none" }, S + 0.35 + (3 - i) * 0.07);
    tl.fromTo($("#s11-H"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.15);
    k.draw(Array.from($("#s11-H").querySelectorAll("path,rect,circle")), S + 0.15, 0.6, 0.5);
    k.rise($("#s11-hh"), w("helper") - 0.1, { y: 8, dur: 0.4 });
    k.draw([$("#s11-fix")], S + 0.6, 0.6, 0);
    k.rise($("#s11-fx"), S + 0.9, { y: 8, dur: 0.4 });
    // its past selves step back, one by one, and run together
    const p = w("slow") - 0.2;
    for (let i = 3; i >= 0; i--) { const t = p + (3 - i) * 0.26; tl.fromTo($("#s11-m" + i), { opacity: 0, x: 120 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, t); tl.fromTo($("#s11-e" + i), { opacity: 0.75 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t + 0.1); }
    k.rise($("#s11-hs"), w("copy") - 0.1, { y: 10, dur: 0.45 });
    k.draw([4, 3, 2, 1, 0].map((i) => $("#s11-f" + i)), w("average") - 0.1, 0.8, 0.6);
    k.rise($("#s11-hn"), w("selves") - 0.2, { y: 10, dur: 0.5 });
    // if it stays slow
    const bar = (i, at) => { k.fade($("#s11-b" + i), at + 0.1, 0.2); tl.fromTo($("#s11-b" + i), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.out" }, at + 0.1); k.rise($("#s11-n" + i), at + 0.3, { y: 10, dur: 0.4 }); };
    tl.fromTo($("#s11-rl"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "expo.inOut" }, S + 0.5);
    // its two tracks wait for their numbers from the first second
    k.rise($("#s11-c0"), S + 0.5, { y: 8, dur: 0.4 });
    k.rise([$("#s11-a0"), $("#s11-t0"), $("#s11-a1"), $("#s11-t1")], S + 0.6, { y: 8, dur: 0.4, stagger: 0.07 });
    bar(0, w("works") - 0.15);
    bar(1, w("stays") - 0.1);
    k.rise($("#s11-s0"), w("works") + 0.1, { y: 8, dur: 0.45 });
    k.rise($("#s11-s3"), w("slow", 1) - 0.1, { y: 8, dur: 0.45 });
    k.rise([$("#s11-c1"), $("#s11-a2"), $("#s11-t2")], w("people") - 0.2, { y: 8, dur: 0.4, stagger: 0.06 });
    bar(2, w("still") - 0.15);
    k.rise($("#s11-s1"), w("argue") - 0.1, { y: 8, dur: 0.45 });
    k.rise($("#s11-s2"), w("why") - 0.2, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("slow") - 0.1, vol: 0.14 },
      { name: "pencil", at: ctx.word("average"), vol: 0.16 },
      { name: "tick", at: ctx.word("works"), vol: 0.18 },
      { name: "tick", at: ctx.word("stays"), vol: 0.18 },
      { name: "tick", at: ctx.word("still"), vol: 0.16 },
    ];
  },
};
