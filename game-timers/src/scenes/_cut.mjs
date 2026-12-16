// The hill cut open: frame 02 looks for the thing that must be counting, frame 17 finds nothing there.
// The castle stands at CUT.k of its size, and the rock moves with it, so the camera can go down.
import { CUT } from "../../assets/plates/src/castle-geo.mjs";
import { castle, glass } from "./_stage.mjs";

export const DZ = { x: CUT.vault.x, k: 0.735 };
DZ.y = CUT.vault.floor - 214 * DZ.k;

export const cutCss = (sc) => `
${sc} .mv { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
${sc} .block { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; clip-path: inset(0 582px 116px 108px); }
${sc} .ghost text { font: var(--display-w) 208px/1 var(--display); fill: none; stroke: var(--ink); stroke-width: 2; stroke-dasharray: 8 6; }
`;
/** The ghost digits: every figure in its own place. Their top left corner is (x, y). */
export const ghost = (id, x, y) => {
  let at = x;
  return `<svg class="ov ghost" id="${id}" viewBox="0 0 1600 1000">${[..."7:59:50"].map((c) => { const w = c === ":" ? 48 : 99, m = at + w / 2; at += w; return `<text x="${m}" y="${y + 158}" text-anchor="middle">${c}</text>`; }).join("")}</svg>`;
};
export const cut = (ctx, p, { tower = "work" } = {}) => `<div class="block"><div class="mv" id="${p}-rock" data-x="${CUT.x}" data-y="${CUT.y}" data-k="${CUT.k}"><div class="st">${ctx.plate("rock")}<svg class="ov" viewBox="0 0 1600 1000"><g id="${p}-hgw">${glass(`${p}-hg`, DZ.x, DZ.y, DZ.k, { dashed: true })}</g></svg></div></div></div>
<div class="st"><div class="mv" id="${p}-cam">${castle(ctx, `${p}-cs`, { tower })}</div></div>`;
