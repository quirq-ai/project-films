// The strip of the 123 pass runs, as frame 10 draws it: tall where the run changed sum.
import { RUNS } from "./_lab.mjs";
export const ST = { x0: 120, w: 1680 / RUNS.length, y: 250 };
export const tx = (n) => +(ST.x0 + (n - 0.5) * ST.w).toFixed(2);
export const stripCss = (sc) => `
${sc} .st { stroke: var(--ink); stroke-width: 5; stroke-linecap: butt; }
${sc} .st .none { opacity: .28; }
${sc} .st .here { stroke: var(--link); stroke-width: 9; }
${sc} .mk { position: absolute; left: -9px; top: ${ST.y + 5}px; border: 9px solid transparent; border-top: 0; border-bottom: 14px solid var(--link); }
${sc} .lb { position: absolute; right: 16px; top: ${ST.y + 3}px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
${sc} .lb b { font-weight: 700; color: var(--link); }
`;
export const stripSvg = (p, here) => `<g class="st" id="${p}-st">${RUNS.map((r) => `<path class="${r.n === here ? "here" : r.steps === null ? "none" : "did"}" d="M${tx(r.n)} ${ST.y}v${r.steps === null ? -13 : -36}"/>`).join("")}</g>`;
