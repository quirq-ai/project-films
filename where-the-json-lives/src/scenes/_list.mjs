// The list on the side, for 06 and 07: twelve of its 20,000 rows, the ones around the blue umbrellas,
// in the order the database keeps them (lab/out.txt, step 5).
export const ROWS = [["umbrella", "black", 19995], ["umbrella", "black", 19999], ["umbrella", "blue", 349], ["umbrella", "blue", 1042], ["umbrella", "blue", 1158], ["umbrella", "blue", 9304], ["umbrella", "blue", 9444], ["umbrella", "blue", 16064], ["umbrella", "blue", 16570], ["umbrella", "blue", 17031], ["umbrella", "clear", 167], ["umbrella", "clear", 373]];
// its place in the room: x, y, width, the first row's y, the height of a row, and the columns
export const L = { x: 1424, y: 200, w: 382, h: 458, row0: 306, rh: 27, cx: [1446, 1582, 1690], cw: [136, 108, 100] };
export const rowY = (i) => L.row0 + i * L.rh + L.rh / 2;
export const SQL = "CREATE INDEX asked ON items (body->>'what', body->>'colour')";

export const listCss = (sc) => `
${sc} .list { position: absolute; left: ${L.x}px; top: ${L.y}px; width: ${L.w}px; height: ${L.h}px; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 4px; box-shadow: 0 2px 5px rgba(28,27,24,.07), 0 26px 50px -26px rgba(28,27,24,.42); }
${sc} .lst { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .lst .lh { position: absolute; left: ${L.x + 22}px; top: ${L.y + 16}px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .lst .ch { position: absolute; top: ${L.row0 - 34}px; font: 600 18px/26px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .lst .lr { position: absolute; left: 0; height: ${L.rh}px; }
${sc} .lst .lr b, ${sc} .lst .lr i, ${sc} .lst .lr s { position: absolute; top: 0; font: 400 19px/${L.rh}px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; text-decoration: none; }
${sc} .lst .lr s { text-align: right; }
${sc} .lst .lr.on b, ${sc} .lst .lr.on i, ${sc} .lst .lr.on s { color: var(--link); font-weight: 600; }
${sc} .lst .col { position: absolute; top: ${L.row0 - 38}px; height: ${L.rh * ROWS.length + 44}px; border-radius: 4px; background: color-mix(in oklab, var(--link) 13%, transparent); transform-origin: 50% 0; }
${sc} .lst .rule { position: absolute; left: ${L.x + 18}px; width: ${L.w - 36}px; top: ${L.row0 - 6}px; height: 1.6px; background: var(--line); }
`;
/** on: the rows in blue. */
export const list = (id, { head = "", on = false } = {}) => `<div class="list" id="${id}-paper"></div><div class="lst" id="${id}-lst">
<div class="col" id="${id}-c0" style="left:${L.cx[0] - 8}px;width:${L.cw[0] - 6}px"></div><div class="col" id="${id}-c1" style="left:${L.cx[1] - 8}px;width:${L.cw[1] - 6}px"></div>
<div class="lh" id="${id}-lh">${head}</div>
<div class="ch" id="${id}-h0" style="left:${L.cx[0]}px">what</div><div class="ch" id="${id}-h1" style="left:${L.cx[1]}px">colour</div><div class="ch" id="${id}-h2" style="left:${L.cx[2]}px;width:${L.cw[2] - 8}px;text-align:right">tag</div><div class="rule"></div>
${ROWS.map(([a, b, t], i) => `<div class="lr${on && b === "blue" ? " on" : ""}" id="${id}-r${i}" style="top:${L.row0 + i * L.rh}px"><b style="left:${L.cx[0]}px">${a}</b><i style="left:${L.cx[1]}px">${b}</i><s style="left:${L.cx[2]}px;width:${L.cw[2] - 8}px">${t}</s></div>`).join("")}</div>`;
