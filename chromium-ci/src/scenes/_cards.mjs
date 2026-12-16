// The cursor's tests as index cards, in the order of their file (frame_caret_test.cc): eight of them
// before the fix, and a gap in the fifth place, where its own test goes. Frames 17 and 18.

export const CW = 180, CH = 154, CX = (i) => 120 + i * 188.75, CY = 716, GAP = 4;
export const CARDS = ["after typing", "when the focus moves away", "moving by keyboard", "boxes you can only read", "", "blinking as normal", "blinking switched off", "set to stay on", "switched while running"];
const body = `M4 19V${CH - 8}a5 5 0 0 0 5 5H${CW - 9}a5 5 0 0 0 5 -5V19a5 5 0 0 0 -5 -5H82l-8 -12H22l-8 12H9a5 5 0 0 0 -5 5z`;
const card = (id, i, text, cls = "") => `<div class="cd ${cls}" id="${id}" style="left:${CX(i)}px;top:${CY}px"><svg viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}"><path class="pf" d="${body}"/><path class="r" d="M16 34H${CW - 16}"/></svg><span data-layout-allow-overlap>${text}</span></div>`;
export const cards = (p) => CARDS.map((t, i) => (i === GAP ? `<div class="cd gap" id="${p}-gap" style="left:${CX(i)}px;top:${CY}px"><svg viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}"><path class="d" d="${body}"/><path class="d" d="M26 62H${CW - 26}V108H26Z"/></svg></div><div class="cd gap hot" id="${p}-gap2" style="left:${CX(i)}px;top:${CY}px"><svg viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}"><path class="d" d="${body}"/><path class="d" d="M26 62H${CW - 26}V108H26Z"/></svg></div>` : card(`${p}-c${i}`, i, t))).join("");
export const limeCard = (id, text) => card(id, GAP, text, "lime");
/** A tick for each of the nine, at the card's lower right corner. */
export const ticks = (p) => CARDS.map((_, i) => `<svg class="tck" id="${p}-k${i}" style="left:${CX(i) + CW - 40}px;top:${CY + CH - 42}px" viewBox="-20 -20 40 40" width="36" height="36"><circle r="17"/><path d="M-8 0L-2 7L9 -7"/></svg>`).join("");
export const cardsHead = (id, text) => `<div class="lab cdh" id="${id}">${text}</div>`;
export const cardsCss = (sc) => `
${sc} .cd { position: absolute; width: ${CW}px; height: ${CH}px; transform-origin: 50% 100%; }
${sc} .cd svg { position: absolute; inset: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
${sc} .cd .r { stroke-width: 1.2; opacity: .5; }
${sc} .cd span { position: absolute; left: 14px; right: 10px; top: 45px; font: italic var(--serif-w) 27px/1.1 var(--serif); color: var(--ink); text-align: left; }
${sc} .cd .d { stroke-dasharray: 8 8; opacity: .55; }
${sc} .cd.hot .d { stroke: var(--link); opacity: 1; stroke-width: 3.4; }
${sc} .cd.lime .pf { fill: var(--fix); stroke: var(--fix-ink); }
${sc} .cd.lime .r { stroke: var(--fix-ink); }
${sc} .cd.lime span { color: var(--fix-ink); }
${sc} .tck { position: absolute; overflow: visible; fill: none; }
${sc} .tck circle { fill: var(--link); stroke: none; }
${sc} .tck path { stroke: var(--bg); stroke-width: 4.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .cdh { left: 120px; top: 686px; }
`;
