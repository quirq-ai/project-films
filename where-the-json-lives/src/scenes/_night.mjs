// Chapter III: the same office, after hours. The grille in front of the drawers, and the plate on
// the counter that says who owns the program (15 asks, 16, 17 and 19 answer).
import { C, W, wall } from "./_room.mjs";

const X = W.x - 12, R = W.x + W.w + 8, Y = W.top - 4, B = W.floor, H = B - Y, DX = 46.46, DY = 57;
/** The grille: bars crossing in diamonds, with a rail at the bottom. It hangs in a window, so it can come down. */
export const grille = (id) => {
  let bars = "", joints = "";
  const n = Math.round((R - X) / DX), rows = Math.round((H - 18) / DY);
  const r1 = (v) => Math.round(v * 10) / 10, top = B - 18 - rows * DY;
  for (let r = 0; r < rows; r++) for (let c = 0; c < n; c++) {
    const x = X + c * DX, y = top + r * DY;
    bars += `M${r1(x)} ${r1(y)}L${r1(x + DX)} ${r1(y + DY)}M${r1(x + DX)} ${r1(y)}L${r1(x)} ${r1(y + DY)}`;
    joints += `M${r1(x + DX / 2 - 2.4)} ${r1(y + DY / 2)}h4.8`;
  }
  const mid = (X + R) / 2;
  return `<defs><clipPath id="${id}-gc"><rect x="${X}" y="${Y}" width="${R - X}" height="${H}"/></clipPath></defs><g clip-path="url(#${id}-gc)"><g id="${id}-gr"><path stroke-width="1.9" d="${bars}"/><path stroke-width="5" d="${joints}"/><path class="bf" stroke-width="2.4" d="M${X} ${B - 18}H${R}V${B - 1}H${X}Z"/><path class="d2" stroke-width="1.2" d="M${X + 4} ${B - 12}H${R - 4}"/><rect class="sf" x="${mid - 19}" y="${B - 46}" width="38" height="34" rx="5" stroke-width="2.2"/><path stroke-width="3" d="M${mid - 10} ${B - 46}V${B - 55}A10 10 0 0 1 ${mid + 10} ${B - 55}V${B - 46}"/><circle class="dk" cx="${mid}" cy="${B - 31}" r="3.6"/><path stroke-width="2.4" d="M${mid} ${B - 29}V${B - 22}"/></g></g><path class="bf" stroke-width="2.2" d="M${X - 8} ${Y - 10}H${R + 8}V${Y + 10}H${X - 8}Z"/><path class="d2" stroke-width="1.2" d="M${X - 2} ${Y + 4}H${R + 2}"/>`;
};
export const GH = H;
export const nightCss = (sc) => `
${sc} .own { position: absolute; left: ${C.board[0]}px; top: ${C.board[1]}px; width: ${C.board[2]}px; height: ${C.board[3]}px; }
${sc} .own .q { position: absolute; left: 30px; top: 34px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .own .sm { position: absolute; right: 30px; top: 0; height: 146px; width: 620px; display: flex; flex-direction: column; justify-content: center; text-align: right; font: italic var(--serif-w) 27px/1.36 var(--serif); color: var(--ink2); }
${sc} .chip { position: absolute; box-sizing: border-box; height: 46px; padding: 0 20px; border: 2px solid var(--ink); border-radius: 23px; background: var(--bg); font: 500 22px/42px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; text-align: center; justify-content: center; }
${sc} .tab { position: absolute; box-sizing: border-box; height: 37px; padding: 0 20px; border: 2.2px solid var(--ink); border-radius: 6px 6px 0 0; background: var(--bg); font: 600 18px/33px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink); white-space: nowrap; }
${sc} .paper { position: absolute; box-sizing: border-box; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 7px; }
`;
export { wall };
