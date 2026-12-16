// 10 · A hundred passes, twelve steps left. Above, the 123 pass runs in their real order
// (lab/order.txt): tall where the run changed sum, short where it found nothing. Below, the list
// goes down as it really did, in two moves: run 7, SimplifyCFG, takes two idle jumps (33 to 31),
// then run 8, SROA, sees that a, n, s and i need no memory and leaves twelve. The 31-step list is
// lab/after7.txt; the twelve are step 7 of lab/out.txt.

import { box, keyedCss, run } from "./_mount.mjs";
import { FIRST, RUNS, SECOND, TWELVE, bare } from "./_lab.mjs";
import { LANES, LEFT, M, end, valuesCss, valuesHtml } from "./_memory.mjs";
import { DRAWERS, FIFTH } from "../../assets/plates/src/memory-geo.mjs";

const A = FIRST.steps.map(bare), B = SECOND.steps.map(bare), C = TWELVE.steps.map(bare);
const norm = (s) => s.replace(/%\d+\b/g, "%#");
// where each of the 33 stands among the 31, and each of the 31 among the 12 (checked below)
const AB = A.map((_, i) => (i === 16 || i === 25 ? -1 : i < 16 ? i : i < 25 ? i + 2 : i < 30 ? i + 1 : i - 14));
const BC = Object.fromEntries([[10, 0], [13, 3], [14, 4], [18, 5], [21, 6], [22, 7], [23, 8], [25, 9], [28, 10], [30, 11]]);
A.forEach((s, i) => { if (AB[i] < 0 ? !s.startsWith("br label") : norm(s) !== norm(B[AB[i]])) throw new Error("10: row " + i + " " + s); });
const op = (s) => s.replace(/^%[\w.]+ = /, "").split(" ")[0];
for (const [b, c] of Object.entries(BC)) if (op(B[b]) !== op(C[c])) throw new Error("10: step " + b);
const NEW = C.map((s, i) => ({ s, i })).filter((r) => !Object.values(BC).includes(r.i));
if (NEW.length !== 2 || B.length - Object.keys(BC).length !== 21) throw new Error("10: the count");

const S = { x: 120, w: 740, y: 304, pitch: 33.2, font: 18.6, gut: 50 };
const ya = (i) => S.y - 4 + (i + 0.5) * 17.3, yc = (i) => S.y + (i + 0.5) * 47;
const ST = { x0: 120, w: 1680 / RUNS.length, y: 250 };
const tx = (n) => +(ST.x0 + (n - 0.5) * ST.w).toFixed(2);
const LX = 884, sx = (x) => +(M.x + x * M.s).toFixed(1), sy = (y) => +(M.y + y * M.s).toFixed(1);
// the rows of the nine trips, in the list of 33
const rowOf = [];
LANES.forEach((l) => rowOf.push(A.findIndex((t, q) => t === l.line && !rowOf.includes(q))));

export default {
  id: "10",
  css: `${keyedCss("#s10")}${valuesCss("#s10")}
#s10 .pw { position: absolute; ${box(M)}; }
#s10 .plate-memory .K-fifth { color: var(--link); }
#s10 .plate-memory .K-fifth text { fill: var(--link); }
#s10 .sheet { position: absolute; left: ${S.x}px; top: ${S.y - 12}px; width: ${S.w}px; height: ${(17 * S.pitch + 24).toFixed(1)}px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); }
#s10 .rw { position: absolute; left: ${S.x}px; top: 0; width: ${S.w}px; height: 34px; margin-top: -17px; font: 400 ${S.font}px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); transform-origin: 0 50%; }
#s10 .rw i { position: absolute; left: 0; width: ${S.gut - 15}px; text-align: right; font-style: normal; font-size: 15px; color: var(--muted); }
#s10 .rw span { position: absolute; left: ${S.gut}px; }
#s10 .rw u { position: absolute; left: ${S.gut - 4}px; top: 16px; height: 2.6px; background: var(--link); transform: scaleX(0); transform-origin: 0 50%; }
#s10 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
#s10 .ov .five { stroke: var(--link); stroke-width: 4; }
#s10 .st { stroke: var(--ink); stroke-width: 5; stroke-linecap: butt; }
#s10 .br { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 100 110; }
#s10 .mk { position: absolute; left: -9px; top: ${ST.y + 5}px; border: 9px solid transparent; border-top: 0; border-bottom: 14px solid var(--link); }
#s10 .lb { position: absolute; left: 16px; top: ${ST.y + 3}px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s10 .lb b { font-weight: 700; color: var(--link); }
#s10 .no { position: absolute; right: 120px; top: ${ST.y + 3}px; font: 500 20px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s10 .veil { position: absolute; left: ${sx(DRAWERS[0].x) - 2}px; width: ${(DRAWERS[0].w * M.s + 4).toFixed(1)}px; height: ${(DRAWERS[0].h * M.s + 4).toFixed(1)}px; background: var(--bg); opacity: 0; }
#s10 .gl { position: absolute; left: 912px; top: ${yc(1.5) - 40}px; font: italic var(--serif-w) 36px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s10 .tw { position: absolute; left: 908px; top: 474px; font: var(--display-w) 180px/170px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s10 .tw span { font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); margin-left: 16px; }
`,
  html(ctx) {
    const row = (i) => {
      const b = AB[i], c = b >= 0 ? BC[b] : undefined, gone = c === undefined;
      const three = [A[i], b >= 0 ? B[b] : "", gone ? "" : C[c]];
      return `<div class="rw${b < 0 ? " s7" : gone ? " s8" : " keep"}" id="s10-r${i}" data-ya="${ya(i).toFixed(1)}" data-yb="${b >= 0 ? ya(b).toFixed(1) : ya(i).toFixed(1)}" data-yc="${gone ? "" : yc(c)}" data-b="${b}"><i class="ta">${i + 1}</i>${b >= 0 ? `<i class="tb">${b + 1}</i>` : ""}${gone ? "" : `<i class="tc">${c + 1}</i>`}<span class="ta">${ctx.esc(three[0])}</span>${b >= 0 ? `<span class="tb">${ctx.esc(three[1])}</span>` : ""}${gone ? "" : `<span class="tc">${ctx.esc(three[2])}</span>`}<u style="width:${((b >= 0 ? three[1] : three[0]).length * 11.16 + 8).toFixed(0)}px"></u></div>`;
    };
    const ticks = RUNS.map((r) => `<path id="s10-k${r.n}" class="${r.steps === null ? "none" : "did"}" d="M${tx(r.n)} ${ST.y}v${r.steps === null ? -13 : -36}"/>`).join("");
    const lanes = LANES.map((l) => `<g id="s10-g${l.k}"${l.number ? ' class="five"' : ""} data-x="${LX}" data-left="${LEFT}" data-e="${end(l).toFixed(1)}" data-store="${l.store ? 1 : 0}" data-bx="${l.number ? sx(FIFTH.x + FIFTH.w / 2) : ""}" data-by="${sy(FIFTH.y) - 3}" data-row="${rowOf[l.k]}"><path/><path/></g>`).join("");
    return `${ctx.fig(7, run("-O2 -mllvm -print-changed"))}
<div class="pw" id="s10-pw">${ctx.plate("memory").replace('class="K K-fifth"', 'data-layout-ignore class="K K-fifth"')}</div>
${valuesHtml("s10").replace(/<div class="vl" id="s10-v(s0|i0)"[^>]*>[^<]*<\/div>/g, "")}
${DRAWERS.map((d) => `<div class="veil" id="s10-u${d.id}" style="top:${sy(d.y) - 2}px" data-layout-ignore></div>`).join("")}
<div class="sheet" id="s10-sheet"></div>
<div id="s10-rows" data-names="${RUNS.map((r) => r.pass).join(" ")}" data-x0="${ST.x0}" data-w="${ST.w}" data-layout-ignore>${A.map((_, i) => row(i)).join("")}</div>
${NEW.map((r) => `<div class="rw nw" id="s10-n${r.i}" style="top:${yc(r.i)}px"><i>${r.i + 1}</i><span>${ctx.esc(r.s)}</span></div>`).join("")}
<svg class="ov" viewBox="0 0 1920 1080"><g class="st" id="s10-st">${ticks}</g>${lanes}<path class="br" pathLength="100" id="s10-br" d="M876 ${yc(1) - 16}Q890 ${yc(1) - 16} 890 ${yc(1) - 2}V${yc(1.5) - 9}L900 ${yc(1.5)}L890 ${yc(1.5) + 9}V${yc(2) + 2}Q890 ${yc(2) + 16} 876 ${yc(2) + 16}"/></svg>
<div class="mw" id="s10-mw" style="position:absolute;left:0;top:0;width:0;height:0" data-layout-ignore><div class="mk"></div><div class="lb" id="s10-lb"></div></div>
<div class="no" id="s10-no">123 RUNS, 91 FOUND NOTHING TO CHANGE</div>
<div class="gl" id="s10-gl">s and i stay<br>in the chip</div>
<div class="tw" id="s10-tw">12<span>STEPS LEFT</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-memory"), rowsBox = $("#s10-rows"), NAMES = rowsBox.dataset.names.split(" ");
    const X0 = +rowsBox.dataset.x0, W = +rowsBox.dataset.w, tx = (n) => X0 + (n - 0.5) * W;
    const all = $$("#s10-rows .rw"), lanes = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => $("#s10-g" + i));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // where frame 09 left it: the cabinet, the whole list again, the nine lanes
    tl.set(Array.from(svg.querySelectorAll("path,rect,circle,line")), { strokeDashoffset: 0 }, S);
    tl.fromTo(all, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.01 }, S + 0.05);
    all.forEach((r) => tl.set(r, { y: +r.dataset.ya, scale: 0.8 }, S));
    tl.fromTo($$(".tb,.tc"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($$(".nw"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const shape = (g, y) => {
      const d = g.dataset, x = +d.x, L = +d.left, e = +d.e, m = (x + L) / 2, at = (a, b, s) => `M${a + 12 * s} ${b - 7}L${a} ${b}L${a + 12 * s} ${b + 7}`;
      g.children[0].setAttribute("d", `M${x} ${y}C${m} ${y} ${m} ${e} ${L} ${e}` + (d.bx ? `H${+d.bx - 10}Q${d.bx} ${e} ${d.bx} ${e + 10}V${d.by}` : ""));
      g.children[1].setAttribute("d", d.store === "1" ? at(L, e, -1) : at(x, y, 1));
    };
    const rowOf = lanes.map((g) => $("#s10-r" + g.dataset.row));
    tl.fromTo(lanes, { opacity: 0 }, { opacity: (i) => (i === 4 ? 1 : 0.42), duration: 0.35, ease: "none" }, S + 0.05);
    // more than a hundred passes, one after another
    const ticks = $$("#s10-st path"), mark = $("#s10-mw"), lb = $("#s10-lb"), k7 = $("#s10-k7"), k8 = $("#s10-k8");
    tl.fromTo(ticks, { opacity: 0 }, { opacity: 0.3, duration: 0.2, ease: "none", stagger: 0.006 }, w("more") - 0.2);
    const t1 = w("hundred") - 0.05, t2 = w("fix") + 0.25, e2 = w("nothing") + 0.3, t7 = w("nothing") + 0.5, t8 = w("One", 1) - 0.05;
    tl.fromTo(ticks, { opacity: 0.3 }, { opacity: 1, duration: 0.08, ease: "none", stagger: (t2 - t1) / 123, immediateRender: false }, t1);
    const tc = w("memory") + 0.05;
    // the pointer, its label and the lanes are worked out from the time itself
    const ramp = (t, a, d) => Math.max(0, Math.min(1, (t - a) / d)), soft = (u, p) => (u < 0.5 ? Math.pow(2 * u, p) / 2 : 1 - Math.pow(2 - 2 * u, p) / 2);
    const clock = { v: 0 };
    const now = () => {
      const t = S + clock.v;
      const n = t < e2 ? 1 + 122 * ramp(t, t1, t2 - t1) : 7 + ramp(t, t8, 0.12), i = Math.round(n), shown = Math.max(1, Math.floor(i / 4) * 4);
      mark.style.transform = `translateX(${tx(n).toFixed(1)}px)`;
      lb.innerHTML = t < e2 ? `run ${shown}  ${NAMES[shown - 1]}` : i === 7 ? "run 7  <b>SimplifyCFG</b>  33 to 31" : "run 8  <b>SROA</b>  31 to 12";
      // the accent goes with the pointer: run 7 while it is named, then run 8
      k7.style.stroke = t >= e2 + 0.04 && t < t8 ? "var(--link)" : "";
      k8.style.stroke = t >= t8 ? "var(--link)" : "";
      lb.style.left = i > 100 ? "auto" : "16px";
      lb.style.right = i > 100 ? "16px" : "auto";
      const b = soft(ramp(t, t7 + 0.04, 0.3), 2), c = soft(ramp(t, tc, 0.7), 3);
      lanes.forEach((g, q) => {
        const r = rowOf[q].dataset, yb = +r.ya + (+r.yb - +r.ya) * b;
        shape(g, q === 4 ? yb + (+r.yc - yb) * c : yb);
      });
    };
    now();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: now }, S);
    tl.fromTo(mark, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t1 - 0.1);
    // most find nothing
    tl.fromTo(ticks.filter((t) => t.classList.contains("none")), { opacity: 1 }, { opacity: 0.28, duration: 0.4, ease: "none", stagger: 0.003, immediateRender: false }, w("Most") - 0.05);
    k.fade($("#s10-no"), w("find") - 0.05, 0.4);
    tl.fromTo(mark, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("Most") - 0.1);
    // run 7: two idle jumps go
    tl.fromTo(mark, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, e2 + 0.04);
    const cut = (rows, at, gap) => rows.forEach((r, i) => tl.fromTo(r.querySelector("u"), { scaleX: 0 }, { scaleX: 1, duration: 0.16, ease: "power2.out" }, at + i * gap));
    const s7 = $$(".s7"), s8 = $$(".s8").sort((a, b) => a.dataset.b - b.dataset.b), keep = $$(".keep");
    cut(s7, e2 + 0.06, 0.08);
    tl.fromTo(s7, { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none", immediateRender: false }, t7);
    k.counter(t7, "STEPS", 31, 0.15);
    [...s8, ...keep].forEach((r) => {
      tl.fromTo(r, { y: +r.dataset.ya }, { y: +r.dataset.yb, duration: 0.3, ease: "power2.inOut", immediateRender: false }, t7 + 0.04);
      tl.fromTo(Array.from(r.querySelectorAll(".ta")), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, t7 + 0.1);
      tl.fromTo(Array.from(r.querySelectorAll(".tb")), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, t7 + 0.1);
    });
    // run 8: a, n, s and i need no memory
    tl.fromTo(k8, { strokeWidth: 5 }, { strokeWidth: 9, duration: 0.2, ease: "power2.out" }, t8);
    const from = w("sees"), gap = (w("come") - from) / 21;
    cut(s8, from, gap);
    const home = ["i", "n", "a", "i", "", "s", "s", "i", "i"], left = { i: 4, n: 1, a: 1, s: 2 };
    lanes.forEach((g, i) => {
      if (i === 4) return;
      const at = from + s8.indexOf(rowOf[i]) * gap + 0.1;
      tl.fromTo(g, { opacity: 0.42 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, at);
      if (--left[home[i]] === 0) tl.fromTo($("#s10-u" + home[i]), { opacity: 0 }, { opacity: 0.74, duration: 0.35, ease: "none" }, at + 0.1);
    });
    const five = svg.querySelector(".K-fifth text");
    tl.fromTo(five, { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.25, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 }, w("numbers") - 0.05);
    // what is left opens up, and two steps are new
    tl.fromTo(s8, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", stagger: 0.006, immediateRender: false }, tc - 0.15);
    keep.forEach((r) => {
      tl.fromTo(r, { y: +r.dataset.yb, scale: 0.8 }, { y: +r.dataset.yc, scale: 1, duration: 0.7, ease: "power3.inOut", immediateRender: false }, tc);
      tl.fromTo(Array.from(r.querySelectorAll(".tb")), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, tc + 0.35);
      tl.fromTo(Array.from(r.querySelectorAll(".tc")), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", immediateRender: false }, tc + 0.35);
    });
    tl.fromTo($$(".nw"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: 0.1, immediateRender: false }, tc + 0.55);
    k.draw([$("#s10-br")], w("and") + 0.1, 0.35, 0);
    k.rise($("#s10-gl"), w("and") + 0.15, { y: 10, dur: 0.4 });
    k.rise($("#s10-tw"), w("twelve") - 0.15, { y: 18, dur: 0.5 });
    k.counter(w("twelve"), "STEPS", 12, 0.25);
  },
  sfx(ctx) {
    const a = ctx.word("hundred");
    return [
      { name: "keys", at: a, vol: 0.2 },
      { name: "keys", at: a + 1.8, vol: 0.16 },
      { name: "tick", at: ctx.word("nothing") + 0.45, vol: 0.2 },
      { name: "pencil", at: ctx.word("sees"), vol: 0.2 },
      { name: "page", at: ctx.word("memory"), vol: 0.16 },
      { name: "seal", at: ctx.word("twelve"), vol: 0.2 },
    ];
  },
};
