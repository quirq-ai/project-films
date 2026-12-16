// Frames 10 and 16 are one picture seen twice: what the file says, what is on record, and so.
// By day the record is empty, at night it is full, and nothing else on the sheet has changed.

import { bucket, bucketPlan, drum, drumPlan, page } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, bar, cardCss, g, strip, stripCss, typed } from "./_art.mjs";

export const ROWS = [["db", "the database", "aws_db_instance.shop"], ["photos", "the photos", "aws_s3_bucket.photos"], ["pw", "the password", "random_password.db"]];
const Y0 = 288, RH = 126, LX = 800, LW = 520, CW = 11;
export const rowY = (i) => Y0 + RH * i;

export const recordsCss = (sc) => `${artCss(sc)}${stripCss(sc)}${cardCss(sc, { font: 36, lh: 50, pad: 10, padX: 46 })}
${sc} .hd { position: absolute; top: 222px; font: var(--display-w) 48px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .nm { position: absolute; left: 342px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .nm.p { color: var(--link); }
${sc} .md { position: absolute; left: 344px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
${sc} .en { position: absolute; left: ${LX + 60}px; width: ${LW - 90}px; height: ${RH}px; display: flex; align-items: center; justify-content: center; white-space: nowrap; }
${sc} .so { position: absolute; left: 1420px; width: 370px; height: ${RH}px; display: flex; align-items: center; gap: 26px; white-space: nowrap; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--link); }
${sc} .so b { width: 70px; text-align: center; font: var(--display-w) 118px/0.7 var(--display); color: var(--link); }
${sc} .ph { position: absolute; left: 1402px; width: 330px; height: 62px; box-sizing: border-box; border-radius: 9px; border: 2px dashed color-mix(in oklab, var(--link) 60%, transparent); }
${sc} .run { left: 120px; top: 706px; width: 1680px; height: 164px; }
`;
/** built: the things in the record column, drawn solid. */
export function records(p, { built = false } = {}) {
  const base = (i) => rowY(i) + RH - 16, mid = 224;
  const plan = [g("i-db", drumPlan(mid, base(0), 84, 94)), g("i-photos", bucketPlan(mid, base(1), 82))];
  const made = built ? [g("e-db", drum(LX + 118, base(0), 76, 88)), g("e-photos", bucket(LX + 118, base(1), 76))] : [];
  return `${art(`${p}-art`, [g("page", page(LX, 210, LW, 458, [1, 2].map(rowY), { head: 66 })), ...plan, ...made])}
${strip(`${p}-pw`, mid - STRIP(CW).w / 2, rowY(2) + 54, CW, { state: "plan" })}
<div class="hd" id="${p}-h1" style="left:126px">your file asks for</div>
<div class="hd" id="${p}-h2" style="left:${LX + 52}px">on record</div>
<div class="hd" id="${p}-h3" style="left:1402px">so</div>
${[0, 1, 2].map((i) => `<div class="ph" id="${p}-p${i}" style="top:${rowY(i) + 32}px"></div>`).join("")}
${ROWS.map(([id, name, code], i) => `<div class="nm${id === "pw" ? " p" : ""}" id="${p}-n-${id}" style="top:${rowY(i) + 32}px">${name}</div><div class="md" id="${p}-m-${id}" style="top:${rowY(i) + 84}px">${code}</div>`).join("")}`;
}
export const entry = (p, i, html) => `<div class="en" id="${p}-e${i}" style="top:${rowY(i)}px">${html}</div>`;
export const so = (p, i, sign, word) => `<div class="so" id="${p}-s${i}" style="top:${rowY(i)}px"><b>${sign}</b><span>${word}</span></div>`;
export const run = (p, label, lines) => `<div class="term run" id="${p}-run">${bar(label)}<div class="body"><div class="ln" id="${p}-l0"><span class="ps">$ </span>${typed(`${p}-cmd`, "terraform plan")}</div>${lines}</div></div>`;
