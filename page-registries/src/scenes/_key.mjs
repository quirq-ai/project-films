// The key in a scene: always at the same place, the same size as the plan's height.
import { KH, KW, rowY, RH, KM } from "../../assets/plates/src/key-geo.mjs";

export const KEY = { x: 1240, y: 204, w: KW, h: KH };
/** Screen box of a row: left, top, width, height. */
export const rowBox = (id) => [KEY.x + KM, KEY.y + rowY(id), KW - 2 * KM, RH];
export const keyCss = (s) => `
${s} .key { position: absolute; left: ${KEY.x}px; top: ${KEY.y}px; width: ${KEY.w}px; height: ${KEY.h}px; }
${s} :is(.plate-key,.plate-shop-key) .L-con { color: color-mix(in oklab, var(--ink) 45%, var(--bg)); }
${s} :is(.plate-key,.plate-shop-key) .L-con .bar { stroke-width: 4.2; stroke-linecap: butt; color: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
${s} :is(.plate-key,.plate-shop-key) .L-main { color: var(--ink); }
${s} :is(.plate-key,.plate-shop-key) .hl, ${s} :is(.plate-key,.plate-shop-key) .vl { stroke-width: 1.7; }
${s} :is(.plate-key,.plate-shop-key) .L-lbl { color: var(--ink); }
${s} :is(.plate-key,.plate-shop-key) .K { color: var(--ink); }
${s} :is(.plate-key,.plate-shop-key) .K-wait { color: color-mix(in oklab, var(--ink) 48%, var(--bg)); }
${s} :is(.plate-key,.plate-shop-key) .dim { fill: var(--muted); }
${s} :is(.plate-key,.plate-shop-key) .kh { stroke-width: 1; opacity: .7; }
${s} .kfoot { position: absolute; left: ${KEY.x + KM}px; top: ${KEY.y + KM + 84 * 7}px; width: ${KW - 2 * KM}px; height: 58px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 7px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
`;
