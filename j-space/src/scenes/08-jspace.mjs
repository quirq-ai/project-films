// 08  The name and the size. Floor 67 is pulled out of the tower, end to end, with the room drawn
// to the measured share. Then the question chapter II has to settle: the source, or an echo?
import { act, MOUNT, ov, tower, worldCss } from "./_world.mjs";
import { CELL, floor, floorCss, FLOOR, LEAN, PIV, route, routeCss } from "./_floor.mjs";

const s = "#s08";
const F = FLOOR, yb = F.y + F.h + 12;
const CONF = JSON.stringify({ LEAN, PIV });
const D = { x: 660, y: 322, r: 56 };
const pol = (a, r) => [D.x + r * Math.sin((a * Math.PI) / 180), D.y - r * Math.cos((a * Math.PI) / 180)].map((v) => v.toFixed(1)).join(",");

export default {
  id: "08",
  css: `
${worldCss(s)}
${floorCss(s)}
${routeCss(s)}
${s} .fl { transform-origin: ${486 - MOUNT.x}px ${422 - MOUNT.y}px; }
${s} #s08-name { right: 118px; top: 254px; font-size: 128px; color: var(--link); }
${s} #s08-five { right: 118px; top: 640px; font-size: 84px; color: var(--link); }
${s} #s08-scale .t { stroke-width: 2; }
${s} #s08-hand { stroke-width: 6; }
${s} #s08-nudge path { stroke: var(--link); stroke-width: 4.4; }
`,
  html(ctx) {
    const tick = (p, h) => `M${F.x + F.w * p},${yb + 14}v${h}`;
    return `${ctx.fig(7, "THE SHARE IS FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5, DEPTH 67")}
${ov("s08-wedge", `<path class="c" d="M487,411L600,${F.y - 12}"/><path class="c" d="M487,434L600,${yb}"/>`)}
${floor(ctx, "s08-fl")}
${tower(ctx, { id: "s08-t", cls: "lit" })}
${ov("s08-dial", `<circle cx="${D.x}" cy="${D.y}" r="${D.r}"/><circle class="c" cx="${D.x}" cy="${D.y}" r="${D.r - 6}"/><path class="c" d="${Array.from({ length: 21 }, (_, i) => -140 + i * 14).map((a) => `M${pol(a, 46)}L${pol(a, a % 70 ? 40 : 34)}`).join("")}"/>`)}
${ov("s08-pt", `<path id="s08-hand" d="M${D.x},${D.y + 8}V${D.y - 40}"/>`)}
${ov("s08-nudge", `<path d="M${pol(-2, 67)}A67,67 0 0,1 ${pol(26, 67)}"/><path d="M${pol(18, 75)}L${pol(26, 67)}L${pol(18, 59)}"/>`)}
<div class="it" id="s08-after" style="left:748px;top:276px">after the Jacobian,<br>the maths of a tiny push</div>
<div class="dis" id="s08-name">The J-space</div>
${ov("s08-lead", `<path class="a" d="M${(CELL.x0 + CELL.x1) / 2},392V${F.y - 16}" stroke-width="3"/>`)}
${ov("s08-scale", `<path class="t" d="M${F.x},${yb + 14}H${F.x + F.w}"/><path class="t" d="${Array.from({ length: 11 }, (_, i) => tick(i / 10, i % 10 ? 10 : 16)).join("")}"/>`)}
${ov("s08-part", `<path class="a" d="M${CELL.x0},${yb + 14}H${CELL.x1}" stroke-width="7"/>`)}
<div class="lab k" id="s08-all" style="left:600px;top:${yb + 38}px">ALL THE ACTIVITY ON THIS FLOOR</div>
<div class="dis" id="s08-five">5.0%</div>
<div class="lab k r" id="s08-exact" style="right:290px;top:650px">VARIANCE EXPLAINED BEYOND CHANCE,<br>DEPTH 67. NEVER ABOVE 10%</div>
${route({ id: "s08-a", x: 600, y: 790, kind: "through" })}
${route({ id: "s08-b", x: 1240, y: 790, kind: "past" })}
<div class="it" id="s08-qa" style="left:600px;top:832px">where the thinking happens?</div>
<div class="it" id="s08-qb" style="left:1240px;top:832px">or only an echo of it?</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.05, 0.35);
    // the floor comes out of the tower
    to("#s08-fl", { opacity: 0, scale: 0.12 }, { opacity: 1, scale: 1 }, S, 0.85, "expo.out");
    draw("#s08-wedge", S + 0.15, 0.5, 0.1);
    C.LEAN.forEach((v, i) => to("#s08-fl-p" + i, { rotation: 0 }, { rotation: v }, S + 0.5 + i * 0.02, 0.8, "back.out(1.6)", { svgOrigin: C.PIV[i] }));
    to("#s08-fl .tint", { opacity: 0.12 }, { opacity: 0.75 }, w("place"), 0.4, "none");
    draw("#s08-dial", S + 0.35, 0.6, 0.3);
    show("#s08-pt", S + 0.7, 0.3);
    // its name
    to("#s08-name", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, w("J-space") - 0.1, 0.6, "power3.out");
    draw("#s08-lead", w("J-space") + 0.2, 0.4, 0);
    to("#s08-after", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, w("after") + 0.1, 0.5);
    draw("#s08-nudge", w("tiny") - 0.1, 0.35, 0.15);
    to("#s08-hand", { rotation: 0 }, { rotation: 12 }, w("tiny"), 0.45, "power2.out", { svgOrigin: "${D.x} ${D.y}" });
    // its size
    draw("#s08-scale", S + 0.9, 0.7, 0.3);
    show("#s08-all", S + 1.2, 0.35);
    draw("#s08-part", w("less"), 0.5, 0);
    to("#s08-five", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, w("tenth") - 0.1, 0.45, "back.out(1.6)", { transformOrigin: "100% 50%" });
    show("#s08-exact", w("all"), 0.35);
    // the source, or an echo?
    const q = w("So") - 0.35;
    show("#s08-a-box", q, 0.2);
    show("#s08-b-box", q + 0.2, 0.2);
    draw("#s08-a-box", q, 0.4, 0.2);
    draw("#s08-b-box", q + 0.2, 0.4, 0.2);
    show("#s08-a-n", q + 0.4, 0.3);
    show("#s08-b-n", q + 0.6, 0.3);
    show("#s08-a-room", q + 0.2, 0.3);
    show("#s08-b-room", q + 0.4, 0.3);
    draw("#s08-a-way", w("where"), 0.5, 0.5);
    show("#s08-qa", w("thinking"), 0.35);
    draw("#s08-b-way", w("or"), 0.5, 0.3);
    draw("#s08-b-echo", w("echo") - 0.1, 0.35, 0.4);
    show("#s08-qb", w("only"), 0.35);
  }`),
  sfx: (ctx) => [
    { name: "page", at: ctx.seg.start + 0.1, vol: 0.25 },
    { name: "seal", at: ctx.word("J-space"), vol: 0.3 },
    { name: "tick", at: ctx.word("tenth"), vol: 0.25 },
  ],
};
