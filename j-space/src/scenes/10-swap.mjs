// 10  The test. What an echo would do, said first; then the swap, done in front of the viewer:
// SPIDER out, ANT into the same place, the other twenty-four not touched.
import { act, card, ov, r1, tower, worldCss } from "./_world.mjs";
import { route, routeCss } from "./_floor.mjs";
import { blanks, HOLE, inHole, MID, room, roomCss, wedge } from "./_room.mjs";

const s = "#s10", W = 178;
const H = [992, 536], ANT = [1509, 686], SP = [1703, 686]; // the middle of the place, and of the two trays
const at = ([x, y], w) => ({ x: x - w / 2, y: y - (w * 176) / 600, w });

// tweezers: the tips at 0,0, the handle up to the right
const U = [0.572, -0.82], V = [0.82, 0.572];
const p = (t, n) => `${r1(t * U[0] + n * V[0])},${r1(t * U[1] + n * V[1])}`;
const arm = (g) => `<g class="arm${g > 0 ? 1 : 0}"><path class="f" d="M${p(0, g * 1.5)}C${p(60, g * 24)} ${p(150, g * 31)} ${p(268, g * 10)}L${p(268, g * 1)}C${p(150, g * 17)} ${p(70, g * 13)} ${p(7, g * 0.6)}Z"/>${[96, 104, 112, 120, 128, 136, 144].map((t) => `<path stroke-width="1.4" d="M${p(t, g * 15.5)}L${p(t - 2, g * 25)}"/>`).join("")}</g>`;
const tweezers = `<svg class="ov" id="s10-tw" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${arm(1)}${arm(-1)}<path class="f" d="M${p(264, 11)}L${p(282, 8)}L${p(282, -8)}L${p(264, -11)}Z"/></svg>`;

export default {
  id: "10",
  css: `
${worldCss(s)}
${roomCss(s)}
${routeCss(s)}
${s} #s10-tw path { stroke-dasharray: none; }
${s} #s10-rest rect { stroke-width: 5.5; }
${s} .slot { position: absolute; width: ${W}px; height: ${r1(W * 0.5867)}px; border: 2px dashed var(--con); border-radius: 8px; }
`,
  html(ctx) {
    return `${ctx.fig(8, "THE SWAP IS FROM THE PAPER, JULY 2026, MADE AT EVERY PLACE IN THE SENTENCE")}
${wedge("s10-wedge")}
${room(ctx, "s10-room")}
${tower(ctx, { id: "s10-t", cls: "lit" })}
${blanks("s10-b")}
<div class="it" id="s10-if" style="left:1412px;top:224px">if it’s only an echo,</div>
${route({ id: "s10-r", x: 1412, y: 376, kind: "past" })}
<div class="it" id="s10-same" style="left:1412px;top:424px">a change changes nothing</div>
${ov("s10-tray", `<path d="M1398,618H1814V760H1398Z"/><path class="c" d="M1406,626H1806V752H1406Z"/><path d="M1398,760L1404,772H1808L1814,760"/>`)}
<div class="slot" style="left:${ANT[0] - W / 2}px;top:${r1(ANT[1] - W * 0.2933)}px"></div>
<div class="slot" style="left:${SP[0] - W / 2}px;top:${r1(SP[1] - W * 0.2933)}px"></div>
${ov("s10-rest", `<rect x="${HOLE.x - 14}" y="${HOLE.y - 14}" width="${HOLE.w * 5 + 28}" height="${HOLE.h * 5 + 28}" rx="3"/>`)}
${card({ id: "s10-sp", ...inHole(MID), word: "spider" })}
${card({ id: "s10-ant", ...at(ANT, W), word: "ant" })}
${tweezers}
<div class="lab k" id="s10-un" style="left:1404px;top:792px">24 OTHERS, AND THE REST<br>OF THE FLOOR: UNTOUCHED</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const { $, w, draw, to, then, show, hide } = a;
    const H = ${JSON.stringify(H)}, A = ${JSON.stringify(ANT)}, P = ${JSON.stringify(SP)}, big = ${W / 114}, small = ${114 / W};
    show(".fig", S + 0.05, 0.35);
    draw("#s10-wedge", S + 0.1, 0.5, 0.1);
    k.drawPlate($("#s10-room .plate-svg"), S - 0.1, 1.5, { mainSpread: 0.3, detSpread: 0.36 });
    show("#s10-room .plate-svg .sheet", S + 0.1, 0.5);
    to("#s10-room .tint", { opacity: 0 }, { opacity: 0.1 }, S + 0.2, 0.5, "none");
    for (let i = 0; i < 25; i++) if (i !== 12) to("#s10-b" + i, { opacity: 0 }, { opacity: 1 }, S + 0.35 + i * 0.012, 0.25, "none");
    to("#s10-sp", { opacity: 0 }, { opacity: 1 }, S + 0.4, 0.3, "none");
    draw("#s10-tray", S + 0.3, 0.6, 0.2);
    show(".slot", S + 0.6, 0.3);
    to("#s10-ant", { opacity: 0, x: 60 }, { opacity: 1, x: 0 }, S + 0.8, 0.5);
    // what an echo would do
    show("#s10-r-box", S + 0.6, 0.2);
    show("#s10-r-n", S + 0.7, 0.2);
    show("#s10-r-room", S + 0.7, 0.2);
    show("#s10-if", w("If"), 0.35);
    draw("#s10-r-way", w("only"), 0.45, 0.2);
    draw("#s10-r-echo", w("echo") - 0.1, 0.35, 0.35);
    show("#s10-same", w("change") - 0.1, 0.35);
    then("#s10-r-n", { scale: 1 }, { scale: 1.16 }, w("nothing"), 0.22, "power2.out", { yoyo: true, repeat: 1 });
    // SPIDER out
    const g0 = [H[0] + 46, H[1] - 24], gp = [P[0] + 74, P[1] - 44], ga = [A[0] + 74, A[1] - 44];
    const t1 = w("take"), t2 = w("out") - 0.1, t3 = w("spider") + 0.28, t4 = w("put") + 0.02, t5 = w("ant") + 0.08, TW = "#s10-tw";
    to(TW, { x: 1560, y: 60, opacity: 0 }, { x: g0[0], y: g0[1], opacity: 1 }, t1 - 0.65, 0.6, "power3.out");
    then(TW, { x: g0[0], y: g0[1] }, { x: gp[0], y: gp[1] }, t2, t3 - t2, "power2.inOut");
    to("#s10-sp", { x: 0, y: 0, scale: 1 }, { x: P[0] - H[0], y: P[1] - H[1], scale: big }, t2, t3 - t2, "power2.inOut");
    // ANT in
    then(TW, { x: gp[0], y: gp[1] }, { x: ga[0], y: ga[1] }, t3 + 0.06, t4 - t3 - 0.1, "power2.inOut");
    then(TW, { x: ga[0], y: ga[1] }, { x: g0[0], y: g0[1] }, t4, t5 - t4, "power2.inOut");
    then("#s10-ant", { x: 0, y: 0, scale: 1 }, { x: H[0] - A[0], y: H[1] - A[1], scale: small }, t4, t5 - t4, "power2.inOut");
    then(TW, { x: g0[0], y: g0[1], opacity: 1 }, { x: 1440, y: 40, opacity: 0 }, t5 + 0.15, 0.6, "power2.in");
    // and nothing else
    draw("#s10-rest", w("everything") - 0.1, 0.8, 0);
    show("#s10-un", w("everything") - 0.1, 0.35);
  }`),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("out"), vol: 0.3 },
    { name: "seal", at: ctx.word("ant") + 0.05, vol: 0.34 },
  ],
};
