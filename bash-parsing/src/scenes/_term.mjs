// A terminal card, with its program's name in the title bar and a plain $ for a prompt. Its text is
// copied character for character from lab/out.txt, lab/small.txt and lab/extra.txt.
export const termCss = (sc, { font = 30, lh = 52, pad = 22, padX = 32 } = {}) => `
${sc} .term { position: absolute; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 58px; display: flex; align-items: center; gap: 12px; padding: 0 24px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .bar b { margin-left: 16px; font: 600 23px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--ink); white-space: nowrap; }
${sc} .bar span { margin-left: auto; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .o2 { color: var(--ink2); }
${sc} .hl { position: relative; display: inline-block; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 4px; height: 3.5px; background: var(--link); transform-origin: 0 50%; }
`;
const e = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
/**
 * lines: [[cls, text, ...underlined parts], ...]; cls "c" is a typed command (its text has the id
 * p-cmd<i>), "o" output, "o2" paler output. Every line has the id p-l<i>; the parts' underlines have
 * the ids p-u<i>-<n>.
 */
export function termCard(p, { title = "BASH", note = "", lines }) {
  const body = lines.map(([c, s, ...parts], i) => {
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-cmd${i}" data-text="${e(s)}">${e(s)}</span></div>`;
    let out = "", from = 0;
    parts.forEach((u, n) => { const at = s.indexOf(u, from); out += `${e(s.slice(from, at))}<span class="hl">${e(u)}<u id="${p}-u${i}-${n}"></u></span>`; from = at + u.length; });
    return `<div class="ln${c === "o2" ? " o2" : ""}" id="${p}-l${i}">${out}${e(s.slice(from))}</div>`;
  }).join("");
  return `<div class="bar"><i></i><i></i><i></i><b>${title}</b><span id="${p}-note">${note}</span></div><div class="body">${body}</div>`;
}
