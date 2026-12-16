// The two places in the notebook that nothing had been written in (frames 07 and 08).
import { ROW } from "../../assets/plates/src/desk-geo.mjs";
import { dashedBox } from "../../assets/plates/src/objects.mjs";
import { lab, len, over } from "./_kit.mjs";

export const base = (i) => ROW.top + 9 + i * ROW.pitch;
export const SLOT = { x: 972, w: 396 };
export const slots = (p) => `
${over([len(dashedBox(SLOT.x, base(11) - 30.5, SLOT.w, 28, 11, 8), `${p}-s0`), len(dashedBox(SLOT.x, base(12) - 29.5, SLOT.w, 59, 11, 8), `${p}-s1`)], "slots")}
${lab(`${p}-l0`, SLOT.x + 14, base(11) - 32.6, "the result of the check", { cls: "say sl" })}
${lab(`${p}-l1`, SLOT.x + 14, base(12) - 32, "the answer you were reading", { cls: "say sl" })}`;
export const slotCss = (sc) => `
${sc} .slots path { stroke: var(--link); stroke-width: 2.2; }
${sc} .lab.sl { font-size: 23.5px; line-height: 36px; color: var(--link); }
`;
