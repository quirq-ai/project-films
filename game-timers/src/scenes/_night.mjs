// Chapter II, frames 07 and 08: the same stage twice, so that the two answers stand in the same spot.
// Left the server, on the right its day from nine to five, the answer, and your tower.
import { pick, flag } from "./_stage.mjs";
import { NEW } from "../../assets/plates/src/castle-geo.mjs";

export const DAY = { x0: 968, x1: 1796, y: 312 };
export const ANS = { x: 968, y: 470 };
const TW = { x: 1046, y: 237, k: 0.72 };
export const nightCss = (sc) => `
${sc} .dy text { font: 400 18px "JetBrains Mono", monospace; letter-spacing: 1px; fill: var(--ink2); }
${sc} .dy .now { font-weight: 600; font-size: 24px; letter-spacing: 1px; fill: var(--ink); }
${sc} .dy .mk { font-weight: 600; font-size: 20px; letter-spacing: 2.4px; fill: var(--ink); }
${sc} .dy .pill { fill: var(--bg); stroke: var(--ink2); stroke-width: 1.4; }
${sc} .tw { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; transform: translate(${TW.x}px, ${TW.y}px) scale(${TW.k}); }
${sc} .tw > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
${sc} .slot0 { position: absolute; left: ${ANS.x}px; top: ${ANS.y + 36}px; width: 474px; height: 150px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 10px; }
${sc} .num { left: ${ANS.x + 4}px; top: ${ANS.y + 34}px; font-size: 156px; }
${sc} .num.ok { color: var(--link); letter-spacing: 0.01em; }
${sc} .aft { position: absolute; left: ${ANS.x + 6}px; top: ${ANS.y + 208}px; font: 600 30px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
${sc} .nt { left: ${ANS.x}px; top: ${ANS.y + 276}px; }
`;
export const dayLine = (p) => {
  const { x0, x1, y } = DAY, h = (x1 - x0) / 8;
  let ticks = "";
  for (let i = 0; i <= 8; i++) ticks += `<path stroke-width="${i % 2 ? 1.4 : 2.2}" d="M${(x0 + i * h).toFixed(1)},${y + (i % 2 ? 8 : 0)}v${i % 2 ? 12 : 22}"/>`;
  return `<svg class="ov dy" id="${p}-svg" viewBox="0 0 1600 1000" data-a="${x0}" data-b="${x1}"><defs><pattern id="${p}-hat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3.2" height="9" fill="var(--ink2)"/></pattern></defs>
<path stroke-width="2.4" d="M${x0},${y}H${x1}"/>${ticks}${[0, 2, 4, 6, 8].map((i) => `<text x="${(x0 + i * h).toFixed(1)}" y="${y + 44}" text-anchor="middle">${String(9 + i).padStart(2, "0")}:00</text>`).join("")}
<rect id="${p}-band" x="${x0 + 5}" y="${y - 15}" width="0" height="30" fill="url(#${p}-hat)" stroke="none"/>
<g id="${p}-offl" opacity="0"><rect class="pill" x="${(x0 + x1) / 2 - 96}" y="${y - 15}" width="192" height="30" rx="4"/><text x="${(x0 + x1) / 2}" y="${y + 6.5}" text-anchor="middle" style="font-weight:600;letter-spacing:2px;fill:var(--ink)">SWITCHED OFF</text></g>
<text class="mk" id="${p}-m0" x="${x0 - 2}" y="${y - 30}">TAP</text><text class="mk" id="${p}-m1" x="${x0 + 66}" y="${y - 30}">OFF</text><text class="mk" id="${p}-m2" x="${x1 + 2}" y="${y - 30}" text-anchor="end">ON</text>
<g id="${p}-head"><path d="M0,${y - 22}V${y + 22}" stroke-width="3.4"/></g><text class="now" id="${p}-now" x="${x0 + 52}" y="${y - 66}" text-anchor="middle">09:00:00</text></svg>`;
};
/** Your tower at the right, smaller. keys: the groups of the plate. */
export const towerAt = (ctx, p, keys, done = false) => `<div class="tw" id="${p}-tw">${pick(ctx.plate("tower"), keys)}${done ? `<svg class="fl" viewBox="0 0 1600 1000">${flag(NEW.cx + 1, NEW.pole + 2, 70, 34, { cls: "won", id: `${p}-won` })}</svg>` : ""}<svg class="fl" viewBox="0 0 1600 1000"><path stroke-width="3" d="M716,852H1030"/></svg></div>`;
