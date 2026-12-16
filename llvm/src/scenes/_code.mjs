// The file sum.c as the film shows it: the lab's six lines, character for character, on a sheet
// with line numbers. Each line and each word has an id, so a scene can move or mark it.
import { FILE } from "./_lab.mjs";

const KEY = new Set(["int", "for", "return"]);
export const codeCss = (sc, { font = 30, lh = 52, num = 62 } = {}) => `
${sc} .file { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 12px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); }
${sc} .file .fh { height: 58px; display: flex; align-items: center; justify-content: space-between; padding: 0 26px; border-bottom: 1.5px solid var(--line); font: 600 23px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .file .fh i { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${sc} .file .fb { padding: 18px 26px 20px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .file .fl { height: ${lh}px; white-space: pre; display: flex; }
${sc} .file .fn { width: ${num}px; flex: none; font-size: ${Math.round(font * 0.66)}px; color: var(--muted); }
${sc} .file .kw { font-weight: 600; }
${sc} .file .sg { color: var(--ink2); }
`;
export const codeHtml = (ctx, p, { title = "sum.c", note = "97 CHARACTERS" } = {}) => {
  const e = ctx.esc;
  const paint = (l) => l.split(/(\s+|[A-Za-z_]\w*|\d+)/).filter(Boolean).map((t) => (KEY.has(t) ? `<span class="kw">${t}</span>` : /^[A-Za-z_\d\s]/.test(t) ? e(t) : `<span class="sg">${e(t)}</span>`)).join("");
  return `<div class="fh"><span>${title}</span><i>${note}</i></div><div class="fb">${FILE.map((l, i) => `<div class="fl" id="${p}-f${i}"><span class="fn">${i + 1}</span><span id="${p}-t${i}">${paint(l)}</span></div>`).join("")}</div>`;
};
