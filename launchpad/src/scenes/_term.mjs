// Typeset terminal cards. The text is xo-launchpad's real output from the LOCAL RUN (FACTS.md:
// the clone at cfbb2f1, a scratch venv, a new empty HOME, the network denied, COLUMNS=80),
// copied character for character; "…" marks lines left out. F04's card is the one EXAMPLE: the
// CLI's own formatter on made-up names. The hook card (01) returns as a ghost under the name
// (02) and the close (11), so all three build it here with their own id prefix.

/** The shared look of a terminal card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar > span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .bar span b { font-weight: 600; color: var(--link); }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** The title bar; label may hold markup (a <b> for EXAMPLE, a .hl span). */
export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

/**
 * A card body of lines: [[cls, text], ...] where cls is "c" (a command, typed with k.typeOn on
 * #p-cI), "o" (output), "m" ("…"), "g" (a gap). under[i] underlines a word of line i (a string,
 * id p-uI) or several (an array, ids p-uI-J); each must occur once in the line.
 */
export function termBody(ctx, p, lines, under = {}) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const marks = (s, i) => {
    const u = under[i];
    if (!u) return e(s);
    const list = (Array.isArray(u) ? u : [u]).map((w, j) => ({ w, at: s.indexOf(w), id: Array.isArray(u) ? `${p}-u${i}-${j}` : `${p}-u${i}` })).sort((a, b) => a.at - b.at);
    let out = "", from = 0;
    for (const { w, at, id } of list) {
      if (at < from) throw new Error(`underline "${w}" not found once in line ${i} of ${p}`);
      out += e(s.slice(from, at)) + `<span class="hl">${e(w)}<u id="${id}"></u></span>`;
      from = at + w.length;
    }
    return out + e(s.slice(from));
  };
  return lines.map(([c, s], i) => {
    if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${marks(s, i)}</div>`;
  }).join("");
}

/** Line geometry for a card: top(i), mid(i) and its height H. */
export function geometry(TM, lines) {
  const top = (i) => TM.y + 2 + 56 + TM.pad + lines.slice(0, i).reduce((a, [c]) => a + (c === "g" ? TM.gap : TM.lh), 0);
  const mid = (i) => top(i) + TM.lh / 2;
  return { top, mid, H: top(lines.length) + TM.pad + 2 - TM.y };
}

// ------------------------------------------------------------------ the hook card (01, 02, 11)
// `xo-launchpad app create my-app --port 3000 --dry-run` (FACTS.md, F01). The command is split
// into leaf spans so two of its parts can be underlined after it types on.
export const HK = { x: 150, y: 196, w: 1010, lh: 40, pad: 24, padX: 32, gap: 12, font: 24 };
const HL = [
  ["c", ""],
  ["g", ""],
  ["o", "{"],
  ["o", '  "method": "POST",'],
  ["o", '  "url": "https://launchpad-beta-api.xo.builders/launchpad/apps",'],
  ["o", '  "query": {},'],
  ["o", '  "body": {'],
  ["o", '    "name": "my-app",'],
  ["o", '    "template": "blank",'],
  ["o", '    "params": "[hidden]"'],
  ["o", "  },"],
  ["o", '  "authorization": "Bearer [hidden]"'],
  ["o", "}"],
];
const HG = geometry(HK, HL);
HK.h = HG.H;
const HBX = HK.x + HK.w + 16; // brackets just right of the card
const HNOTES = [
  ["A", 3, 4, "the request: a POST to the Launchpad API"],
  ["B", 9, 11, "the port and your key: hidden"],
];
const HBAR = 196 + 2 + 28; // the title bar's middle

export const hookCss = (sc) => `${termCss(sc, { font: HK.font, lh: HK.lh, pad: HK.pad, padX: HK.padX })}
${sc} .hk-term { left: ${HK.x}px; top: ${HK.y}px; width: ${HK.w}px; height: ${HK.h}px; }
${sc} .gap { height: ${HK.gap}px; }
${sc} .hk-lab { left: ${HBX + 54}px; }
`;

/** The hook card, its brackets, leaders and labels. p prefixes every id (s01, s02-g, s11-g). */
export function hookCard(ctx, p) {
  const e = ctx.esc;
  const { top, mid } = HG;
  const body = termBody(ctx, p, HL).replace(
    `<span id="${p}-c0" data-text=""></span>`,
    `<span id="${p}-ca">xo-launchpad </span><span class="hl"><span id="${p}-cb">app create my-app</span><u id="${p}-ub"></u></span><span id="${p}-cc"> --port 3000 </span><span class="hl"><span id="${p}-cd">--dry-run</span><u id="${p}-ud"></u></span>`,
  );
  const paths = HNOTES.map(([n, i0, i1]) => {
    const y = Math.round((mid(i0) + mid(i1)) / 2);
    return `<path pathLength="100" id="${p}-b${n}" d="M${HBX - 8} ${top(i0) + 5}H${HBX}V${top(i1) + HK.lh - 5}H${HBX - 8}"/><path pathLength="100" id="${p}-k${n}" d="M${HBX + 4} ${y}H${HBX + 42}"/>`;
  }).join("");
  const labels = HNOTES.map(([n, i0, i1, s]) => `<div class="callout-label hk-lab" id="${p}-n${n}" style="top:${Math.round((mid(i0) + mid(i1)) / 2) - 18}px">${e(s)}</div>`).join("");
  return `<div class="term hk-term" id="${p}-term">${bar(`LOCAL RUN · xo-launchpad 0.2.0 · <span class="hl">NOTHING SENT<u id="${p}-un"></u></span>`)}<div class="body">${body}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${paths}<path pathLength="100" id="${p}-kC" d="M${HK.x + HK.w + 4} ${HBAR}H${HBX + 42}"/></svg>
${labels}
<div class="callout-label hk-lab" id="${p}-nC" style="top:${HBAR - 18}px">no network request, no key needed</div>`;
}
