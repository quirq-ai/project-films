// The engraved terminal of the open (01), reused as the ghost in 02 and the close (12). Its
// lines are the real output of `man git-status` on this Mac (11 Dec 2026; FACTS.md): the NAME
// line and the first four options, with blank lines dropped, the indent halved and "…" where
// lines are left out.

export const CMD = "man git-status";
export const OUT = [
  ["h", "NAME"],
  ["n", "    git-status - Show the working tree status"],
  ["m", "…"],
  ["h", "OPTIONS"],
  ["f", "    -s, --short"],
  ["d", "        Give the output in the short-format."],
  ["f", "    -b, --branch"],
  ["d", "        Show the branch and tracking info even in short-format."],
  ["f", "    --show-stash"],
  ["d", "        Show the number of entries currently stashed away."],
  ["f", "    --porcelain[=<version>]"],
  ["d", "        Give the output in an easy-to-parse format for scripts. …"],
];

// Geometry (screen px): the card, its rows and where each row sits.
export const T = { x: 230, y: 214, w: 1460, bar: 52, pad: 26, row: 36, padX: 36, ch: 13.8 };
export const rowTop = (i) => T.y + T.bar + T.pad + i * T.row; // row 0 is the command
export const H = T.bar + T.pad * 2 + (OUT.length + 1) * T.row + 4;

export const termCss = (s) => `
${s} .term { position: absolute; left: ${T.x}px; top: ${T.y}px; width: ${T.w}px; height: ${H}px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${s} .bar { height: ${T.bar}px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${s} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${s} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${s} .body { padding: ${T.pad}px ${T.padX}px; font: 400 23px/${T.row}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
${s} .ln { height: ${T.row}px; white-space: pre; }
${s} .ps { color: var(--link); }
${s} .h { font-weight: 600; letter-spacing: 1px; }
${s} .n, ${s} .d { color: var(--ink2); }
${s} .m { color: var(--muted); }
${s} .hl { position: relative; }
${s} .hl u { position: absolute; left: 0; right: 0; bottom: 2px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** The card. id prefixes every element. As a ghost (02, 12) its text may sit under the name. */
export function term(ctx, id, { bar = "THIS MAC · MANPAGER=cat", ghost = false } = {}) {
  const e = ctx.esc;
  const ov = ghost ? " data-layout-allow-overlap" : "";
  const rows = OUT.map(([k, s], i) => {
    if (k === "n") {
      const lead = s.match(/^ */)[0];
      return `<div class="ln n" id="${id}-o${i}"${ov}>${lead}<span class="hl"${ov}>${e(s.trim())}<u id="${id}-u"></u></span></div>`;
    }
    return `<div class="ln ${k}" id="${id}-o${i}"${ov}>${e(s)}</div>`;
  }).join("");
  return `<div class="term" id="${id}-term">
  <div class="bar"><i></i><i></i><i></i><span${ov}>${e(bar)}</span></div>
  <div class="body">
    <div class="ln"${ov}><span class="ps"${ov}>$ </span><span id="${id}-cmd" data-text="${e(CMD)}"${ov}>${e(CMD)}</span></div>
    ${rows}
  </div>
</div>`;
}
