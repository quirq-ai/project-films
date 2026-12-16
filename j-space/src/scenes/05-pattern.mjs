// 05  The average becomes a word's card. What belonged to one text fades, the common lean stays,
// and it gets a name: spider. When the dials stand like the card, the word is ready to be said.
import { act, card, ov, tower, worldCss } from "./_world.mjs";
import { AVG, avgCss, fans, list, listCss, LIST, ORIGINS, PAT, rack, rackCss, REST, SMALL, val } from "./_rack.mjs";
import { cell } from "./_rack.mjs";
import { MOUNT } from "./_world.mjs";

const s = "#s05";
const OTHERS = ["legs", "eight", "ant", "web", "silk", "rain"];
const CONF = JSON.stringify({ REST, ORIGINS, TO: PAT.spider });

export default {
  id: "05",
  css: `
${worldCss(s)}
${rackCss(s, 1.35, 35)}
${listCss(s)}
${avgCss(s)}
${s} .rk .K-holders { display: none; }
${s} .wd.now { color: var(--link); }
${s} .num.new { color: var(--link); }
${s} .pts.bl { stroke: var(--link); stroke-width: 9; }
`,
  html(ctx) {
    const at = (i) => cell(i);
    const bl = `<svg class="pts bl" viewBox="0 0 1600 1000" width="1600" height="1000">${PAT.spider.map((v, i) => {
      const c = at(i), x = c.x - MOUNT.x, y = c.y - MOUNT.y, t = (v * Math.PI) / 180;
      return `<path class="bp" d="M${(x - 9 * Math.sin(t)).toFixed(1)},${(y + 9 * Math.cos(t)).toFixed(1)}L${(x + 40 * Math.sin(t)).toFixed(1)},${(y - 40 * Math.cos(t)).toFixed(1)}"/>`;
    }).join("")}</svg>`;
    const blue = PAT.spider.map((v, i) => `<div class="num new" id="s05-w${i}" style="left:${at(i).x - MOUNT.x - 64}px;top:${at(i).y - MOUNT.y + 71}px" data-layout-allow-overlap>${val(v)}</div>`).join("");
    const r = rack(ctx, { id: "s05-rack", ...SMALL, fs: 35 }).replace(/<div class="num"/g, '<div class="num" data-layout-allow-overlap');
    return `${ctx.fig(4, "THE METHOD IS FROM THE PAPER, JULY 2026 · THE PATTERNS HERE ARE AN EXAMPLE")}
${ov("s05-wedge", `<path class="c" d="M486,410L600,338"/><path class="c" d="M486,434L600,551"/>`)}
${r.replace(/<\/div>$/, `${bl}${blue}</div>`)}
${tower(ctx, { id: "s05-t" })}
<div class="lab k" id="s05-h" style="left:${LIST.x}px;top:212px">MIGHT SAY, NOW OR<br>LATER IN THE TEXT</div>
${list("s05")}
<div class="wd now" id="s05-now" style="top:${LIST.y + 2 * LIST.gap}px" data-layout-allow-overlap>spider</div>
${ov("s05-ring", `<rect class="a" x="1446" y="${LIST.y + 2 * LIST.gap - 8}" width="356" height="52" rx="10" stroke-width="3"/>`)}
<div class="lab blue" id="s05-zero" style="left:${LIST.x}px;top:543px">READY, SAID 0 TIMES</div>
<div class="lab k r" id="s05-one" style="right:1170px;top:604px">EIGHT TEXTS,<br>LAID OVER<br>EACH OTHER</div>
<div class="cd av" id="s05-avg" style="left:${AVG.x}px;top:${AVG.y}px;width:${AVG.w}px;height:${Math.round(AVG.w * 0.5867)}px;--w:${AVG.w}px" data-layout-allow-overlap><span data-layout-allow-overlap>the average</span>${fans("s05-fans")}</div>
${card({ id: "s05-card", ...AVG, word: "spider" })}
${ov("s05-up", `<path class="a" d="M992,590V556" stroke-width="4"/><path class="a" d="M982,567L992,555L1002,567" stroke-width="4"/>`)}
${OTHERS.map((word, i) => card({ id: `s05-o${i}`, x: 1276 + (i % 3) * 178, y: 596 + Math.floor(i / 3) * 112, w: 166, word })).join("")}
<div class="lab k" id="s05-tok" style="left:1278px;top:820px">A WORD HERE IS A TOKEN:<br>A WHOLE WORD, OR A PIECE OF ONE</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S, 0.3);
    to("#s05-avg", { y: 0 }, { y: 0 }, S, 0.1);
    show("#s05-one", S + 0.1, 0.4);
    C.REST.forEach((v, i) => to("#s05-rack-p" + i, { rotation: v }, { rotation: v }, S, 0.1, "none", { svgOrigin: C.ORIGINS[i] }));
    // whatever belongs to one text washes out
    const own = $$("#s05-fans .own");
    own.forEach((p, i) => tl.fromTo(p, { opacity: 0.55 }, { opacity: 0, duration: 0.7, ease: "none" }, w("washes") + i * 0.19));
    to("#s05-fans .mean", { opacity: 0 }, { opacity: 1 }, w("washes") + 0.5, 1.2, "none");
    hide("#s05-one", w("stays") - 0.2, 0.4);
    // what stays is a word's card
    to("#s05-card", { opacity: 0 }, { opacity: 1 }, w("pattern") + 0.1, 0.45, "none");
    then("#s05-avg", { opacity: 1 }, { opacity: 0 }, w("pattern") + 0.5, 0.1, "none");
    to("#s05-card", { scale: 1 }, { scale: 1.035 }, w("pattern") + 0.1, 0.3, "power2.out", { yoyo: true, repeat: 1 });
    for (let i = 0; i < 6; i++) to("#s05-o" + i, { opacity: 0, scale: 0.8, y: 12 }, { opacity: 1, scale: 1, y: 0 }, w("each") + i * 0.1, 0.45, "back.out(1.6)");
    show("#s05-now", w("each"), 0.4);
    show("#s05-tok", w("word") + 0.1, 0.4);
    // the pattern shows up on the dials
    const p = w("shows");
    draw("#s05-up", w("spider's"), 0.4, 0.2);
    C.REST.forEach((v, i) => {
      then("#s05-rack-p" + i, { rotation: v }, { rotation: C.TO[i] }, p - 0.5 + i * 0.05, 0.7, "power3.inOut", { svgOrigin: C.ORIGINS[i] });
      hide("#s05-rack-v" + i, p - 0.2 + i * 0.05, 0.2);
      show("#s05-rack #s05-w" + i + ".num", p - 0.1 + i * 0.05, 0.2);
    });
    show("#s05-rack .bp", p + 0.25, 0.12, 0.05);
    // ready to say it, even if it never does
    to("#s05-u2", { scaleX: 34 / 112 }, { scaleX: 1.58 }, w("ready"), 0.9, "power3.out");
    to("#s05-u1", { opacity: 0 }, { opacity: 0 }, S, 0.1, "none");
    to("#s05-u3", { opacity: 0 }, { opacity: 0 }, S, 0.1, "none");
    draw("#s05-ring", w("spider"), 0.6, 0.1);
    show("#s05-zero", w("even"), 0.35);
    k.pulseMeter(w("never"), 1.8);
  }`),
  sfx: (ctx) => [
    { name: "seal", at: ctx.word("pattern"), vol: 0.3 },
    { name: "tick", at: ctx.word("shows"), vol: 0.22 },
    { name: "lock", at: ctx.word("ready"), vol: 0.2 },
  ],
};
