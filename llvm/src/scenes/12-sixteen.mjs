// 12 · A longer list, six times faster. Run 95 of the 123, LoopVectorize, makes the list longer: 16
// steps to 57 (lab/before95.txt, after95.txt), tidied to 46 by the runs after it (lab step 8). Four
// of them add four totals each, so the field fills sixteen cells at a time: one total per row. Same
// watch, same speed as frame 11: 41.9 ns, 0.7 s of film. The sixteen totals are worked out from the
// numbers 1 to 992 (62 trips of 16); the last eight go one by one. How the 41.9 ns divide between
// the two was not measured: the film gives the last eight 5 ns.

import { keyedCss, run } from "./_mount.mjs";
import { AFTER95, BEFORE95, LAST, REMARK, bare } from "./_lab.mjs";
import { FIELD, watchCss, watchHtml } from "./_watch.mjs";
import { ST, stripCss, stripSvg, tx } from "./_strip.mjs";

// the rows of the list in its three states, matched by the value they make
const key = (s) => { const m = s.match(/^%([a-z][\w.]*) = /); return m ? m[1] : s.replace(/%\d+\b/g, "%#"); };
const lists = [BEFORE95, AFTER95, LAST].map((l) => l.steps.map(bare));
const rows = [];
lists.forEach((l, k) => {
  const used = new Set();
  l.forEach((s, i) => {
    let r = rows.find((q) => !used.has(q) && q.key === key(s) && q.at.length === k);
    if (!r) { r = { key: key(s), at: Array(k).fill(null), text: Array(k).fill("") }; rows.push(r); }
    used.add(r);
    r.at.push(i);
    r.text.push(s);
  });
  for (const r of rows) if (r.at.length === k) { r.at.push(null); r.text.push(""); }
});
[16, 57, 46].forEach((n, k) => { if (rows.filter((r) => r.at[k] !== null).length !== n) throw new Error("12: state " + k); });
const ADDS = LAST.blocks.find((b) => b.name === "vector.body").steps.map(bare).filter((s) => /= add <4 x i32>/.test(s));
if (ADDS.length !== 4) throw new Error("12: wide adds");

// sixteen totals after 62 trips, then the last eight
const TOT = Array.from({ length: 16 }, (_, r) => { let t = 0; for (let k = 0; k < 62; k++) t += 16 * k + r + 1; return t; });
const JOINED = TOT.reduce((a, b) => a + b, 0), REST = [993, 994, 995, 996, 997, 998, 999, 1000].reduce((a, b) => a + b, 0);
if (JOINED !== 492528 || REST !== 7972 || JOINED + REST !== 500500) throw new Error("12: the totals");

const L = { x: 640, y: 302, w: 520, p: 9.7, f: 9.3 };
const fy = (r) => FIELD.y + r * FIELD.py + FIELD.ch / 2;
const fmt = (n) => n.toLocaleString("en-US");

export default {
  id: "12",
  css: `${keyedCss("#s12")}${watchCss("#s12")}${stripCss("#s12")}
#s12 .sheet { position: absolute; left: 0; top: 0; width: ${L.w}px; height: 100px; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); }
#s12 .ls { position: absolute; left: ${L.x}px; top: ${L.y}px; width: ${L.w}px; transform-origin: 0 0; }
#s12 .rw { position: absolute; left: 14px; top: 10px; width: ${L.w - 24}px; height: ${L.p}px; overflow: hidden; font: 500 ${L.f}px/${L.p}px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s12 .rw span { position: absolute; left: 0; }
#s12 .rw.wide { color: var(--link); }
#s12 .big { position: absolute; left: 1204px; top: 300px; font: var(--display-w) 250px/230px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s12 .big span, #s12 .mini span { font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); margin-left: 16px; }
#s12 .rk { position: absolute; left: 1208px; top: 584px; font: 400 20px/30px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .rk b { display: block; font: 500 18px/30px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--muted); }
#s12 .mini { position: absolute; left: 1382px; top: 306px; font: var(--display-w) 100px/92px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s12 .mini span { display: block; margin: 4px 0 0 2px; font-size: 19px; }
#s12 .ad { position: absolute; left: 640px; font: 500 20.5px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s12 .an { position: absolute; left: 640px; top: 452px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s12 .gn { position: absolute; left: 596px; width: 24px; font: 600 18px/20px "JetBrains Mono", monospace; color: var(--link); text-align: right; }
#s12 .jn { fill: none; stroke: var(--link); stroke-width: 1.8; }
#s12 .jn path { stroke-dasharray: 100 110; }
#s12 .tr { position: absolute; left: 1562px; width: 84px; text-align: right; font: 500 18.5px/20px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .sm { position: absolute; left: 1690px; width: 118px; text-align: right; font: 600 22px/28px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .sm.end { color: var(--link); font-size: 25px; border-top: 2px solid var(--ink2); padding-top: 6px; }
#s12 .x6 { position: absolute; left: 1580px; top: 296px; font: var(--display-w) 150px/130px var(--display); color: var(--link); font-variant-numeric: lining-nums; white-space: nowrap; }
#s12 .x6 span { display: block; font: 500 19px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); margin-top: 8px; }
#s12 .ns { color: var(--ink); }
`,
  html(ctx) {
    const p = `pathLength="100"`, mid = fy(7.5);
    const list = rows.map((r, i) => `<div class="rw${/= add <4 x i32>/.test(r.text[1] || r.text[2]) && !/bin\.rdx/.test(r.text[1]) ? " wide" : ""}" data-a="${r.at.map((v) => (v === null ? "" : v)).join(",")}">${r.text.map((t, k) => (t && t !== r.text[k - 1] ? `<span data-k="${k}" data-e="${r.text[k + 1] === t ? (r.text[k + 2] === t ? 2 : k + 1) : k}">${ctx.esc(t)}</span>` : "")).join("")}</div>`).join("");
    return `${ctx.fig(9, run("-O2"))}
${watchHtml(ctx, "s12", { marks: [{ ns: 254.9, text: "255", side: "r" }], total: false, field: "EACH COLUMN OF 16 AT ONCE, THE LAST EIGHT ONE BY ONE" })}
<svg class="wv" viewBox="0 0 1920 1080">${stripSvg("s12", 95)}</svg>
<div id="s12-mw" style="position:absolute;left:${tx(95)}px;top:0"><div class="mk"></div><div class="lb">run 95  <b>LoopVectorize</b>  16 to 57</div></div>
<div class="ls" id="s12-ls" data-p="${L.p}" data-layout-ignore><div class="sheet" id="s12-sheet"></div>${list}</div>
<div class="big" id="s12-big"><b style="font-weight:inherit" id="s12-bv" data-layout-allow-overlap>16</b><span>STEPS</span></div>
<div class="rk" id="s12-rk"><b>CLANG'S OWN REMARK</b>${ctx.esc(REMARK[0])}<br>${ctx.esc(REMARK[1])}</div>
<div class="mini" id="s12-mini"><b style="font-weight:inherit" id="s12-mv" data-layout-allow-overlap>57</b><span>STEPS</span></div>
${ADDS.map((s, i) => `<div class="ad" id="s12-a${i}" style="top:${302 + i * 35}px">${ctx.esc(s)}</div><div class="gn" id="s12-g${i}" style="top:${fy(i * 4 + 1.5) - 10}px">${ctx.esc(s.split(" ")[0])}</div>`).join("")}
<div class="an" id="s12-an">four steps, four totals each</div>
<svg class="wv jn" viewBox="0 0 1920 1080">${[0, 1, 2, 3].map((i) => `<path ${p} id="s12-b${i}" d="M634 ${fy(i * 4) - 7}H627V${fy(i * 4 + 3) + 7}H634"/>`).join("")}${TOT.map((_, r) => `<path ${p} id="s12-j${r}" d="M1652 ${fy(r)}C1676 ${fy(r)} 1668 ${mid} 1694 ${mid}"/>`).join("")}</svg>
${TOT.map((t, r) => `<div class="tr" id="s12-t${r}" style="top:${fy(r) - 10}px">0</div>`).join("")}
<div class="sm" id="s12-m0" style="top:${mid - 14}px">${fmt(JOINED)}</div><div class="sm" id="s12-m1" style="top:${mid + 18}px">+ ${fmt(REST)}</div><div class="sm end" id="s12-m2" style="top:${mid + 54}px">500,500</div>
<div class="x6" id="s12-x6">6.1<span>TIMES FASTER</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the same watch: the hand goes back to nought, and frame 11's time stays on the dial
    tl.set(Array.from(el.querySelectorAll(".plate-watch path,.plate-watch rect,.plate-watch circle,.plate-watch line")), { strokeDashoffset: 0 }, S);
    tl.fromTo([$("#s12-mk0"), $("#s12-mt0")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.2);
    // another pass, later on
    const ticks = $$("#s12-st path");
    tl.fromTo($("#s12-st"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.1);
    tl.fromTo($(".here"), { strokeWidth: 5 }, { strokeWidth: 9, duration: 0.2, ease: "power2.out" }, w("later") + 0.1);
    tl.fromTo($("#s12-mw"), { x: -1180, opacity: 0 }, { x: 0, opacity: 1, duration: 0.75, ease: "power3.inOut" }, w("another"));
    // the list gets longer
    const ls = $("#s12-ls"), P = +ls.dataset.p, sheet = $("#s12-sheet"), list = $$(".rw").map((e) => ({ e, at: e.dataset.a.split(",").map((v) => (v === "" ? null : +v)) }));
    const g0 = w("it") + 0.05, g1 = w("longer") + 0.1, mini = w("Now") - 0.35, tidy = w("Forty-six") - 0.05, H = [16, 57, 46].map((n) => n * P + 20);
    tl.fromTo(ls, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.15);
    tl.fromTo(sheet, { height: H[0] }, { height: H[1], duration: g1 - g0, ease: "power1.inOut" }, g0);
    tl.fromTo(sheet, { height: H[1] }, { height: H[2], duration: 0.5, ease: "power2.inOut", immediateRender: false }, tidy);
    list.forEach(({ e, at }) => {
      const [a, b, c] = at;
      const when = b === null ? g0 : g0 + (b / 57) * (g1 - g0 - 0.25);
      tl.fromTo(e, { opacity: a === null ? 0 : 1 }, { opacity: a === null ? 0 : 1, duration: 0.01 }, S);
      if (a !== null && b !== null) tl.fromTo(e, { y: a * P }, { y: b * P, duration: g1 - g0, ease: "power1.inOut" }, g0);
      if (a === null) tl.fromTo(e, { y: (b === null ? c : b) * P }, { y: (b === null ? c : b) * P, duration: 0.01 }, S);
      if (a === null && b !== null) tl.fromTo(e, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, when);
      if (a !== null && b === null) tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, g0);
      if (b !== null && c !== null) tl.fromTo(e, { y: b * P }, { y: c * P, duration: 0.5, ease: "power2.inOut", immediateRender: false }, tidy);
      if (b !== null && c === null) tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, tidy);
      if (b === null && c !== null) tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, tidy + 0.35);
      const t = [S, g0 + 0.4, tidy + 0.2];
      Array.from(e.children).forEach((s) => {
        const from = +s.dataset.k, to = +s.dataset.e, first = from === (a !== null ? 0 : b !== null ? 1 : 2);
        if (!first) tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, t[from]);
        if (to < 2 && at[to + 1] !== null) tl.fromTo(s, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t[to + 1]);
      });
    });
    k.rise($("#s12-big"), S + 0.35, { y: 16, dur: 0.5 });
    k.rise($("#s12-rk"), w("does") + 0.05, { y: 12, dur: 0.5 });
    // the HUD counts in step with the number beside the list
    const count = (from, to, a, d) => { const n = Math.abs(to - from); for (let i = 1; i <= n; i++) k.counter(a + ((i - 0.5) / n) * d, "STEPS", from + Math.sign(to - from) * i, 0.01); };
    k.counter(S + 0.35, "STEPS", 16, 0.25);
    count(16, 57, g0, g1 - g0);
    count(57, 46, tidy, 0.45);
    // the list steps back to a corner; the field comes forward
    tl.fromTo(ls, { x: 0, scale: 1 }, { x: 540, scale: 0.345, duration: 0.7, ease: "power3.inOut", immediateRender: false }, mini);
    tl.fromTo([$("#s12-big"), $("#s12-rk")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, mini);
    k.fade($("#s12-mini"), mini + 0.5, 0.3);
    tl.fromTo($("#s12-grid"), { opacity: 0 }, { opacity: 0.42, duration: 0.5, ease: "none" }, mini + 0.35);
    k.fade($("#s12-ft"), mini + 0.6, 0.4);
    for (let i = 0; i < 4; i++) {
      const t = w("sixteen") - 0.1 + i * 0.12;
      tl.fromTo($("#s12-a" + i), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, t);
      k.draw([$("#s12-b" + i)], t + 0.12, 0.3, 0);
      tl.fromTo($("#s12-g" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t + 0.15);
    }
    k.rise($("#s12-an"), w("totals") - 0.05, { y: 10, dur: 0.4 });
    tl.fromTo($$(".tr"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.02 }, w("sixteen"));
    // the run, at the same speed as before: 41.9 ns
    const t0 = w("grow"), F = $("#s12-wv").dataset, TOTAL = 41.9, WIDE = 36.9, clock = { v: 0 }, tots = $$(".tr"), bv = $("#s12-bv"), mv = $("#s12-mv");
    const cells = (a, b) => { let d = ""; for (let i = a; i < b; i++) d += `M${(+F.x + Math.floor(i / 16) * F.px).toFixed(1)} ${(+F.y + (i % 16) * F.py).toFixed(1)}h${F.cw}v${F.ch}h${-F.cw}z`; return d; };
    const show = () => {
      const t = S + clock.v, ns = Math.max(0, Math.min(TOTAL, (t - t0) * 60)), back = 254.9 * Math.pow(1 - Math.max(0, Math.min(1, (t - S - 0.12) / 0.5)), 2);
      const hand = ns > 0 ? ns : back, a = (hand / 600) * 2 * Math.PI, r = 199;
      const trips = Math.min(62, Math.floor((ns / WIDE) * 62 + 1e-6)), rest = Math.max(0, Math.min(8, Math.floor(((ns - WIDE) / (TOTAL - WIDE)) * 8 + 1e-6)));
      $("#s12-hand").setAttribute("transform", `rotate(${((a * 180) / Math.PI).toFixed(2)} ${F.cx} ${F.cy})`);
      $("#s12-arc").setAttribute("d", hand > 0 ? `M${F.cx} ${F.cy - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${(+F.cx + r * Math.sin(a)).toFixed(1)} ${(+F.cy - r * Math.cos(a)).toFixed(1)}` : "");
      $("#s12-nsv").textContent = String(Math.round(hand));
      $("#s12-fill").setAttribute("d", cells(0, trips * 16 + rest));
      $("#s12-now").setAttribute("d", ns <= 0 || ns >= TOTAL ? "" : rest ? cells(991 + rest, 992 + rest) : trips ? cells((trips - 1) * 16, trips * 16) : "");
      tots.forEach((e, i) => (e.textContent = (8 * trips * (trips - 1) + trips * (i + 1)).toLocaleString("en-US")));
      bv.textContent = String(Math.round(16 + 41 * Math.max(0, Math.min(1, (t - g0) / (g1 - g0)))));
      mv.textContent = String(Math.round(57 - 11 * Math.max(0, Math.min(1, (t - tidy) / 0.45))));
    };
    show();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: show }, S);
    // joined at the end
    k.draw(Array.from({ length: 16 }, (_, r) => $("#s12-j" + r)), w("joined") - 0.1, 0.45, 0.25);
    k.rise($("#s12-m0"), w("joined") + 0.45, { y: 8, dur: 0.3 });
    k.rise($("#s12-m1"), w("end") - 0.15, { y: 8, dur: 0.3 });
    k.rise($("#s12-m2"), w("end") + 0.2, { y: 8, dur: 0.3 });
    // six times faster
    k.rise($("#s12-x6"), w("six") - 0.1, { y: 16, dur: 0.5 });
    tl.fromTo([$("#s12-mk0"), $("#s12-mt0")], { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.25, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("times") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("later"), vol: 0.18 },
      { name: "keys", at: ctx.word("makes") - 0.1, vol: 0.22 },
      { name: "whoosh", at: ctx.word("grow"), vol: 0.14 },
      { name: "lock", at: ctx.word("grow") + 0.7, vol: 0.2 },
      { name: "seal", at: ctx.word("end") + 0.2, vol: 0.16 },
      { name: "bell", at: ctx.word("six"), vol: 0.14 },
    ];
  },
};
