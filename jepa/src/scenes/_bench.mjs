// The bench of frames 06, 07 and 09: two photos of the same cup, two machines, two lists that meet
// in the middle. Left, the helper sees the whole photo; right, the machine sees it with the card on.
// 06 stands close to the left half, 07 steps back to the whole bench (one camera move).
// The eight numbers are the lab's (lab/more.json, version "copy", seed 0): what was written about a
// picture with the cup at place 12, and what was guessed for it from the two pictures before.

import { CARD, cupCard, kitCss, list, machine, print } from "./_kit.mjs";
import { MORE } from "./_toy.mjs";

export const KEY = MORE.arms.copy.key, SAID = MORE.arms.copy.said, ERR = MORE.arms.copy.err;
const CY = 440, u = 8.6, w = 220, k = w / 400;
export const B = {
  u, CY,
  PL: { x: 124, y: CY - 16 * u }, PR: { x: 1920 - 124 - 32 * u, y: CY - 16 * u },
  ML: { x: 496, y: CY - 188 * k, w }, MR: { x: 1920 - 496 - w, y: CY - 188 * k, w, flip: true },
  LL: { x: 752, y: 303, w: 170, h: 274 }, LR: { x: 998, y: 303, w: 170, h: 274 },
  eyeL: [496 + 33 * k, CY], eyeR: [1920 - 496 - 33 * k, CY],
};
// the camera: close on the left half, and back
export const NEAR = { s: 1.72, x: 960 - 519.5 * 1.72, y: 516 - CY * 1.72 };

export const benchCss = (s) => `${kitCss(s)}
${s} .bn { position: absolute; inset: 0; transform-origin: 0 0; }
${s} .bn .lab { font-size: 17px; letter-spacing: 3.6px; }
${s} .cone { fill: color-mix(in oklab, var(--link) 12%, transparent); stroke: none; }
${s} .ray { stroke: var(--link); stroke-width: 1.7; fill: none; stroke-dasharray: 100 110; }
${s} .out { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; }
${s} .go { stroke: var(--ink2); stroke-width: 2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
`;
const svg = (inner) => `<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;

/** The left half: the whole photo, the helper, the list it writes. */
export const leftHtml = (p) => {
  const { PL, ML, LL, eyeL: [ex, ey] } = B, r = PL.x + 32 * u + 6, t = PL.y - 6, b = PL.y + 32 * u + 6;
  return `${print({ id: `${p}-PL`, ...PL, u, lod: 1, sw: 1.75 })}
${svg(`<path class="cone" id="${p}-coL" d="M${ex},${ey}L${r},${t}V${b}Z"/><path class="ray" id="${p}-rL1" pathLength="100" d="M${ex},${ey}L${r},${t}"/><path class="ray" id="${p}-rL2" pathLength="100" d="M${ex},${ey}L${r},${b}"/><path class="go" id="${p}-goL" pathLength="100" d="M712 ${CY}H744M736 ${CY - 6}L744 ${CY}L736 ${CY + 6}"/>`)}
${machine({ id: `${p}-ML`, ...ML, sw: 1.75, draw: true })}
<div class="lab ctr" id="${p}-tL" style="left:${ML.x - 20}px;width:${w + 40}px;top:340px">THE HELPER</div>
${list({ id: `${p}-LL`, ...LL, v: KEY, d: 2, fs: 25 })}`;
};
/** The right half, mirrored: the covered photo, the machine, the list it guesses. */
export const rightHtml = (p) => {
  const { PR, MR, LR, eyeR: [ex, ey] } = B, l = PR.x - 6, t = PR.y - 6, b = PR.y + 32 * u + 6;
  return `${print({ id: `${p}-PR`, ...PR, u, lod: 1, sw: 1.75, over: "" })}
${svg(`<path class="cone" id="${p}-coR" d="M${ex},${ey}L${l},${t}V${b}Z"/><path class="ray" id="${p}-rR1" pathLength="100" d="M${ex},${ey}L${l},${t}"/><path class="ray" id="${p}-rR2" pathLength="100" d="M${ex},${ey}L${l},${b}"/><path class="go" id="${p}-goR" pathLength="100" d="M1208 ${CY}H1176M1184 ${CY - 6}L1176 ${CY}L1184 ${CY + 6}"/>`)}
${cupCard({ id: `${p}-cR`, ...PR, u })}
${machine({ id: `${p}-MR`, ...MR, sw: 1.75, draw: true })}
<div class="lab ctr" id="${p}-tR" style="left:${MR.x - 20}px;width:${w + 40}px;top:340px">THE MACHINE</div>
${list({ id: `${p}-LR`, ...LR, v: SAID, d: 2, fs: 25 })}`;
};
export const hidden = { x: B.PL.x + CARD.x * u, y: B.PL.y + CARD.y * u, w: CARD.w * u, h: CARD.h * u };
export const benchSvg = svg;
