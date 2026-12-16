// 06 · Twelve hundred jobs for machines. Seven kinds of computer, then the middle shelf's rack pulled
// out in full: all 1,226 jobs of the file, in the file's order, one mark for each. The ones the fix
// has to pass light up where they are: 28 of them, and 4 of Google's own in a closed rack. Frame 14
// shows the same marks in the same places.

import { act } from "./_act.mjs";
import { AT, fixSheet, LIT, STRIP, strip, TR, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const KINDS = ["Windows", "Mac", "Linux", "Android", "ChromeOS", "Fuchsia", "iOS"];
const M = { x: 1060, y: 214, w: 749 };
const rackL = AT.x + TR.rx + 18, rackR = AT.x + TR.w - 18, rackB = AT.y + TR.h - 2;
const END = STRIP.x + STRIP.cols * STRIP.px - 2;
const OWN = { x: 1754, y: STRIP.y, pitch: 27 };
export default {
  id: "06",
  css: `${trunkCss("#s06")}
#s06 .mc { position: absolute; left: ${M.x}px; top: ${M.y}px; width: ${M.w}px; height: 140px; }
#s06 .kind { position: absolute; top: ${M.y + 152}px; width: 107px; text-align: center; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s06 .ray { stroke: color-mix(in oklab, var(--ink) 40%, var(--bg)); stroke-width: 1.5; }
#s06 #s06-all { left: ${M.x - 6}px; top: 438px; font-size: 190px; }
#s06 #s06-must { left: 1540px; top: 438px; font-size: 190px; color: var(--link); }
#s06 #s06-allt { left: ${M.x}px; top: 634px; font-size: 36px; }
#s06 #s06-mustt { left: 1544px; top: 634px; font-size: 36px; color: var(--link); }
#s06 .key { top: ${STRIP.y - 38}px; font-size: 16.5px; }
#s06 .own { position: absolute; left: ${OWN.x - 9}px; top: ${OWN.y - 8}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; }
#s06 .own .lit { fill: var(--link); stroke: none; }
`,
  html(ctx) {
    return `${ctx.fig(5, "JOBS FOR MACHINES")}
<svg class="wire"><path pathLength="100" class="ray" d="M${rackL} ${rackB}L${STRIP.x} ${STRIP.y - 8}"/><path pathLength="100" class="ray" d="M${rackR} ${rackB}L${END} ${STRIP.y - 8}"/></svg>
${trunk(ctx, "s06", { tag: "MAIN", n: 30, rings: ["list", "jobs"] })}
<div class="mc">${ctx.plate("machines")}</div>
${KINDS.map((x, i) => `<div class="kind" id="s06-k${i}" style="left:${M.x + i * 107}px">${x}</div>`).join("")}
<div class="num" id="s06-all" data-layout-allow-overlap>1,226</div><div class="say" id="s06-allt" data-layout-allow-overlap>jobs, all in files</div>
<div class="num" id="s06-must" data-layout-allow-overlap>32</div><div class="say" id="s06-mustt" data-layout-allow-overlap>for this fix</div>
<div class="lab key" id="s06-key" style="left:${STRIP.x + 190}px">ONE MARK, ONE JOB</div>
${strip("s06", { lit: true })}
<svg class="own" id="s06-own" viewBox="0 0 66 124" width="66" height="124"><rect class="pf" x="1" y="1" width="64" height="122" rx="5"/>${[0, 1, 2, 3].map((i) => `<path class="lit" id="s06-o${i}" d="M28 ${13 + i * OWN.pitch}h10v17h-10z"/>`).join("")}</svg>
<div class="lab key" id="s06-ownt" style="right:${1920 - 1811}px;top:${STRIP.y - 46}px">4 ARE GOOGLE'S OWN</div>
${fixSheet("s06-fix", { x: WAIT.x, y: WAIT.jobs })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, mid, line, fig, $, $$, G }) => {
    fig();
    // the fix moves down a shelf
    tw("#s06-fix", { y: G.up }, { y: 0 }, S + 0.1, 0.75, "power3.inOut");
    gone("#s06-rg-list", S + 0.1, 0.3);
    tw("#s06-rg-jobs", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1 }, w("files") - 0.15, 0.35, "power2.out", { transformOrigin: "50% 50%" });
    // seven kinds of computer
    k.drawPlate($("#s06 .mc"), S + 0.25, 2.0);
    const c = w("every") - 0.35;
    for (let i = 0; i < 7; i++) rise("#s06-k" + i, c + i * 0.13, 12, 0.45);
    // the rack, pulled out
    const o = w("over") - 0.2;
    line(".ray", w("jobs") - 0.1, 0.6);
    tw("#s06-strip", { clipPath: "inset(-4px 100% -4px 0%)" }, { clipPath: "inset(-4px -1% -4px 0%)" }, o, 1.5, "power1.inOut");
    show("#s06-key", o + 0.2, 0.4);
    tw("#s06-all", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, o, 0.5, "power3.out");
    k.countUp($("#s06-all"), o, 1.5, 0, 1226);
    rise("#s06-allt", w("hundred") - 0.05, 12);
    // thirty-two of them
    const t = w("pass") - 0.1;
    G.order.forEach((j, i) => tw("#s06-lit" + j, { opacity: 0, scale: 2.6 }, { opacity: 1, scale: 1 }, t + i * 0.034, 0.32, "power2.out", mid));
    tw("#s06-own", { opacity: 0, x: 20 }, { opacity: 1, x: 0 }, t + 0.45, 0.4);
    for (let i = 0; i < 4; i++) tw("#s06-o" + i, { opacity: 0 }, { opacity: 1 }, t + 0.95 + i * 0.06, 0.2, "none");
    show("#s06-ownt", t + 0.9, 0.4);
    tw("#s06-must", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, t, 0.5, "power3.out");
    k.countUp($("#s06-must"), t, 1.1, 0, 32);
    rise("#s06-mustt", t + 0.4, 12);
  }, { up: WAIT.list - WAIT.jobs, order: LIT.map((_, i) => i).sort((a, b) => ((a * 11) % 28) - ((b * 11) % 28)) }),
  sfx(ctx) {
    const o = ctx.word("over") - 0.2, t = ctx.word("pass") - 0.1;
    return [
      { name: "page", at: ctx.word("people") - 0.3, vol: 0.12 },
      ...Array.from({ length: 7 }, (_, i) => ({ name: "tick", at: o + i * 0.2, vol: 0.06 + 0.008 * i })),
      ...Array.from({ length: 8 }, (_, i) => ({ name: "tick", at: t + i * 0.12, vol: 0.12 })),
    ];
  },
};
