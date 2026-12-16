// The street after dark, for frames 14 and 15 (assets/plates/src/night.mjs). It is the same stage
// as by day: the two stacks, the wire and the gantry are where they always are. Behind the stacks
// now stand two houses, and each has one window: a session, lit when it is open.

import { pick } from "./_stage.mjs";
import { sheet } from "../../assets/plates/src/parts.mjs";
import { MID, WIN } from "../../assets/plates/src/night-geo.mjs";

const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');

export const nightCss = (sc) => `
${sc} .stg .K-wall, ${sc} .stg .K-wallm, ${sc} .stg .K-frame, ${sc} .stg .K-reels { color: color-mix(in oklab, var(--ink) 66%, var(--bg)); }
${sc} .stg .K-walld, ${sc} .stg .K-framed, ${sc} .stg .K-reelsd, ${sc} .stg .K-stars, ${sc} .stg .K-moon { color: color-mix(in oklab, var(--ink) 46%, var(--bg)); }
${sc} .stg .K-sila, ${sc} .stg .K-silb { color: color-mix(in oklab, var(--bg) 78%, var(--ink)); }
${sc} .stg .b1 .K-bars { color: var(--surface); stroke-width: 7; } ${sc} .stg .b2 .K-bars { color: var(--muted); stroke-width: 1.4; }
${sc} .stg .b2 { opacity: 0.55; }
${sc} .stg .nm { font: italic var(--serif-w) 35px/1 var(--serif); }
${sc} .stg .let text { font: italic 500 31px/1 var(--serif); }
${sc} .stg .let .eg, ${sc} .stg .slip .eg { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; fill: var(--ink2); }
`;

/** Both houses, the wire between their windows, the sky. The lights are ${id}-la and ${id}-lb. */
export function street(ctx, id, { a = ["your session", "WITH THE MOD"], b = ["a second session", "WITHOUT THE MOD"] } = {}) {
  const p = ctx.plate("night"), g = (...ks) => ks.map((k) => pick(p, k)).join("\n");
  const light = (n, l) => `<g class="light" id="${id}-l${l}"><ellipse cx="${MID[n]}" cy="${WIN.y + WIN.h / 2}" rx="236" ry="206" fill="url(#${id}-gl)" stroke="none"/>${g(`glass${l}`, `sil${l}`)}</g>`;
  const name = (n, l, [t, m]) => `<g class="wn" id="${id}-n${l}"><text class="nm" x="${MID[n]}" y="${WIN.y + WIN.h + 66}" text-anchor="middle">${t}</text><text class="lab" x="${MID[n]}" y="${WIN.y + WIN.h + 102}" text-anchor="middle" id="${id}-m${l}">${m}</text></g>`;
  return `<defs><radialGradient id="${id}-gl"><stop offset="0" style="stop-color:var(--ink);stop-opacity:.34"/><stop offset=".55" style="stop-color:var(--ink);stop-opacity:.1"/><stop offset="1" style="stop-color:var(--ink);stop-opacity:0"/></radialGradient></defs>
${g("stars", "moon", "wall", "wallm", "walld", "frame", "framed")}
${light(0, "a")}${light(1, "b")}
<g class="b1">${g("bars")}</g><g class="b2">${g("bars")}</g>
${name(0, "a", a)}${name(1, "b", b)}
${g("cord", "reels", "reelsd")}`;
}

/** A letter: a sheet drawn around (0, 0). The outer group flies (x, y), the inner one scales. */
export const letter = (id, w, h, eg, lines) =>
  `<g class="let" id="${id}"><g id="${id}-in"><g stroke-width="2.4">${pl(sheet(-w / 2, -h / 2, w, h, 22).join(""))}</g><text class="eg" x="${-w / 2 + 26}" y="${-h / 2 + 36}">${eg}</text>${lines.map((t, i) => `<text x="${-w / 2 + 26}" y="${-h / 2 + 80 + i * 40}">${t}</text>`).join("")}</g></g>`;
