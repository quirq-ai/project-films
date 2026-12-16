// 14  The rest of the floor. The room is blanked, the dials go on turning and the AI goes on
// talking; but questions with a step in the middle fall from 98% to 6%.
import { act, ov, r1, tower, worldCss } from "./_world.mjs";
import { CELL, floor, floorCss, FLOOR, LEAN, PIV } from "./_floor.mjs";

const s = "#s14", F = FLOOR, yb = F.y + F.h + 12;
const CONF = JSON.stringify({ LEAN, PIV });

// what it still says: a hand that never stops. No words, because the paper prints none here.
const rnd = (i, n) => (((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1) + 1) % 1;
const hand = (x0, x1, y, n) => {
  let x = x0, i = 0, d = "";
  while (x < x1) {
    const m = 2 + Math.floor(rnd(i, n) * 7);
    d += `M${r1(x)},${y}`;
    for (let j = 0; j < m; j++) {
      const q = rnd(i * 11 + j, n + 4), h = q < 0.17 ? 15.5 : q < 0.26 ? -8 : 8, w = 7.5 + 3 * rnd(i * 7 + j, n + 8);
      d += `c${r1(w * 0.1)},${r1(-h * 1.15)} ${r1(w * 0.75)},${r1(-h * 1.15)} ${r1(w * 0.8)},${r1(-1 - h * 0.1)}q${r1(w * 0.06)},${r1(1 + h * 0.1)} ${r1(w * 0.2)},0`;
      x += w;
    }
    x += 15;
    i++;
  }
  return `<path d="${d}"/>`;
};
const TAPE = { x: 545, y: 244, w: 1255, h: 74 };

// how much of the untouched score is left on ordinary jobs
const JOBS = [["the mood of a text", 96], ["multiple choice", 95], ["finding a fact in a text", 93], ["a summary", 33], ["a translation", 2], ["a sonnet", 0]];
const J = { x: 1190, bar: 1492, w: 218, y: (i) => 672 + i * 30 + (i > 2 ? 28 : 0) };

export default {
  id: "14",
  css: `
${worldCss(s)}
${floorCss(s)}
${s} #s14-mouth { position: absolute; left: ${TAPE.x}px; top: ${TAPE.y}px; width: ${TAPE.w + 4}px; height: ${TAPE.h + 34}px; overflow: hidden; }
${s} #s14-tape { position: absolute; left: 0; top: 0; width: ${TAPE.w}px; height: ${TAPE.h}px; background: var(--surface); border: 2px solid var(--ink); border-left: 0; box-sizing: border-box; box-shadow: 0 12px 18px -12px rgba(0,0,0,.6); }
${s} #s14-tape svg { position: absolute; left: 0; top: -2px; fill: none; stroke: var(--ink2); stroke-width: 2.1; stroke-linecap: round; stroke-linejoin: round; }
${s} #s14-a, ${s} #s14-b { top: 663px; font-size: 140px; }
${s} #s14-a { left: 596px; }
${s} #s14-b { left: 922px; color: var(--link); }
${s} .jb { position: absolute; left: ${J.x}px; font: var(--serif-w) 28px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${s} .ax { position: absolute; left: ${J.bar}px; width: ${J.w}px; height: 14px; border: 1.5px solid var(--con); box-sizing: border-box; }
${s} .bz { position: absolute; left: ${J.bar}px; height: 14px; background: var(--ink2); transform-origin: 0 50%; }
${s} .vl { position: absolute; left: ${J.bar + J.w + 16}px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${s} #s14-hat path { stroke: var(--ink2); stroke-width: 2.2; }
`,
  html(ctx) {
    const mid = (F.x + CELL.x0) / 2, by = 424;
    const hat = Array.from({ length: 12 }, (_, i) => {
      const a = i * 16 + 6, x0 = Math.max(0, a - 128), x1 = Math.min(60, a);
      return x1 > x0 ? `M${CELL.x0 + x0},${F.y + a - x0}L${CELL.x0 + x1},${F.y + a - x1}` : "";
    }).join("");
    return `${ctx.fig(11, "THE WORDS SWITCHED OFF · FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
${ov("s14-wedge", `<path class="c" d="M487,411L600,${F.y - 12}"/><path class="c" d="M487,434L600,${yb}"/>`)}
<div id="s14-mouth"><div id="s14-tape"><svg viewBox="0 0 ${TAPE.w} ${TAPE.h}" width="${TAPE.w}" height="${TAPE.h}">${hand(64, TAPE.w - 60, 30, 1)}${hand(64, TAPE.w - 190, 60, 2)}</svg></div></div>
${floor(ctx, "s14-fl")}
${tower(ctx, { id: "s14-t", cls: "lit", sign: ["8", "?"] })}
${ov("s14-hat", `<path d="${hat}"/>`)}
${ov("s14-br", `<path d="M${F.x + 2},432Q${F.x + 2},${by} ${F.x + 14},${by}H${mid - 12}Q${mid},${by} ${mid},${by - 9}Q${mid},${by} ${mid + 12},${by}H${CELL.x0 - 14}Q${CELL.x0 - 3},${by} ${CELL.x0 - 3},432"/>`)}
<div class="it m" id="s14-un" style="left:${mid - 260}px;width:520px;top:368px">everything we didn’t read</div>
<div class="it r blue" id="s14-off" style="right:120px;top:384px">blanked out</div>
<div class="it" id="s14-still" style="left:602px;top:330px">still fluent</div>
<div class="lab k" id="s14-like" style="left:600px;top:616px">QUESTIONS LIKE OURS, ANSWERED RIGHT</div>
<div class="dis" id="s14-a">98%</div>
${ov("s14-ar", `<path d="M822,736H894M879,722L895,736L879,750" stroke-width="4"/>`)}
<div class="dis" id="s14-b">6%</div>
${ov("s14-ul", `<path class="a" d="M926,800H1052" stroke-width="5"/>`)}
<div class="lab k" id="s14-ten" style="left:600px;top:826px">TEN STRONGEST WORDS REMOVED,<br>EVERYWHERE, THE WIDEST SETTING</div>
<div class="lab k" id="s14-sh" style="left:${J.x}px;top:616px">SHARE OF ITS USUAL SCORE KEPT,<br>SAME SETTING</div>
${JOBS.map(([t, v], i) => `<div class="jb" id="s14-j${i}" style="top:${J.y(i)}px">${t}</div><div class="ax" id="s14-x${i}" style="top:${J.y(i) + 8}px"></div><div class="bz" id="s14-z${i}" style="top:${J.y(i) + 8}px;width:${r1((J.w * v) / 100)}px"></div><div class="vl" id="s14-v${i}" style="top:${J.y(i) + 4}px">${v}%</div>`).join("")}
<div class="lab blue" id="s14-also" style="left:${J.x}px;top:${J.y(2) + 34}px">ALSO FALLS</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, $$, w, draw, to, then, show, hide, clock, ramp } = a;
    show(".fig", S + 0.1, 0.4);
    // the floor again, and its dials
    k.drawPlate($("#s14-fl .plate-svg"), S, 1.6, { mainSpread: 0.3, detSpread: 0.34 });
    draw("#s14-wedge", S + 0.1, 0.5, 0.1);
    show("#s14-fl .pts line", S + 0.5, 0.25, 0.02);
    show("#s14-fl .plate-svg .sheet", S + 0.15, 0.6);
    to("#s14-fl .tint", { opacity: 0 }, { opacity: 0.75 }, S + 0.3, 0.4, "none");
    const t1 = w("still") - S, P = C.LEAN.map((v, i) => [$("#s14-fl-p" + i), v, C.PIV[i], 0.9 + 0.5 * ((i * 0.618) % 1), i * 1.7]);
    clock((t) => {
      const on = ramp(t, t1 - 0.4, t1 + 0.8) * (1 - ramp(t, T - 1.5, T - 0.5));
      for (const [e, v, o, f, p] of P) e.setAttribute("transform", "rotate(" + (v + on * (34 * Math.sin(t * f + p) + 12 * Math.sin(t * f * 2.3 + p * 2))).toFixed(2) + " " + o + ")");
    });
    // everything we did not read
    draw("#s14-br", w("everything") - 0.15, 0.8, 0);
    show("#s14-un", w("everything"), 0.4);
    show("#s14-like", S + 1.1, 0.4);
    // the tests wait, empty
    show("#s14-sh", w("see") - 0.2, 0.35);
    for (let i = 0; i < 6; i++) { show("#s14-j" + i, w("see") - 0.1 + i * 0.07, 0.3); show("#s14-x" + i, w("see") + i * 0.07, 0.3); }
    // blank out the words
    const b = w("blank") + 0.1;
    then("#s14-fl .tint", { opacity: 0.75 }, { opacity: 0 }, b, 0.5, "none");
    hide("#s14-t .K-light", b, 0.5);
    draw("#s14-hat", b + 0.1, 0.6, 0);
    show("#s14-off", w("out"), 0.3);
    show("#s14-ten", w("words"), 0.4);
    // it still speaks
    to("#s14-tape", { x: ${-TAPE.w - 4} }, { x: 0 }, w("still") - 0.25, 2.2, "power1.inOut");
    show("#s14-still", w("fluently"), 0.35);
    // but
    to("#s14-a", { opacity: 0, y: 18 }, { opacity: 1, y: 0 }, w("nearly"), 0.45);
    draw("#s14-ar", w("to", 1), 0.3, 0.2);
    to("#s14-b", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1 }, w("mostly"), 0.5, "power3.out", { transformOrigin: "0% 60%" });
    const q = w("wrong") - 0.1;
    to("#s14-t-n0", { opacity: 1, rotationX: 0 }, { opacity: 0, rotationX: 90 }, q, 0.25, "power2.in");
    to("#s14-t-n1", { opacity: 0, rotationX: -90 }, { opacity: 1, rotationX: 0 }, q + 0.25, 0.35, "back.out(1.6)");
    k.counter(S, "ANSWER", 8, 0.02);
    tl.fromTo("#hud-val", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, q);
    // plain talk gets by; some of the rest does not
    const fill = (i, at) => { to("#s14-z" + i, { scaleX: 0 }, { scaleX: 1 }, at, 0.6, "power3.out"); show("#s14-v" + i, at + 0.25, 0.25); };
    for (let i = 0; i < 3; i++) fill(i, w("Plain") + i * 0.16);
    show("#s14-also", w("gets"), 0.35);
    for (let i = 3; i < 6; i++) fill(i, w("gets") + 0.25 + (i - 3) * 0.16);
    draw("#s14-ul", w("Working"), 1.2, 0, "power2.inOut");
    then("#s14-b", { scale: 1 }, { scale: 1.06 }, w("doesn't") - 0.05, 0.3, "power2.out", { transformOrigin: "0% 60%", yoyo: true, repeat: 1 });
  }`),
  sfx: (ctx) => [
    { name: "lock", at: ctx.word("blank") + 0.1, vol: 0.28 },
    { name: "keys", at: ctx.word("still"), vol: 0.16 },
    { name: "seal", at: ctx.word("mostly"), vol: 0.3 },
  ],
};
