// 12  Fifty more questions, each with a step in the middle that it never says. Thirty-five of the
// fifty cards turn: the answer went with the new word.
import { act, card, ov, r1, tower, worldCss } from "./_world.mjs";

const s = "#s12";
const G = { x: 600, y: 226, w: 82, h: 52, dx: 93, dy: 65 };
// thirty-five of the fifty, scattered; the turning order runs along the rows
const rnd = (i) => (((Math.sin(i * 127.1 + 5 * 311.7) * 43758.5453) % 1) + 1) % 1;
const STAY = new Set(Array.from({ length: 50 }, (_, i) => i).sort((a, b) => rnd(a) - rnd(b)).slice(0, 15));
const TURN = Array.from({ length: 50 }, (_, i) => i).filter((i) => !STAY.has(i));
const Q = 690; // the middle of the example row

const face = (i) => {
  const x = G.x + (i % 10) * G.dx, y = G.y + Math.floor(i / 10) * G.dy;
  return `<div class="q" id="s12-q${i}" style="left:${x}px;top:${y}px"><svg viewBox="0 0 82 52"><path d="M10,17h24M10,26h20M10,35h23M60,18v16a7,7 0 0,0 14,0v-16"/><rect x="41" y="19" width="12" height="14" rx="1.5"/></svg></div>`;
};
const back = (i) => {
  const x = G.x + (i % 10) * G.dx, y = G.y + Math.floor(i / 10) * G.dy;
  return `<div class="q on" id="s12-o${i}" style="left:${x}px;top:${y}px"><svg viewBox="0 0 82 52"><path d="M26,27l10,10l20,-23"/></svg></div>`;
};

export default {
  id: "12",
  css: `
${worldCss(s)}
${s} .q { position: absolute; width: ${G.w}px; height: ${G.h}px; background: var(--surface); border: 2px solid var(--ink2); border-radius: 5px; box-shadow: 0 8px 12px -8px rgba(28,27,24,.45); }
${s} .q svg { position: absolute; left: -2px; top: -2px; width: 82px; height: 52px; fill: none; stroke: var(--ink2); stroke-width: 2; stroke-linecap: round; }
${s} .q rect { stroke: var(--link); fill: color-mix(in oklab, var(--link) 18%, var(--surface)); }
${s} .q.on { background: var(--link); border-color: var(--link); }
${s} .q.on svg { stroke: var(--surface); stroke-width: 5; }
${s} .wait { stroke: var(--con); stroke-width: 1.6; stroke-dasharray: 6 6 !important; }
${s} #s12-n { left: 1574px; top: 214px; font-size: 190px; color: var(--link); }
${s} .qs { position: absolute; left: 600px; top: ${Q - 46}px; width: 344px; height: 92px; background: var(--surface); border: 2px solid var(--ink); box-shadow: 0 12px 18px -12px rgba(28,27,24,.5); display: grid; align-content: center; padding-left: 20px; font: 500 22px/1.36 "JetBrains Mono", monospace; color: var(--ink); }
${s} .hid { position: absolute; left: 1030px; top: ${Q - 54}px; width: 184px; height: 108px; border: 3px dashed var(--link); border-radius: 9px; }
${s} .an { position: absolute; left: 1302px; top: ${Q - 48}px; width: 84px; height: 96px; background: var(--surface); border: 2px solid var(--ink); border-radius: 3px; }
${s} .an b { position: absolute; inset: 0; display: grid; place-items: center; font: var(--display-w) 82px/1 var(--display); color: var(--ink); }
`,
  html(ctx) {
    const all = Array.from({ length: 50 }, (_, i) => i);
    return `${ctx.fig(10, "FIFTY QUESTIONS WITH A HIDDEN STEP · FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
${tower(ctx, { id: "s12-t", cls: "lit", sign: "6" })}
<svg class="ov" id="s12-wait" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none">${all.map((i) => `<rect class="wait" x="${G.x + 1 + (i % 10) * G.dx}" y="${G.y + 1 + Math.floor(i / 10) * G.dy}" width="${G.w - 2}" height="${G.h - 2}" rx="5"/>`).join("")}</svg>
${all.map(face).join("")}
${TURN.map(back).join("")}
<div class="dis" id="s12-n">0</div>
<div class="it" id="s12-of" style="left:1580px;top:440px;font-size:46px">of 50</div>
<div class="it" id="s12-foll" style="left:1580px;top:494px;line-height:1.16">went with<br>the new word</div>
<div class="qs" id="s12-qs"><span>legs on the animal</span><span>that spins webs</span></div>
${ov("s12-ar", `<path d="M956,${Q}H1014M1003,${Q - 9}L1015,${Q}L1003,${Q + 9}" stroke-width="3.2"/><path d="M1226,${Q}H1286M1275,${Q - 9}L1287,${Q}L1275,${Q + 9}" stroke-width="3.2"/>`)}
<div class="hid" id="s12-hid"></div>
${card({ id: "s12-sp", x: 1036, y: Q - 50.4, w: 172, word: "spider" })}
${card({ id: "s12-ant", x: 1036, y: Q - 50.4, w: 172, word: "ant" })}
<div class="an" id="s12-an"><b id="s12-a8" data-layout-allow-overlap>8</b><b class="blue" id="s12-a6" data-layout-allow-overlap>6</b></div>
<div class="lab k" id="s12-l1" style="left:600px;top:${Q + 72}px">A QUESTION LIKE OURS</div>
<div class="lab blue m" id="s12-l2" style="left:982px;width:280px;top:${Q + 72}px">A STEP IT NEVER<br>SAYS</div>
<div class="lab k m" id="s12-l3" style="left:1284px;width:120px;top:${Q + 72}px">ANSWER</div>
<div class="lab k" id="s12-mod" style="left:1474px;top:612px">NEW ANSWER CAME FIRST:<br>CLAUDE SONNET 4.5, 70%<br>CLAUDE OPUS 4.5, 70%<br>CLAUDE HAIKU 4.5, 54%</div>
<div class="lab k" id="s12-rand" style="left:1474px;top:742px">THE NEW WORD: PICKED<br>AT RANDOM FROM THE<br>SAME CATEGORY</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const TURN = ${JSON.stringify(TURN)}, { $, w, draw, to, then, show, hide } = a;
    show(".fig", S, 0.3);
    // once
    show("#s12-wait .wait", S + 0.1, 0.2, 0.008);
    to("#s12-q0", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, S + 0.15, 0.4, "back.out(1.7)");
    show("#s12-n", S + 0.4, 0.3);
    show("#s12-of", S + 0.4, 0.3);
    to("#s12-qs", { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, S + 0.3, 0.45);
    show("#s12-l1", S + 0.6, 0.3);
    to("#s12-an", { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, S + 0.45, 0.45);
    show("#s12-l3", S + 0.7, 0.3);
    show("#s12-hid", S + 0.6, 0.35);
    // fifty
    const f = w("fifty") - 0.1;
    for (let i = 1; i < 50; i++) to("#s12-q" + i, { opacity: 0, scale: 0.7, y: -14 }, { opacity: 1, scale: 1, y: 0 }, f + i * 0.015, 0.28, "power2.out");
    // a step in the middle
    draw("#s12-ar", w("hide") - 0.15, 0.5, 0.4);
    to("#s12-sp", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, w("step") - 0.1, 0.45, "back.out(1.5)");
    show("#s12-l2", w("step"), 0.3);
    show("#s12-mod", w("middle") + 0.35, 0.35);
    // the answer follows the new word
    const g = w("followed") - 0.1;
    to("#s12-sp", { y: 0 }, { y: -84 }, g, 0.35, "power2.in");
    then("#s12-sp", { opacity: 1 }, { opacity: 0 }, g + 0.18, 0.18, "none");
    to("#s12-ant", { opacity: 0, y: 70 }, { opacity: 1, y: 0 }, g + 0.2, 0.45, "back.out(1.4)");
    to("#s12-a8", { opacity: 1, rotationX: 0 }, { opacity: 0, rotationX: 90 }, g + 0.5, 0.2, "power2.in");
    to("#s12-a6", { opacity: 0, rotationX: -90 }, { opacity: 1, rotationX: 0 }, g + 0.68, 0.3, "back.out(1.6)");
    show("#s12-rand", w("new") + 0.2, 0.35);
    // seven times in ten: thirty-five cards turn
    const t = w("seven") - 0.15, each = 0.034;
    TURN.forEach((i, n) => {
      then("#s12-q" + i, { scaleX: 1 }, { scaleX: 0 }, t + n * each, 0.12, "power1.in");
      to("#s12-o" + i, { scaleX: 0 }, { scaleX: 1 }, t + n * each + 0.12, 0.16, "power1.out");
    });
    const o = { v: 0 }, e = $("#s12-n");
    tl.fromTo(o, { v: 0 }, { v: 35, duration: 35 * each, ease: "none", onUpdate: () => (e.textContent = Math.round(o.v)) }, t + 0.1);
    show("#s12-foll", w("ten"), 0.35);
  }`),
  sfx: (ctx) => [
    { name: "page", at: ctx.word("fifty") - 0.1, vol: 0.3 },
    { name: "keys", at: ctx.word("seven") - 0.1, vol: 0.2 },
  ],
};
