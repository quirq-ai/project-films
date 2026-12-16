// 02  The front swings open. The question climbs the shaft, the answer comes out on top, and one
// floor, enlarged, is only dials and numbers with empty label holders.
import { act, ov, STRIP, tower, TOWER, worldCss, yd } from "./_world.mjs";
import { ORIGINS, rack, rackCss, REST } from "./_rack.mjs";

const s = "#s02", cx = 308;
const CONF = JSON.stringify({ REST, ORIGINS });
export default {
  id: "02",
  css: `
${worldCss(s)}
${rackCss(s)}
${s} #s02-mouth { position: absolute; left: ${STRIP.x}px; top: ${STRIP.y - 10}px; width: 1200px; height: 76px; overflow: hidden; }
${s} #s02-strip { left: 0; top: 10px; width: 984px; padding: 0 0 2px 20px; }
${s} #s02-band { position: absolute; left: ${TOWER.in0}px; top: ${yd(0) - 20}px; width: ${TOWER.in1 - TOWER.in0}px; height: 21px; background: var(--link); opacity: .2; }
${s} #s02-climb { stroke: var(--link); stroke-width: 7; }
${s} .lab { text-align: right; }
${s} #s02-f .L-main, ${s} #s02-f .L-det, ${s} #s02-f .L-con { display: none; }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE AI AS A TOWER: 25 FLOORS FOR THE 25 LAYERS READ IN THE PAPER, JULY 2026")}
${ov("s02-wedge", `<path class="c" d="M486,410L600,338"/><path class="c" d="M486,434L600,782"/>`)}
${rack(ctx, { id: "s02-rack" })}
${tower(ctx, { id: "s02-t", sign: ["8", "8"] })}
<div id="s02-band"></div>
${ov("s02-line", `<path id="s02-climb" d="M524,823H${cx}V214"/>`)}
<div class="pl tw" id="s02-f">${ctx.plate("facade")}</div>
<div id="s02-mouth"><div class="strip" id="s02-strip">Fact: The number of legs on the animal that spins webs is</div></div>
<div class="lab k" id="s02-ex" style="right:120px;top:808px">A FEW OF ONE LAYER’S NUMBERS · EXAMPLE VALUES</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.1, 0.4);
    // the front swings open
    to("#s02-f .K", { scaleX: 1, skewY: 0, opacity: 1 }, { scaleX: 0.02, skewY: -7 }, w("open"), 0.95, "power2.inOut", { svgOrigin: "-30 450" });
    then("#s02-f .K", { opacity: 1 }, { opacity: 0 }, w("open") + 0.85, 0.12, "none");
    hide("#s02-t-n0", w("open") + 0.1, 0.25);
    // one floor, enlarged
    draw("#s02-wedge", S + 0.35, 0.8, 0.1);
    k.drawPlate($("#s02-rack .plate-svg"), S + 0.1, 3.6, { mainSpread: 0.24, detSpread: 0.3 });
    show("#s02-rack .plate-svg .sheet", S + 0.3, 0.8);
    show("#s02-rack .pts", S + 1.5, 0.5);
    // the question climbs, floor by floor, and turns every dial as it passes
    const t0 = w("climbs"), t1 = w("top"), past = t0 + 0.75 + (t1 - t0 - 0.75) * 0.67;
    to("#s02-strip", { x: 0 }, { x: -1010 }, t0 - 0.3, t1 - t0, "power1.in");
    k.draw($$("#s02-climb"), t0, t1 - t0 + 0.1, 0, "none");
    to("#s02-band", { opacity: 0 }, { opacity: 0.2 }, t0 + 0.7, 0.15, "none");
    to("#s02-band", { y: 0 }, { y: -600 }, t0 + 0.75, t1 - t0 - 0.75, "steps(25)");
    then("#s02-band", { opacity: 0.2 }, { opacity: 0 }, t1, 0.3, "none");
    C.REST.forEach((v, i) => to("#s02-rack-p" + i, { rotation: -62 }, { rotation: v }, past - 0.25 + (i % 6) * 0.06, 1.1, "elastic.out(1, 0.55)", { svgOrigin: C.ORIGINS[i] }));
    to("#s02-t-n1", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }, t1, 0.5, "back.out(2)");
    // only numbers
    for (let i = 0; i < 12; i++) to("#s02-rack-v" + i, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, w("rows") - 0.25 + Math.floor(i / 6) * 0.42 + (i % 6) * 0.06, 0.3);
    show("#s02-ex", w("rows") + 0.5, 0.4);
    // and no labels
    draw("#s02-rack .K-holders", w("no") - 0.05, 0.35, 0.5, "power2.out");
  }`),
  sfx: (ctx) => [
    { name: "page", at: ctx.word("open"), vol: 0.3 },
    { name: "tick", at: ctx.word("top"), vol: 0.35 },
  ],
};
