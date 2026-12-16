// 04  How to read the numbers. Every dial gets a tiny push, the words it might say grow or stay,
// and the same is done in a thousand texts. Only the average is kept.
import { act, ov, tower, worldCss } from "./_world.mjs";
import { AVG, avgCss, cell, fans, list, listCss, LIST, ORIGINS, own, rack, rackCss, REST, SMALL, val } from "./_rack.mjs";
import { MOUNT } from "./_world.mjs";

const s = "#s04";
const PUSH = REST.map((v, i) => ([0, 3, 5, 6, 9, 10].includes(i) ? -7 : 7));
const SH = { x: 600, y: 640, w: 70, h: 168, gap: 78 };
const CONF = JSON.stringify({ REST, PUSH, ORIGINS, cx: AVG.x + AVG.w / 2, cy: AVG.y + 132, SH });

// the push on a dial: a short arrow round its rim
const nudge = (i) => {
  const c = cell(i), dir = Math.sign(PUSH[i]), R = 67, x = c.x - MOUNT.x, y = c.y - MOUNT.y;
  const p = (a, r) => [x + r * Math.sin((a * Math.PI) / 180), y - r * Math.cos((a * Math.PI) / 180)].map((v) => v.toFixed(1)).join(",");
  const a0 = REST[i] - 13 * dir, a1 = REST[i] + 13 * dir;
  return `<path class="nudge" pathLength="100" d="M${p(a0, R)}A${R},${R} 0 0,${dir > 0 ? 1 : 0} ${p(a1, R)}"/><path class="nudge" pathLength="100" d="M${p(a1 - 8 * dir, R + 8)}L${p(a1, R)}L${p(a1 - 8 * dir, R - 8)}"/>`;
};
// one text: ruled lines, and how it leans the twelve dials
const sheet = (i) => {
  const lines = Array.from({ length: 7 }, (_, r) => `M9,${20 + r * 14}h${[50, 46, 52, 44, 50, 48, 30][(r + i) % 7]}`).join("");
  const tick = own(i + 1).map((v, n) => {
    const x = 10 + (n % 6) * 10, y = 136 + Math.floor(n / 6) * 16, t = (v * Math.PI) / 180;
    return `M${x},${y}l${(8.4 * Math.sin(t)).toFixed(1)},${(-8.4 * Math.cos(t)).toFixed(1)}`;
  }).join("");
  return `<div class="sheet" id="s04-s${i}" style="left:${SH.x + i * SH.gap}px" data-layout-allow-overlap><svg viewBox="0 0 70 168"><path class="ln" d="${lines}"/><path class="tk" d="${tick}"/></svg></div>`;
};

export default {
  id: "04",
  css: `
${worldCss(s)}
${rackCss(s, 1.35, 35)}
${listCss(s)}
${avgCss(s)}
${s} .rk .K-holders { display: none; }
${s} .nudge { stroke: var(--link); stroke-width: 5; fill: none; stroke-dasharray: 100 110; }
${s} .num.new { color: var(--link); }
${s} .sheet { position: absolute; top: ${SH.y}px; width: ${SH.w}px; height: ${SH.h}px; background: var(--surface); border: 2px solid var(--ink); box-shadow: 0 12px 20px -12px rgba(28,27,24,.5); }
${s} .sheet svg { position: absolute; left: -2px; top: -2px; width: 70px; height: 168px; fill: none; stroke: var(--ink2); stroke-width: 2; stroke-linecap: round; }
${s} .sheet .tk { stroke: var(--link); stroke-width: 2.6; }
${s} .wait { stroke: var(--con); stroke-width: 1.8; stroke-dasharray: 7 7 !important; }
${s} #s04-n { left: 1284px; top: 610px; font-size: 150px; }
${s} #s04-one, ${s} #s04-many { left: 1290px; top: 788px; }
${s} .cd .mean { opacity: 0; }
`,
  html(ctx) {
    const blue = REST.map((v, i) => {
      const c = cell(i);
      return `<div class="num new" id="s04-w${i}" style="left:${c.x - MOUNT.x - 64}px;top:${c.y - MOUNT.y + 71}px" data-layout-allow-overlap>${val(v + PUSH[i])}</div>`;
    }).join("");
    const r = rack(ctx, { id: "s04-rack", ...SMALL, fs: 35, over: REST.map((_, i) => nudge(i)).join("") }).replace(/<div class="num"/g, '<div class="num" data-layout-allow-overlap');
    return `${ctx.fig(3, "THE METHOD IS FROM THE PAPER, JULY 2026 · THE VALUES HERE ARE AN EXAMPLE")}
${ov("s04-wedge", `<path class="c" d="M486,410L600,338"/><path class="c" d="M486,434L600,551"/>`)}
${r.replace(/<\/div>$/, `${blue}</div>`)}
${tower(ctx, { id: "s04-t" })}
${ov("s04-go", `<path class="a" d="M1406,382H1440" stroke-width="4"/><path class="a" d="M1430,372L1442,382L1430,392" stroke-width="4"/>`)}
<div class="lab k" id="s04-h" style="left:${LIST.x}px;top:212px">MIGHT SAY, NOW OR<br>LATER IN THE TEXT</div>
${list("s04")}
<svg class="ov" id="s04-wait" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<rect class="wait" x="${SH.x + i * SH.gap}" y="${SH.y}" width="${SH.w}" height="${SH.h}"/>`).join("")}</svg>
${Array.from({ length: 8 }, (_, i) => sheet(i)).join("")}
<div class="cd av" id="s04-avg" style="left:${AVG.x}px;top:${AVG.y}px;width:${AVG.w}px;height:${Math.round(AVG.w * 0.5867)}px;--w:${AVG.w}px" data-layout-allow-overlap><span data-layout-allow-overlap>the average</span>${fans("s04-fans")}</div>
<div class="dis" id="s04-n">1,000</div>
<div class="it" id="s04-one">text, pushed the same way</div>
<div class="it" id="s04-many">texts, pushed the same way</div>
<div class="lab k" id="s04-tok" style="left:1292px;top:838px">128 TOKENS EACH · EIGHT DRAWN</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.1, 0.4);
    draw("#s04-wedge", S + 0.1, 0.6, 0.1);
    k.drawPlate($("#s04-rack .plate-svg"), S + 0.02, 1.9, { mainSpread: 0.3, detSpread: 0.36 });
    show("#s04-rack .plate-svg .sheet", S + 0.2, 0.6);
    show("#s04-rack .pts line", S + 0.5, 0.3, 0.03);
    show("#s04-rack .num:not(.new)", S + 0.7, 0.3, 0.03);
    // the words it might say next, and the first text
    show("#s04-h", S + 0.5, 0.4);
    to("#s04-base", { scaleY: 0 }, { scaleY: 1 }, S + 0.6, 0.6);
    for (let i = 0; i < 5; i++) {
      to("#s04-w" + i + ".wd", { opacity: 0, x: -10 }, { opacity: 1, x: 0 }, S + 0.7 + i * 0.07, 0.4);
      to("#s04-b" + i, { scaleX: 0 }, { scaleX: 1 }, S + 0.8 + i * 0.07, 0.5);
    }
    show("#s04-wait .wait", S + 0.5, 0.3, 0.04);
    to("#s04-s0", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, S + 0.4, 0.5);
    show("#s04-one", S + 0.7, 0.4);
    show("#s04-n", S + 0.6, 0.3);
    // a tiny push, dial by dial
    const p = w("numbers");
    C.REST.forEach((v, i) => {
      const at = p - 0.1 + i * 0.07, o = { svgOrigin: C.ORIGINS[i] };
      to("#s04-rack-p" + i, { rotation: v }, { rotation: v + C.PUSH[i] }, at, 0.4, "power2.out", o);
      then("#s04-rack-p" + i, { rotation: v + C.PUSH[i] }, { rotation: v }, w("Researchers") - 0.2, 0.6, "power2.inOut", o);
      hide("#s04-rack-v" + i, at + 0.1, 0.2);
      show("#s04-rack #s04-w" + i, at + 0.1, 0.2);
      hide("#s04-rack #s04-w" + i, w("Researchers") - 0.2, 0.3);
      then("#s04-rack-v" + i, { opacity: 0 }, { opacity: 1 }, w("Researchers"), 0.3, "none");
    });
    const N = $$("#s04-rack .nudge");
    for (let i = 0; i < 12; i++) k.draw(N.slice(i * 2, i * 2 + 2), p - 0.1 + i * 0.07, 0.3, 0.2, "power2.out");
    hide(N, w("Researchers") - 0.2, 0.4);
    // and some words become more likely
    draw("#s04-go", w("see"), 0.35, 0.2);
    [[1, 60 / 118], [2, 34 / 112], [3, 24 / 66]].forEach(([i, f], n) => {
      show("#s04-u" + i, w("more") + n * 0.16 - 0.05, 0.05);
      to("#s04-u" + i, { scaleX: f }, { scaleX: 1 }, w("more") + n * 0.16, 0.9, "power3.out");
    });
    // in a thousand texts
    for (let i = 1; i < 8; i++) to("#s04-s" + i, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1 }, w("thousand") - 0.45 + i * 0.09, 0.4, "back.out(1.6)");
    k.countUp("#s04-n", w("thousand") - 0.3, 1.1, 1, 1000);
    hide("#s04-one", w("thousand") - 0.35, 0.15);
    show("#s04-many", w("thousand") - 0.2, 0.2);
    show("#s04-tok", w("texts"), 0.3);
    // only the average is kept
    const m = w("kept") - 0.1;
    hide("#s04-wait .wait", m - 0.5, 0.2);
    for (let i = 0; i < 8; i++) {
      then("#s04-s" + i, { x: 0, y: 0, scale: 1 }, { x: C.cx - (C.SH.x + i * C.SH.gap + C.SH.w / 2), y: 0, scale: 1.04 }, m + Math.abs(i - 3.5) * 0.02, 0.6, "power3.inOut");
      then("#s04-s" + i, { opacity: 1 }, { opacity: 0 }, m + 0.56, 0.22, "none");
    }
    to("#s04-avg", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, m + 0.5, 0.55, "back.out(1.3)");
  }`),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("tiny"), vol: 0.25 },
    { name: "page", at: ctx.word("thousand"), vol: 0.3 },
    { name: "seal", at: ctx.word("average"), vol: 0.22 },
  ],
};
