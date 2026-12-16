// 07  The room, enlarged: twenty-five places. One is named. The others stay blank, because the
// paper prints only the word on top.
import { act, card, ov, tower, worldCss } from "./_world.mjs";
import { blanks, hole, HOLE, inHole, MID, room, roomCss, wedge } from "./_room.mjs";

const s = "#s07";
// the order the places fill in: outward from the middle
const ORDER = Array.from({ length: 25 }, (_, i) => i).filter((i) => i !== MID)
  .sort((a, b) => { const d = (i) => Math.hypot((i % 5) - 2, Math.floor(i / 5) - 2) * 10 + i * 0.01; return d(a) - d(b); });
// a thread round three cards: the middle one, the one above it and the one to its right
const a = hole(7), b = hole(13), m = 7;
const loop = `M${a.x + m + 14},${a.y + m}H${a.x + HOLE.w - m - 14}Q${a.x + HOLE.w - m},${a.y + m} ${a.x + HOLE.w - m},${a.y + m + 14}V${b.y + m - 14}Q${a.x + HOLE.w - m},${b.y + m} ${b.x + 8},${b.y + m}H${b.x + HOLE.w - m - 14}Q${b.x + HOLE.w - m},${b.y + m} ${b.x + HOLE.w - m},${b.y + m + 14}V${b.y + HOLE.h - m - 14}Q${b.x + HOLE.w - m},${b.y + HOLE.h - m} ${b.x + HOLE.w - m - 14},${b.y + HOLE.h - m}H${a.x + m + 14}Q${a.x + m},${b.y + HOLE.h - m} ${a.x + m},${b.y + HOLE.h - m - 14}V${a.y + m + 14}Q${a.x + m},${a.y + m} ${a.x + m + 14},${a.y + m}Z`;

export default {
  id: "07",
  css: `
${worldCss(s)}
${roomCss(s)}
${s} #s07-n, ${s} #s07-q { left: 1416px; top: 270px; font-size: 200px; }
${s} #s07-loop path { stroke: var(--link); stroke-width: 5; }
${s} .it.big { font-size: 40px; }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE COUNT IS FROM THE PAPER, JULY 2026 · WHICH CARDS GO TOGETHER IS AN EXAMPLE")}
${wedge("s07-wedge")}
${room(ctx, "s07-room")}
${tower(ctx, { id: "s07-t", cls: "lit" })}
${blanks("s07-b")}
${card({ id: "s07-sp", ...inHole(MID), word: "spider" })}
${ov("s07-loop", `<path d="${loop}"/><path d="M${b.x + HOLE.w - m},${b.y + 50}H1404"/>`)}
<div class="it big" id="s07-about" style="left:1424px;top:190px">about</div>
<div class="dis" id="s07-q">?</div>
<div class="dis" id="s07-n">25</div>
<div class="it blue" id="s07-one" style="left:1414px;top:${b.y + 29}px">words, not ideas:<br>one thought can<br>take several</div>
<div class="lab k" id="s07-med" style="left:1418px;top:690px">MEDIAN, OVER MANY TEXTS</div>
<div class="lab k" id="s07-why" style="left:1418px;top:746px">WHY 24 ARE BLANK:<br>THE PAPER PRINTS ONLY<br>THE TOP WORD</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const ORDER = ${JSON.stringify(ORDER)}, { $, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.05, 0.35);
    draw("#s07-wedge", S + 0.02, 0.5, 0.1);
    k.drawPlate($("#s07-room .plate-svg"), S, 1.7, { mainSpread: 0.36, detSpread: 0.4 });
    show("#s07-room .plate-svg .sheet", S + 0.15, 0.6);
    to("#s07-room .tint", { opacity: 0 }, { opacity: 0.1 }, S + 0.3, 0.6, "none");
    to("#s07-sp", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1 }, S + 0.35, 0.5, "power3.out");
    to("#s07-q", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, w("many"), 0.4, "back.out(1.7)");
    // usually about twenty-five
    const t0 = w("Usually"), t1 = w("twenty-five") + 0.5;
    ORDER.forEach((n, i) => to("#s07-b" + n, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, t0 + ((t1 - t0) * i) / 24, 0.3, "back.out(1.6)"));
    hide("#s07-q", t0 - 0.05, 0.15);
    show("#s07-about", w("about"), 0.3);
    show("#s07-n", t0, 0.12);
    k.countUp("#s07-n", t0, t1 - t0 + 0.1, 1, 25);
    show("#s07-med", w("twenty-five") + 0.6, 0.35);
    show("#s07-why", w("Words", 1), 0.35);
    // words, not ideas
    show("#s07-one", w("ideas") - 0.1, 0.35);
    draw("#s07-loop", w("several") - 0.1, 0.8, 0.5, "power2.inOut");
  }`),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("about"), vol: 0.16 },
    { name: "tick", at: ctx.word("twenty-five"), vol: 0.3 },
  ],
};
