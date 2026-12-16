// What frames 14 to 16 share: a rack with two places, the question above it, and the two cards,
// old and new. All three frames keep one layout, so that only the cards move.

import { card, only, REMARK, CHANGE } from "./_parts.mjs";
import { RACK, CARD, WAIT } from "../../assets/plates/src/rack-geo.mjs";

export const ASK = "Can the client phone me at nine on Thursday?";
/** Where a card stands in first and in second place, and the step from the waiting row to there. */
export const PLACE = RACK.rows.map((y) => [RACK.card, y]);
export const step = (who, place) => [PLACE[place - 1][0] - WAIT[who][0], PLACE[place - 1][1] - WAIT[who][1]];

export const rack = (ctx, p) => `<div class="sheet" id="${p}-rack">${only(ctx, "rack", ["big"])}</div>
<svg class="ov" viewBox="0 0 1920 1080">${PLACE.map(([x, y], i) => `<path class="slot" id="${p}-slot${i + 1}" d="M${x + 1},${y + 1}h${CARD.w - 26}l24,24v${CARD.h - 27}h-${CARD.w - 2}Z"/>`).join("")}</svg>
${PLACE.map(([, y], i) => `<div class="plc" id="${p}-p${i + 1}" style="top:${y + 14}px">${i + 1}</div>`).join("")}`;

/** The two cards, standing at [x, y] each. */
export const pair = (p, old, neu, { oldX = {}, newX = {} } = {}) => `${card({ id: p + "-old", me: true, x: old[0], y: old[1], w: CARD.w, h: CARD.h, date: "2 JUNE 2026", lines: REMARK, size: 28, attr: "data-layout-allow-overlap", ...oldX })}
${card({ id: p + "-new", x: neu[0], y: neu[1], w: CARD.w, h: CARD.h, date: "13 JUNE 2026", lines: CHANGE, size: 28, attr: "data-layout-allow-overlap", ...newX })}`;

export const asked = (p, when) => `<div class="when" id="${p}-when" style="left:1000px;top:224px">${when}</div>
${card({ id: p + "-q", x: 1084, y: 204, w: 606, h: 54, lines: [ASK], size: 27.4 })}`;

/** How like the question a sentence is, beside its card (lab/out.txt, parts 5 and 6). */
export const like = (p, who, v, place, label = "LIKENESS") => `<div class="lik${who === "old" ? " me" : ""}" id="${p}-l${who}" style="top:${PLACE[place - 1][1] + 20}px">${v}<span>${label}</span></div>`;

export const rackCss = (sc) => `
${sc} .plc { position: absolute; left: 1004px; width: 108px; text-align: center; font: var(--display-w) 92px/1 var(--display); color: var(--ink); }
${sc} .slot { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 7; }
${sc} .lik { position: absolute; right: 134px; text-align: right; font: var(--display-w) 58px/1 var(--display); color: var(--ink2); white-space: nowrap; }
${sc} .lik.me { color: var(--link); }
${sc} .lik span { display: block; margin-top: 8px; margin-right: -1.8px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--muted); }
${sc} .when { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`;
