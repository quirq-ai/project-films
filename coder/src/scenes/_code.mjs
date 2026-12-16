// A card with lines of a file, quoted from coder/coder at v2.40.2 (FACTS.md names file and lines).
// "..." marks what is left out. Each line has a band behind it, not there at first, that a scene
// lights on its word: tl.fromTo("#sNN-q-b3", { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, at)

/** Look of the cards of one scene. */
export const codeCss = (sc, { font = 21, lh = 30, padY = 16, padX = 28 } = {}) => `
${sc} .code { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 34px 70px -34px rgba(28,27,24,.35); overflow: hidden; }
${sc} .code .bar { height: 50px; display: flex; align-items: center; gap: 11px; padding: 0 20px; border-bottom: 1.5px solid var(--line); font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .code .bar i { width: 12px; height: 12px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .code .bar b { font-weight: 500; margin-left: 12px; }
${sc} .code .body { padding: ${padY}px 0; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .code .cl { position: relative; height: ${lh}px; padding: 0 ${padX}px; white-space: pre; }
${sc} .code .cl > u { position: absolute; left: 0; right: 0; top: 0; bottom: 0; background: color-mix(in oklab, var(--link) 15%, transparent); border-left: 5px solid var(--link); transform-origin: 0 50%; transform: scaleX(0); }
${sc} .code .cl > span { position: relative; }
${sc} .code .cut > span { color: var(--muted); }
`;

/** id: the card's id; lines: strings, "..." lines are muted. Line i has id <id>-l<i>, its band <id>-b<i>. */
export function codeCard(ctx, id, { label, lines, style = "" }) {
  const body = lines.map((s, i) => `<div class="cl${s.trim() === "..." ? " cut" : ""}" id="${id}-l${i}"><u id="${id}-b${i}"></u><span>${ctx.esc(s)}</span></div>`).join("");
  return `<div class="code" id="${id}" style="${style}"><div class="bar"><i></i><i></i><i></i><b>${label}</b></div><div class="body">${body}</div></div>`;
}
