// What frames 17 and 18 share: the question put to a terminal, with the lab's own answers
// (lab/out.txt, 7), beside the place where the strip hung. In 17 that place is empty above the
// torn stub; in 18 the zip unfolds back into it.

import { P } from "./_paper.mjs";
import { AT } from "./_shore.mjs";

export const CARD = { x: 648, y: 158, w: 1064, line: 58, fs: 34, tx: 692, top: 234 };
export const GAP = 5 * P.h; // the height of what was torn off
export const SLOT = { x: AT.x + 30, y: AT.y + 3 * P.h + 2, w: P.w - 60, h: P.line - 4 }; // where 02:13 lamp hung
export const row = (i) => CARD.top + i * CARD.line;

export const proofCss = (sc) => `
${sc} .card { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .bar { stroke: var(--line); stroke-width: 2; }
${sc} .ov text.tl { font-size: ${CARD.fs}px; font-weight: 500; white-space: pre; }
${sc} .ov text.tl.p { fill: var(--link); font-weight: 700; }
${sc} .ov text.tl.o { fill: var(--ink2); }
${sc} .ov text.hd { font-size: 20px; font-weight: 600; letter-spacing: 4px; fill: var(--muted); }
${sc} .hit { fill: color-mix(in oklab, var(--link) 17%, var(--surface)); stroke: none; }
${sc} .ov text.tm { font-size: 24px; font-weight: 600; }
${sc} .ov text.an { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 44px; fill: var(--link); }
${sc} .ov text.an.q { fill: var(--ink2); }
${sc} .ld { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 100 110; }
`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** One line of the terminal: a prompt and its command, or a line of output. */
export const cmd = (id, i, text, typed = false) => `<g id="${id}"><text class="tl p" x="${CARD.tx}" y="${row(i)}">$</text><text class="tl" id="${id}-t" x="${CARD.tx + 2 * CARD.fs * 0.6}" y="${row(i)}"${typed ? ` data-text="${esc(text)}"` : ""}>${esc(text)}</text></g>`;
export const says = (id, i, text) => `<g id="${id}"><rect class="hit" id="${id}-h" x="${CARD.tx - 12}" y="${row(i) - 37}" width="${text.length * CARD.fs * 0.6 + 24}" height="50" rx="4"/><text class="tl o" id="${id}-t" x="${CARD.tx}" y="${row(i)}">${esc(text)}</text></g>`;
export const card = (id, h) => `<g id="${id}"><rect class="card" x="${CARD.x}" y="${CARD.y}" width="${CARD.w}" height="${h}" rx="12"/></g>`;
