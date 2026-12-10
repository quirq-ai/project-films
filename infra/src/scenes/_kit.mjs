// Shared build-time helpers for this film's scenes (an underscore file is not a scene).
//
// mount: a crop of a real capture in a mount. CROP is in the capture's 1x pixels (1600 wide;
// the 2x file is used for sharpness), M is the mount on screen (x, y, w; the height follows
// the crop). X and Y map capture pixels to screen pixels for callouts.
//
// acts: the REPOS ACTING row under the figure line, one pill per repo that acts in the frame;
// each scene pops its pills on the words that name them.
//
// card / term: the engraved record card and terminal, with their CSS for a scene's scope.

export function mount(ctx, file, CROP, M, { id, cls = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0"><img src="${ctx.capture(file)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto"></div></div></div>`,
  };
}

/** Plate placement: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);

export function acts(p, names) {
  return `<div class="acts" id="${p}-acts"><span class="al" id="${p}-al">REPOS ACTING</span>${names.map((n, i) => `<span class="rp" id="${p}-a${i}">${n}</span>`).join("")}</div>`;
}

export const actsCss = (sc) => `
${sc} .acts { position: absolute; left: 120px; top: 202px; display: flex; align-items: center; gap: 12px; }
${sc} .acts .al { font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-right: 6px; }
${sc} .acts .rp { padding: 7px 16px 7px 14px; border: 1.5px solid var(--link); border-radius: 999px; background: var(--surface); font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .acts .rp::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--link); margin-right: 10px; vertical-align: 2px; }
`;

/** A record card: a header (source) and pre-formatted lines. */
export function card(ctx, id, head, lines, { cls = "", style = "" } = {}) {
  const e = ctx.esc;
  const body = lines
    .map((l, i) => {
      if (l === "") return `<div class="gap"></div>`;
      const t = typeof l === "string" ? { t: l } : l;
      return `<div class="ln${t.c ? " " + t.c : ""}" id="${id}-l${i}">${t.h ?? e(t.t)}</div>`;
    })
    .join("");
  return `<div class="card ${cls}" id="${id}" style="${style}"><div class="hd">${head}</div><div class="bd">${body}</div></div>`;
}

export const cardCss = (sc, { size = 20, lh = 1.5 } = {}) => `
${sc} .card { position: absolute; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .card .hd { height: 44px; display: flex; align-items: center; gap: 14px; padding: 0 20px; border-bottom: 1.5px solid var(--line); font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .card .hd b { font-weight: 600; color: var(--ink); letter-spacing: 1px; }
${sc} .card .bd { padding: 16px 22px 18px; font: 400 ${size}px/${lh} "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
${sc} .card .ln { white-space: pre; position: relative; }
${sc} .card .ln.m { color: var(--muted); }
${sc} .card .ln.c { color: var(--ink2); }
${sc} .card .gap { height: 10px; }
${sc} .card em { font-style: normal; color: var(--link); }
${sc} .card .k { color: var(--ink2); }
${sc} .card u { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

export const termCss = (sc, { size = 23, lh = 37 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .term .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .term .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .term .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .term .body { padding: 26px 34px; font: 400 ${size}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
${sc} .term .ln { height: ${lh}px; white-space: pre; position: relative; }
${sc} .term .ps { color: var(--link); }
${sc} .term .o { color: var(--ink2); }
${sc} .term .gap { height: 16px; }
${sc} .term .ex { position: absolute; right: 0; top: 0; font: 500 15px/${lh}px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${sc} .term .ex.bad { color: var(--link); }
`;
