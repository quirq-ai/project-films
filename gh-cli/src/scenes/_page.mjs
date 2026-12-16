// The pull request as a page, large: the film's first picture (01) and its last (18). Three
// lines on it wait for an answer from the first minute to the end: who made it, who carried the
// work, who asked. The same paper, pin, drawing and number as the notice on GitHub's board.

import { heronArt } from "./_world.mjs";

export const PAGE = { w: 900, h: 470 };
const ROWS = [["made", "MADE BY", 266], ["carried", "CARRIED BY", 342], ["asked", "ASKED BY", 418]];

export const pageCss = (sc) => `
${sc} .page { position: absolute; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 30px 40px rgba(28,27,24,.16)); }
${sc} .page text { stroke: none; fill: var(--ink); }
${sc} .page .mu { fill: var(--muted); }
${sc} .page .li { fill: var(--link); }
${sc} .page .mono { font-family: "JetBrains Mono", monospace; }
${sc} .page .disp { font-family: var(--display); font-weight: var(--display-w); }
${sc} .page .sheet { fill: var(--surface); }
${sc} .page .hr { overflow: hidden; }
${sc} .page .pg { fill: #fbf8ef; }
${sc} .page .rule { stroke: var(--ink2); stroke-width: 1.8; }
${sc} .page .ink { stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
`;

/** x, y, w place it; answers: { made, carried, asked } are written over their lines when given;
 *  ink: the lines a scene underlines on a word (ids <p>-u-<key>). */
export const page = (p, { x, y, w, leg = 238, answers = {}, ink = [] }) => `<svg class="page" id="${p}-page" style="left:${x}px;top:${y}px;width:${w}px;height:${(w * PAGE.h) / PAGE.w}px" viewBox="0 0 ${PAGE.w} ${PAGE.h}">
<rect class="sheet" width="900" height="470" rx="3"/>${heronArt({ x: 36, y: 46, w: 284, leg, bold: 1 })}
<text class="mono mu" x="364" y="78" font-size="19" letter-spacing="4" data-layout-allow-overlap>PULL REQUEST</text><text class="disp" x="862" y="150" text-anchor="end" font-size="148">7</text>
<text class="disp" x="360" y="146" font-size="72">Add the heron</text><text class="mono" x="364" y="190" font-size="22"><tspan class="li" fill="var(--link)" font-weight="600">heron</tspan><tspan class="mu" fill="var(--muted)"> into main</tspan></text>
${ROWS.map(([k, label, b]) => `<text class="mono" x="364" y="${b}" font-size="18.5" font-weight="500" letter-spacing="3">${label}</text><path class="rule" d="M540 ${b + 9}H862"/>${ink.includes(k) ? `<path class="ink" pathLength="100" id="${p}-u-${k}" d="M540 ${b + 9}H862"/>` : ""}${answers[k] ? `<text class="disp li" id="${p}-${k}" x="548" y="${b - 7}" font-size="58">${answers[k]}</text>` : ""}`).join("")}
<circle cx="450" cy="3" r="11" fill="var(--surface)"/><circle cx="450" cy="3" r="3.4"/></svg>`;
