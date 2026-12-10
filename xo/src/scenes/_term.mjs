// Typeset terminal cards. The text is xo's real output from the LOCAL RUN (FACTS.md: the clone at
// e01146c, a new empty HOME, COLUMNS=80), copied character for character; "…" marks lines left
// out. The status card is the hook (01) and returns as a ghost under the name (02) and the
// close (13), so all three build it here with their own id prefix.

/** The shared look of a terminal card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

// ------------------------------------------------------------------ the status card (01, 02, 13)
// `xo status` with nothing saved (FACTS.md, "The hook").
export const ST = { x: 116, y: 316, w: 1388, bar: 56, pad: 32, lh: 54, gap: 16 };
const stTop = (i) => ST.y + 2 + ST.bar + ST.pad + (i === 0 ? 0 : ST.lh + ST.gap + (i - 1) * ST.lh);
export const stMid = (i) => stTop(i) + ST.lh / 2;
ST.h = stTop(3) + ST.lh + ST.pad + 2 - ST.y;

export const statusCss = (sc) => `${termCss(sc, { font: 25, lh: ST.lh, pad: ST.pad, padX: 36 })}
${sc} .st-term { left: ${ST.x}px; top: ${ST.y}px; width: ${ST.w}px; height: ${ST.h}px; }
${sc} .st-gap { height: ${ST.gap}px; }
${sc} .st-lab { left: ${ST.x + ST.w + 52}px; }
`;

const ROWS = [
  ["me     https://xo.quirq.dev               ", "not logged in; run xo login"],
  ["xo     https://dev.xo.builders            uses the same key, through the xo server (me)", ""],
  ["github https://github.com                 the GitHub CLI is not installed", ""],
];
const LABELS = ["the xo server", "XO's cloud API", "GitHub, through gh"];

/** The status card, its three leaders and labels. p prefixes every id (s01, s02-g, s13-g). */
export function statusCard(ctx, p) {
  const e = ctx.esc;
  const rows = ROWS.map(([a, b], i) => `<div class="ln" id="${p}-r${i}">${e(a)}${b ? `<span class="hl">${e(b)}<u id="${p}-u"></u></span>` : ""}</div>`).join("");
  const leaders = [1, 2, 3].map((i) => `<path pathLength="100" id="${p}-k${i - 1}" d="M${ST.x + ST.w + 12} ${stMid(i)}H${ST.x + ST.w + 44}"/>`).join("");
  const labels = LABELS.map((s, i) => `<div class="callout-label st-lab" id="${p}-l${i}" style="top:${stMid(i + 1) - 18}px">${e(s)}</div>`).join("");
  return `<div class="term st-term" id="${p}-term">
  ${bar("LOCAL RUN · xo 0.1.0 · AN EMPTY HOME")}
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="${p}-cmd" data-text="xo status">xo status</span></div>
    <div class="st-gap"></div>
    ${rows}
  </div>
</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${leaders}</svg>
${labels}`;
}

/** A card of lines: [[cls, text], ...] where cls is "c" (a command), "o" (output), "m" ("…"), "g" (a gap). */
export function termCard(ctx, p, { label, lines, under = {} }) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines.map(([c, s], i) => {
    if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    const u = under[i];
    if (u) {
      const at = s.indexOf(u);
      return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${p}-u${i}"></u></span>${e(s.slice(at + u.length))}</div>`;
    }
    return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${e(s)}</div>`;
  }).join("");
  return `${bar(label)}<div class="body">${body}</div>`;
}
