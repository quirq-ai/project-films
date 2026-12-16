// Plato's cave (11, 12): the plate, the word's shadow beside the violin's, the labels, and the
// stage a camera moves. Plate point (x, y) is at screen 120 + tx + 1.05 s x, 90 + ty + 1.05 s y.
import { PALETTE } from "../film.mjs";
import { WORD, wall } from "../../assets/plates/src/cave.mjs";
import { WIDE, box, thingCss } from "./_parts.mjs";

const rgb = (c) => `rgb(${c.join(",")})`;
/** The colours of the day, for paper and daylight inside the night chapter. */
export const DAY = Object.entries(PALETTE.day).filter(([, c]) => Array.isArray(c) && c.length === 3).map(([k, c]) => `--${k}:${rgb(c)}`).join(";") + `;--con:rgba(28,27,24,.3);--line:rgba(28,27,24,.13)`;
// lettering lies on the wall: it leans as the wall's courses do at that height
const slope = (v) => 0.2245 - 0.602 * v;
const onWall = (u, v, t, cls, size, extra = "") => { const [x, y] = wall(u, v); return `<text class="${cls}" font-size="${size}" text-anchor="middle" transform="matrix(1 ${slope(v).toFixed(4)} 0 1 ${x.toFixed(1)} ${y.toFixed(1)})" ${extra}>${t}</text>`; };

export const caveCss = (sc) => `${thingCss(sc)}
${sc} .win { position: absolute; inset: 0; clip-path: inset(205px 45px 189px 0); }
${sc} .stage { position: absolute; ${box(WIDE)}; transform-origin: 0 0; }
${sc} .stage > svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
${sc} .K { color: var(--ink); }
${sc} .lit { fill: color-mix(in oklab, var(--ink) 66%, var(--bg)); }
${sc} .shadow, ${sc} .dark { fill: var(--bg); }
${sc} .joints { color: var(--bg); opacity: .3; }
${sc} .cloth { fill: var(--bg); }
${sc} .K-mouth { ${DAY}; color: var(--ink); }
${sc} .K-mouth .day, ${sc} .K-mouth .stone, ${sc} .K-mouth .sun { fill: var(--bg); }
${sc} .K-back, ${sc} .K-backmore { color: var(--link); }
${sc} .K-light, ${sc} .K-lightw { color: var(--con); }
${sc} .wl { font-family: var(--display); fill: var(--bg); }
${sc} .ll { font-family: "JetBrains Mono", monospace; font-weight: 500; letter-spacing: 2px; fill: var(--bg); }
${sc} .day { ${DAY}; }
${sc} .dl { font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: 18px; letter-spacing: 2px; fill: rgb(${PALETTE.day.ink.join(",")}); }
`;
export const caveStage = (ctx, id) => `<div class="win" id="${id}-win"><div class="stage" id="${id}-stage">${ctx.plate("cave")}
<svg viewBox="0 0 1600 1000"><g id="${id}-word">${onWall((WORD.u0 + WORD.u1) / 2, 0.555, "violin", "wl", 88)}</g>
<g id="${id}-l1">${onWall(0.235, 0.885, "THE PICTURE", "ll", 18)}</g><g id="${id}-l2">${onWall((WORD.u0 + WORD.u1) / 2, 0.71, "THE WORDS", "ll", 18)}</g>
<g id="${id}-l3"><text class="dl" x="1524" y="424">THE VIOLIN</text><text class="dl" x="1524" y="448">ITSELF</text></g></svg></div></div>`;
