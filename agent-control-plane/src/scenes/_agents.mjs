// The four agents side by side (frames 01 and 02): their names, eyes and mouths over the plate.
// The same size, the same ink and the same order, always.

import { AGENTS } from "../../assets/plates/src/geo.mjs";
import { HERO } from "../../assets/plates/src/agents-geo.mjs";
import { A } from "../../assets/plates/src/figures.mjs";
import { KINDS } from "./_map.mjs";

const px = (i, x) => HERO.xs[i] + HERO.s * x, py = (y) => HERO.y + HERO.s * y;
export const agentX = HERO.cx;
export const mouthAt = (i) => [px(i, A.mouth[0]), py(A.mouth[1])];

export const agentsCss = (sc) => `
${sc} .row { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} svg.over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; }
${sc} .an { position: absolute; top: ${py(A.plate[1])}px; width: ${A.plate[2] * HERO.s}px; height: ${A.plate[3] * HERO.s}px; display: flex; align-items: center; justify-content: center; font: var(--display-w) 37px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .eye { fill: var(--link); }
${sc} .halo { fill: color-mix(in oklab, var(--link) 18%, transparent); }
${sc} .mouth circle, ${sc} .mouth rect, ${sc} .mouth polygon { stroke: var(--link); stroke-width: 4; stroke-linejoin: round; stroke-dasharray: 100 110; }
`;

export const namesOnAgents = (p) => AGENTS.map((a, i) => `<div class="an" id="${p}-an${i}" style="left:${px(i, A.plate[0])}px">${a}</div>`).join("");
/** Light in the eyes: an agent that is running. */
export const eyesHtml = (p) => `<svg class="over">${AGENTS.map((_, i) => `<g id="${p}-eyes${i}">${A.eyes.map(([x, y]) => `<circle class="halo" cx="${px(i, x)}" cy="${py(y)}" r="${A.eye * HERO.s}"/><circle class="eye" cx="${px(i, x)}" cy="${py(y)}" r="10.5"/>`).join("")}</g>`).join("")}</svg>`;
/** The way each one wants to be asked, ringed in the accent. */
export const mouthsHtml = (p) => `<svg class="over mouth">${AGENTS.map((_, i) => `<g id="${p}-mouth${i}">${KINDS[i](...mouthAt(i), A.mr * HERO.s + 7)}</g>`).join("")}</svg>`;
