// The account on its seventeen wheels (10, 11): the digits, and the cart that rides the rail with the
// last of them. The wheels and the rail are a plate (assets/plates/src/wheels.mjs).
import { WHEEL, RAIL, SAFE, railX } from "../../assets/plates/src/stage-geo.mjs";
export { WHEEL, RAIL, SAFE, railX };

const DIGITS = "12345678901234567";
export const wheelBox = (i) => ({ x: WHEEL.x + i * WHEEL.pitch, y: WHEEL.top, w: WHEEL.w, h: WHEEL.h });
export const wheelsCss = (r) => `
${r} .plate-wheels .F { fill: var(--surface); } ${r} .plate-strongbox .F { fill: var(--surface); } ${r} .plate-strongbox .L-lbl { color: var(--ink); }
${r} .wh { position: absolute; top: ${WHEEL.top + 2}px; width: ${WHEEL.w}px; height: ${WHEEL.h - 4}px; overflow: hidden; }
${r} .wh b { position: absolute; left: 0; right: 0; top: 0; text-align: center; font: 600 56px/${WHEEL.h - 4}px "JetBrains Mono", monospace; color: var(--ink); }
${r} .wh.last b { color: var(--link); }
${r} .cart { position: absolute; left: 0; top: 0; width: 68px; height: 56px; margin-left: -34px; }
${r} .cart svg { position: absolute; left: 0; top: 0; width: 68px; height: 74px; overflow: visible; fill: var(--surface); stroke: var(--link); stroke-width: 3; stroke-linejoin: round; }
${r} .cart b { position: absolute; left: 0; right: 0; top: 0; text-align: center; font: 700 44px/54px "JetBrains Mono", monospace; color: var(--link); }
${r} .mk { position: absolute; top: ${RAIL.b + 3}px; width: 160px; margin-left: -80px; text-align: center; font: 500 28px/30px "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
${r} .mk b { font-weight: 700; color: var(--ink); }
`;
/** One digit in each wheel, ids w0 to w16; the last wheel also holds the 8 that comes after the 7 (id next). */
export const digits = (p, lastHot) => [...DIGITS].map((d, i) => `<div class="wh${i === 16 && lastHot ? " last" : ""}" style="left:${wheelBox(i).x}px"><b id="${p}-w${i}">${d}</b>${i === 16 ? `<b id="${p}-next" style="opacity:0">8</b>` : ""}</div>`).join("");
/** The 7 on a cart with one tooth. It stands at (x, y): the middle of its foot. */
export const cart = (p) => `<div class="cart" id="${p}-cart" data-layout-ignore><svg viewBox="0 0 68 74"><path d="M6 2H62Q66 2 66 6V52Q66 56 62 56H47L43 ${56 + RAIL.deep - 1}H25L21 56H6Q2 56 2 52V6Q2 2 6 2Z"/></svg><b id="${p}-c7">7</b><b id="${p}-c8" style="opacity:0">8</b></div>`;
/** The names under the notches: ids m566, m568, m570. */
export const marks = (p) => [566, 568, 570].map((n) => `<div class="mk" id="${p}-m${n}" style="left:${railX(n)}px">...${String(n).slice(0, 2)}<b>${String(n).slice(2)}</b></div>`).join("");
