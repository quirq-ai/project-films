// 13 · Change anything except the answer. Three moves. The file asks for one total; the finished
// list keeps sixteen (worked out in frame 12). It's allowed, because the same thousand whole numbers
// give the same total in any order: three fields fill at one pace in three orders, with totals that
// differ on the way and end alike. Then the rule itself: the 33 versions of the list that clang made
// (lab step 6), one line for each step, every one built and run, every one answering 500500.

import { keyedCss, run } from "./_mount.mjs";
import { VERSIONS } from "./_lab.mjs";
import { codeCss, codeHtml } from "./_code.mjs";

const F = { x: 120, y: 236, w: 700 }; // the file; its line i is centred at F.y + 105.5 + 52 i
const ly = (i) => F.y + 105.5 + 52 * i, cx = (c) => F.x + 90 + c * 18;
const BOX = { x: 1020, w: 176, h: 62, px: 196, y: 283, py: 84 };
const TOT = Array.from({ length: 16 }, (_, r) => 30256 + 62 * (r + 1));
if (TOT.reduce((a, b) => a + b, 0) !== 492528) throw new Error("13: the totals");

const G = { x: [120, 708, 1296], y: 376, px: 8, py: 14, cw: 6.2, ch: 11 }; // three fields of 1,000
const ORDERS = [
  { name: "FIRST TO LAST", sum: "1 + 2 + 3 + ... + 1,000" },
  { name: "LAST TO FIRST", sum: "1,000 + 999 + 998 + ... + 1" },
  { name: "TOTAL BY TOTAL", sum: "(1 + 17 + 33 + ...) + (2 + 18 + ...) + ..." },
];
const V = { x: 120, pitch: 1680 / VERSIONS.length, w: 38, base: 768, step: 9 };
const vx = (i) => +(V.x + (i + 0.5) * V.pitch).toFixed(1);
const SROA = VERSIONS.findIndex((v) => v.pass === "SROA"), LV = VERSIONS.findIndex((v) => v.pass === "LoopVectorize");
if (VERSIONS[SROA].steps !== 12 || VERSIONS[LV].steps !== 57) throw new Error("13: the two passes");

export default {
  id: "13",
  css: `${keyedCss("#s13")}${codeCss("#s13")}
#s13 .file { left: ${F.x}px; top: ${F.y}px; width: ${F.w}px; }
#s13 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; }
#s13 .ov path, #s13 .ov rect { stroke-dasharray: 100 110; }
#s13 .tb { position: absolute; width: ${BOX.w}px; height: ${BOX.h}px; box-sizing: border-box; border: 2.4px solid var(--ink); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 600 27px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s13 .bn { position: absolute; top: 668px; font: var(--display-w) 170px/170px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s13 .bn span { font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); margin-left: 18px; }
#s13 .ol { position: absolute; top: 292px; font: 600 23px/30px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink); white-space: nowrap; }
#s13 .os { position: absolute; top: 328px; font: 400 19px/28px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: nowrap; }
#s13 .wv { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; }
#s13 .grid { stroke: var(--ink2); stroke-width: 1; opacity: .42; }
#s13 .fill { fill: var(--ink); stroke: none; opacity: .86; }
#s13 .ot { --k: 0; position: absolute; top: 636px; width: 504px; font: var(--display-w) 128px/120px var(--display); color: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; transform-origin: 0 100%; }
#s13 .vs { position: absolute; width: ${V.w}px; background: repeating-linear-gradient(to top, transparent 0 3.6px, var(--ink) 3.6px ${V.step}px); transform-origin: 50% 100%; }
#s13 .vn { position: absolute; width: 50px; margin-left: -25px; text-align: center; font: 600 20px/22px "JetBrains Mono", monospace; color: var(--ink); }
#s13 .va { --k: 0; position: absolute; top: ${V.base + 12}px; width: 24px; height: 74px; margin-left: -12px; font: 600 20px/24px "JetBrains Mono", monospace; letter-spacing: .3px; color: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink2)); writing-mode: vertical-rl; transform: rotate(180deg); text-align: right; white-space: nowrap; }
#s13 .pn { position: absolute; font: 700 21px/24px "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s13 .nt { position: absolute; top: 858px; font: 400 17.5px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s13 .ov .base { stroke-width: 5; }
#s13 .ov .base0 { stroke: var(--ink2); stroke-width: 2; }
`,
  html(ctx) {
    const p = `pathLength="100"`, by = (r) => BOX.y + r * BOX.py, jx = 944, sy = ly(1);
    const cells = Array.from({ length: 1000 }, (_, i) => [Math.floor(i / 16), i % 16]);
    const grid = (g) => cells.map(([c, r]) => `M${(G.x[g] + c * G.px).toFixed(1)} ${G.y + r * G.py}h${G.cw}v${G.ch}h${-G.cw}z`).join("");
    return `${ctx.fig(10, run("-O2, STOPPED AFTER EVERY CHANGE"))}
<div id="s13-a"><div class="file" id="s13-file">${codeHtml(ctx, "s13", { note: "YOUR CODE" })}</div>
<svg class="ov" viewBox="0 0 1920 1080"><rect ${p} id="s13-ring" x="${cx(6) - 7}" y="${sy - 21}" width="32" height="42" rx="7"/><path ${p} id="s13-fan0" d="M${cx(12) + 18} ${sy}H${jx - 30}"/>${[0, 1, 2, 3].map((r) => `<path ${p} class="fan" id="s13-fan${r + 1}" d="M${jx - 30} ${sy}C${jx + 20} ${sy} ${jx} ${by(r) + BOX.h / 2} ${BOX.x - 8} ${by(r) + BOX.h / 2}"/>`).join("")}</svg>
${TOT.map((t, i) => `<div class="tb" id="s13-b${i}" style="left:${BOX.x + (i % 4) * BOX.px}px;top:${by(Math.floor(i / 4))}px">${t.toLocaleString("en-US")}</div>`).join("")}
<div class="bn" id="s13-one" style="left:${F.x + 4}px">1<span>TOTAL IN YOUR CODE</span></div><div class="bn" id="s13-six" style="left:${BOX.x}px">16<span>TOTALS IN THE FINISHED LIST</span></div></div>
<div id="s13-o">${ORDERS.map((o, g) => `<div class="ol" style="left:${G.x[g]}px">${o.name}</div><div class="os" style="left:${G.x[g]}px">${o.sum}</div>`).join("")}
<svg class="wv" id="s13-wv" viewBox="0 0 1920 1080" data-x="${G.x.join(" ")}" data-y="${G.y}" data-px="${G.px}" data-py="${G.py}" data-cw="${G.cw}" data-ch="${G.ch}">${[0, 1, 2].map((g) => `<path class="grid" d="${grid(g)}"/><path class="fill" id="s13-fl${g}" d=""/>`).join("")}</svg></div>
${[0, 1, 2].map((g) => `<div class="ot" id="s13-ot${g}" style="left:${G.x[g]}px" data-layout-allow-overlap>0</div>`).join("")}
${VERSIONS.map((v, i) => `<div class="vs" id="s13-v${i}" style="left:${(vx(i) - V.w / 2).toFixed(1)}px;top:${V.base - 3 - v.steps * V.step}px;height:${v.steps * V.step}px"></div><div class="vn" id="s13-n${i}" style="left:${vx(i)}px;top:${V.base - v.steps * V.step - 28}px">${v.steps}</div><div class="va" id="s13-x${i}" style="left:${vx(i)}px">${v.answer}</div>`).join("")}
<div class="pn" id="s13-p0" style="left:${vx(SROA) - 14}px;top:${V.base - 12 * V.step - 58}px">SROA</div><div class="pn" id="s13-p1" style="right:${1920 - vx(LV) + 30}px;top:${V.base - 57 * V.step - 2}px">LoopVectorize</div>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} class="base0" id="s13-bs0" d="M${V.x - 4} ${V.base + 2}H${V.x + 1684}"/><path ${p} class="base" id="s13-bs" d="M${V.x - 4} ${V.base + 2}H${V.x + 1684}"/></svg>
<div class="nt" id="s13-w0" style="left:${V.x}px">33 LISTS, ONE LINE FOR EACH STEP. UNDER EACH, ITS ANSWER FOR 1 TO 1,000</div><div class="nt" id="s13-w1" style="right:${1920 - 1800}px">FOR CODE THAT KEEPS TO C'S RULES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const out = (els, at, dur = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // one total asked for, sixteen made
    k.rise($("#s13-file"), S, { y: 22, dur: 0.55 });
    tl.fromTo($$(".tb"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.015 }, S + 0.1); // frame 12 left them here
    k.draw([$("#s13-ring")], w("Nobody"), 0.4, 0);
    k.rise($("#s13-one"), w("Nobody") + 0.15, { y: 14, dur: 0.45 });
    k.draw([$("#s13-fan0")], w("asked") + 0.1, 0.4, 0);
    k.draw($$(".fan"), w("for") - 0.05, 0.4, 0.1);
    k.rise($("#s13-six"), S + 0.3, { y: 14, dur: 0.4 }); // with the boxes it counts, so it can be read
    out($("#s13-a"), w("But"));
    // three orders, one total
    const b0 = w("But") + 0.22, r0 = w("because") + 0.05, r1 = w("any");
    tl.fromTo($("#s13-o"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, b0);
    tl.fromTo($$(".ol"), { x: -14 }, { x: 0, duration: 0.45, ease: "power2.out", stagger: 0.12 }, b0);
    tl.fromTo($$(".os"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.14 }, w("allowed") - 0.1);
    const ots = $$(".ot"), fl = [0, 1, 2].map((g) => $("#s13-fl" + g));
    tl.fromTo(ots, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, b0 + 0.15);
    const D = $("#s13-wv").dataset, X = D.x.split(" ").map(Number), clock = { v: 0 };
    const cell = (g, i) => `M${(X[g] + Math.floor(i / 16) * D.px).toFixed(1)} ${+D.y + (i % 16) * D.py}h${D.cw}v${D.ch}h${-D.cw}z`;
    const show = () => {
      const n = Math.round(1000 * Math.max(0, Math.min(1, (S + clock.v - r0) / (r1 - r0)))), d = ["", "", ""], sum = [0, 0, 0];
      for (let i = 0; i < n; i++) {
        const c = i < 992 ? (i % 62) * 16 + Math.floor(i / 62) : i; // the third order: one whole row, then the next
        [i, 999 - i, c].forEach((j, g) => { d[g] += cell(g, j); sum[g] += j + 1; });
      }
      d.forEach((p, g) => fl[g].setAttribute("d", p));
      ots.forEach((e, g) => (e.textContent = sum[g].toLocaleString("en-US")));
    };
    show();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: show }, S);
    tl.fromTo(ots, { "--k": 0 }, { "--k": 1, duration: 0.25, ease: "none" }, r1 + 0.02);
    // the rule: every version of the list on one line
    const c0 = w("That's") - 0.05;
    out($("#s13-o"), c0);
    tl.fromTo(ots, { y: 0, scale: 1 }, { y: 120, scale: 0.3, duration: 0.5, ease: "power3.in", stagger: 0.04 }, c0);
    out(ots, c0 + 0.38, 0.2);
    k.draw([$("#s13-bs0")], c0 + 0.1, 0.7, 0);
    const vs = $$(".vs"), va = $$(".va"), a0 = w("the", 1) - 0.1, a1 = w("pass") - 0.05;
    tl.fromTo(vs, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.4, ease: "power3.out", stagger: (a1 - a0) / vs.length }, a0);
    tl.fromTo(va, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: (a1 - a0) / vs.length }, a0 + 0.2);
    k.fade($("#s13-w0"), w("one", 0) - 0.1, 0.4);
    [$("#s13-p0"), $("#s13-p1")].forEach((e, i) => k.rise(e, w("pass") + 0.1 + i * 0.15, { y: 8, dur: 0.35 }));
    tl.fromTo($$(".vn"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", stagger: 0.016 }, w("change") - 0.05);
    k.draw([$("#s13-bs")], w("except"), 0.6, 0, "power2.inOut");
    tl.fromTo(va, { "--k": 0 }, { "--k": 1, duration: 0.2, ease: "none", stagger: 0.012 }, w("the", 2));
    k.fade($("#s13-w1"), w("anything") - 0.1, 0.4);
    k.lockHud(w("answer") + 0.1);
    k.pulseMeter(w("answer") + 0.1, 1.1);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Nobody"), vol: 0.18 },
      { name: "page", at: ctx.word("But") + 0.1, vol: 0.18 },
      { name: "keys", at: ctx.word("because"), vol: 0.14 },
      { name: "keys", at: ctx.word("the", 1), vol: 0.2 },
      { name: "lock", at: ctx.word("answer") + 0.1, vol: 0.28 },
      { name: "seal", at: ctx.word("except"), vol: 0.16 },
    ];
  },
};
