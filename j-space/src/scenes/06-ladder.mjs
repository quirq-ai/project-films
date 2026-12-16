// 06  Our question, read. A ladder to the paper's true scale of depth, with the card that came
// out on top at 67, 83 and 88, and the answer at the very top.
import { act, card, ov, STRIP, tower, worldCss, yd } from "./_world.mjs";

const s = "#s06";
const y = (d) => 772 - 14 * (d - 63);
const RUNGS = [63, 67, 71, 75, 79, 83, 88, 92, 96, 100];
const X0 = 640, X1 = 702;
// the step of the tower a rung stands for, to the rung
const lead = (d) => `<path class="c" d="M486,${yd(d) - 12}L${X0 - 6},${y(d)}"/>`;

export default {
  id: "06",
  css: `
${worldCss(s)}
${s} #s06-strip { left: ${STRIP.x}px; top: ${STRIP.y}px; width: 984px; padding: 0 0 2px 20px; }
${s} .rail { stroke-width: 3.4; }
${s} .rung { stroke-width: 2.6; }
${s} .on { stroke: var(--link); stroke-width: 4.4; }
${s} .arm { stroke-width: 2.2; }
${s} .wait { stroke: var(--con); stroke-width: 2; stroke-dasharray: 9 8 !important; }
${s} .dis.n { font-size: 92px; transform: translateY(-50%); }
${s} #s06-eight { font-size: 128px; transform: translateY(-50%); }
${s} .tw .K-light { opacity: 0; }
`,
  html(ctx) {
    return `${ctx.fig(5, "READ AT THE END OF THE SENTENCE · FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
${ov("s06-leads", lead(67), lead(83), lead(88), lead(100))}
${tower(ctx, { id: "s06-t" })}
<div class="strip" id="s06-strip">Fact: The number of legs on the animal that spins webs is</div>
${ov("s06-ladder", `<path class="rail" d="M${X0},800V226"/><path class="rail" d="M${X1},800V226"/>`, RUNGS.map((d) => `<path class="rung" d="M${X0},${y(d)}H${X1}"/>`))}
<svg class="ov" id="s06-wait" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none">${[[768, 67, 256], [1040, 83, 192], [1390, 88, 192]].map(([x, d, w]) => `<rect class="wait" x="${x}" y="${(y(d) - w * 0.2933).toFixed(1)}" width="${w}" height="${(w * 0.5867).toFixed(1)}" rx="9"/>`).join("")}</svg>
${ov("s06-on", `<path class="on" id="s06-r67" d="M${X0},${y(67)}H768"/>`,
      `<path class="arm" id="s06-r83" d="M${X0},${y(83)}H880M1002,${y(83)}H1040"/>`,
      `<path class="arm" id="s06-r88" d="M${X0},${y(88)}H1232M1352,${y(88)}H1390"/>`,
      `<path class="arm" id="s06-r100" d="M${X0},${y(100)}H1498"/>`)}
${card({ id: "s06-sp", x: 768, y: y(67) - 75, w: 256, word: "spider" })}
${card({ id: "s06-le", x: 1040, y: y(83) - 56, w: 192, word: "legs" })}
${card({ id: "s06-ei", x: 1390, y: y(88) - 56, w: 192, word: "eight" })}
<div class="dis n blue" id="s06-n67" style="left:1050px;top:${y(67)}px">67</div>
<div class="dis n" id="s06-n83" style="left:894px;top:${y(83)}px">83</div>
<div class="dis n" id="s06-n88" style="left:1246px;top:${y(88)}px">88</div>
<div class="dis" id="s06-eight" style="left:1520px;top:${y(100)}px">8</div>
<div class="it" id="s06-two" style="left:1168px;top:${y(67) - 42}px">two thirds<br>of the way up</div>
<div class="lab k" id="s06-deep" style="left:742px;top:290px">DEPTH: 0 IS THE QUESTION, 100 THE ANSWER.<br>25 LAYERS WERE READ. FOUR ARE SHOWN</div>
<div class="lab k" id="s06-top" style="left:1418px;top:674px">THE WORD ON TOP<br>AT EACH DEPTH, NOT<br>SOMETHING IT SAID</div>`;
  },
  motion: act((a, tl, S, T, k) => {
    const { $, w, draw, to, then, show } = a;
    show(".fig", S + 0.05, 0.35);
    to("#s06-strip", { x: 1400 }, { x: 0 }, S + 0.02, 0.65, "power3.out");
    draw("#s06-ladder", S + 0.15, 0.5, 0.8, "power2.out");
    show("#s06-deep", S + 0.7, 0.4);
    show("#s06-wait .wait", S + 0.6, 0.4, 0.12);
    // two thirds of the way up
    const L = a.strokes("#s06-leads");
    k.draw(L.slice(0, 1), w("two"), 0.6, 0, "power2.out");
    show("#s06-t .K-light", w("thirds"), 0.25);
    show("#s06-two", w("thirds"), 0.35);
    to("#s06-n67", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, w("way"), 0.4);
    // one word comes out on top
    draw("#s06-r67", w("comes") - 0.1, 0.6, 0);
    to("#s06-sp", { opacity: 0, x: -150, scale: 0.35 }, { opacity: 1, x: 0, scale: 1 }, w("spider") - 0.28, 0.6, "back.out(1.35)", { transformOrigin: "0% 50%" });
    show("#s06-top", w("spider") + 0.5, 0.4);
    [w("spider"), w("legs"), w("eight")].forEach((t, i) => a.hide(a.$$("#s06-wait .wait").slice(i, i + 1), t - 0.05, 0.2));
    // higher up
    k.draw(L.slice(1, 2), w("Higher"), 0.5, 0, "power2.out");
    draw("#s06-r83", w("up", 1) - 0.1, 0.5, 0);
    to("#s06-n83", { opacity: 0, x: -10 }, { opacity: 1, x: 0 }, w("it's"), 0.3);
    to("#s06-le", { opacity: 0, x: -90, scale: 0.5 }, { opacity: 1, x: 0, scale: 1 }, w("legs") - 0.15, 0.5, "back.out(1.35)", { transformOrigin: "0% 50%" });
    k.draw(L.slice(2, 3), w("and"), 0.35, 0, "power2.out");
    draw("#s06-r88", w("and"), 0.4, 0);
    to("#s06-n88", { opacity: 0, x: -10 }, { opacity: 1, x: 0 }, w("then"), 0.3);
    to("#s06-ei", { opacity: 0, x: -90, scale: 0.5 }, { opacity: 1, x: 0, scale: 1 }, w("eight") - 0.15, 0.5, "back.out(1.35)", { transformOrigin: "0% 50%" });
    k.draw(L.slice(3, 4), w("eight") + 0.15, 0.4, 0, "power2.out");
    draw("#s06-r100", w("eight") + 0.2, 0.55, 0);
    to("#s06-eight", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, w("eight") + 0.6, 0.45, "back.out(1.8)", { transformOrigin: "50% 0%" });
    // the spider was in there, unsaid
    then("#s06-sp", { scale: 1 }, { scale: 1.05 }, w("spider", 1), 0.35, "power2.out", { transformOrigin: "0% 50%" });
    then("#s06-sp", { scale: 1.05 }, { scale: 1 }, w("unsaid") + 0.2, 0.6, "power2.inOut", { transformOrigin: "0% 50%" });
    k.pulseMeter(w("unsaid"), 2.0);
  }),
  sfx: (ctx) => [
    { name: "seal", at: ctx.word("spider"), vol: 0.34 },
    { name: "tick", at: ctx.word("legs"), vol: 0.26 },
    { name: "tick", at: ctx.word("eight"), vol: 0.3 },
  ],
};
