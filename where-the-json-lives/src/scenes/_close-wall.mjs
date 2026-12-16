// The wall seen close, for 02 and 04: the umbrella on its hook with its tag, the front of drawer
// 1042 (which comes out), and the slip people fill in to ask for a thing.
import { Art, mono } from "../../assets/plates/src/ink.mjs";
import { HOME, front } from "../../assets/plates/src/close-geo.mjs";
import { shut, tag } from "../../assets/plates/src/parts.mjs";

export const [FX, FY, FW, FH] = front(HOME.c, HOME.r);
/** The umbrella on its hook. */
export const hanging = (id) => {
  const u = new Art();
  shut(u, 178, 270, 1, { m: "a", d: "a", f: "kf" });
  return `<g id="${id}-umb">${u.svg()}</g><g id="${id}-tag">${tag(184, 384, "1042", { s: 1.14 })}</g>`;
};
/** The front of drawer 1042. Its name is a text of its own: 1042 and .json. */
export const homeFront = (id, named = true) => {
  const x = FX, y = FY, w = FW, h = FH, lx = x + (w - 132) / 2, ly = y + 16, cx = x + w / 2, cy = y + 74;
  return `<g id="${id}-fr" data-o="${cx} ${y + 60}"><path class="bf" stroke-width="2.2" d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/><path class="d2" stroke-width="1.1" d="M${x + 4} ${y + h - 4}H${x + w - 4}V${y + 4}"/>
<rect class="sf" id="${id}-lf" x="${lx}" y="${ly}" width="132" height="36" rx="5" stroke-width="1.8"/><path class="bf" stroke-width="1.7" d="M${cx - 30} ${cy}H${cx + 30}C${cx + 30} ${cy + 24} ${cx + 14} ${cy + 28} ${cx} ${cy + 28}C${cx - 14} ${cy + 28} ${cx - 30} ${cy + 24} ${cx - 30} ${cy}Z"/><path class="d2" stroke-width="1.1" d="M${cx - 22} ${cy + 5}C${cx - 20} ${cy + 18} ${cx - 8} ${cy + 22} ${cx + 4} ${cy + 22}M${cx - 34} ${cy}H${cx + 34}M${cx - 30} ${cy + 33}H${cx + 30}"/>
${named ? mono(cx, y + 41, "1042.json", { a: "middle", size: 19, weight: 500 }) : `<g id="${id}-nm">${mono(cx - 51.3, y + 41, "1042", { size: 19, weight: 700, cls: "ta" })}${mono(cx - 51.3 + 45.6, y + 41, ".json", { size: 19, weight: 500 })}</g>`}</g>`;
};

/** The slip: what somebody at the counter can say about the thing. rows: [name, written answer, cls] */
export const slipCss = (sc) => `
${sc} .slip { position: absolute; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 4px; box-shadow: 0 2px 5px rgba(28,27,24,.07), 0 26px 50px -26px rgba(28,27,24,.42); padding: 22px 28px 24px; }
${sc} .slip .sh { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .slip .sr { position: relative; display: flex; align-items: baseline; gap: 18px; height: 54px; margin-top: 6px; border-bottom: 1.6px solid var(--line); }
${sc} .slip .sr b { width: 112px; font: 500 22px/54px "JetBrains Mono", monospace; color: var(--ink2); }
${sc} .slip .sr i { font: italic 500 36px/54px var(--serif); color: var(--link); white-space: nowrap; }
`;
export const slip = (id, x, y, w, head, rows) => `<div class="slip" id="${id}" style="left:${x}px;top:${y}px;width:${w}px"><div class="sh">${head}</div>${rows.map(([n, v, c], i) => `<div class="sr" id="${id}-r${i}"><b>${n}</b><i id="${id}-v${i}" class="${c ?? ""}">${v}</i></div>`).join("")}</div>`;
