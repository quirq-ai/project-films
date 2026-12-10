// Shared build-time pieces for the XO Cowork API scenes: CSS and markup only (a scene's motion
// is serialised on its own and can import nothing). The plate CSS, the mount and the XO mark
// follow the XO Space film's _xo.mjs, so the two films of the pair look alike.

/** The 1700x680 plates sit at 1:1 in the safe area; their keyed groups take the theme colours. */
export const PLATE_CSS = (s, top = 196) => `
${s} .cam { position: absolute; inset: 0; transform-origin: 960px 536px; }
${s} .pw { position: absolute; left: 110px; top: ${top}px; width: 1700px; height: 680px; }
${s} .plate-svg .X-ink { color: var(--ink); }
${s} .plate-svg .X-ink2 { color: var(--ink2); }
${s} .plate-svg .X-acc { color: var(--link); }
${s} .plate-svg .X-lbl { color: var(--ink2); }
${s} .plate-svg .X-lbl-ink { color: var(--ink); }
${s} .plate-svg .X-lbl-acc { color: var(--link); }
`;

/**
 * A crop of a real screen in a mount. CROP is in the screenshot's own pixels (1x, srcW wide),
 * M is the mount on the frame (x, y, w; the height follows the crop). X and Y map screenshot
 * pixels to frame pixels for callouts. `inner` is extra markup placed inside the moving
 * wrapper, in screenshot pixels (an <svg> sized by `layer`), so marks scroll with the screen.
 * The scene moves `${id}-cam` (inside the clip), never the mount.
 */
export function mount(ctx, file, CROP, M, { id, srcW = 1600, srcH = 1000, inner = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const left = (-CROP.x * s).toFixed(1), top = (-CROP.y * s).toFixed(1);
  const img = `<img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${left}px;top:${top}px;width:${(srcW * s).toFixed(1)}px;height:auto;max-width:none">`;
  const layer = inner
    ? `<svg class="callouts inshot" viewBox="0 0 ${srcW} ${srcH}" style="position:absolute;left:${left}px;top:${top}px;width:${(srcW * s).toFixed(1)}px;height:${(srcH * s).toFixed(1)}px;overflow:visible">${inner}</svg>`
    : "";
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="scam" id="${id}-cam" style="position:absolute;inset:0">${img}${layer}</div></div></div>`,
  };
}

/**
 * A typeset terminal: a title bar and mono lines. LINES is [[cls, text], ...]; inside a text,
 * {{key|words}} becomes <b id="${id}-key">words</b> so a scene can light up part of a line.
 * Line i gets id `${id}-l${i}`. Classes: c (a command), o (output), m (left out, muted),
 * h (a heading line of the program's own output).
 */
export function term(ctx, id, LINES, { title, x, y, w, lh = 38, size = 20 }) {
  const esc = ctx.esc;
  const body = LINES.map(([c, s], i) => {
    const html = s.split(/(\{\{[^}]+\}\})/).map((part) => {
      const m = part.match(/^\{\{([^|]+)\|(.*)\}\}$/);
      return m ? `<b id="${id}-${m[1]}">${esc(m[2])}</b>` : esc(part);
    }).join("");
    return `<div class="ln ${c}" id="${id}-l${i}">${html}</div>`;
  }).join("");
  const BAR = 54, PAD = 24;
  return {
    lineY: (i) => y + BAR + PAD + i * lh,
    mid: (i) => y + BAR + PAD + i * lh + lh / 2,
    bottom: y + BAR + 2 * PAD + LINES.length * lh + 4,
    html: `<div class="term" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${BAR + 2 * PAD + LINES.length * lh + 4}px">
  <div class="bar"><i></i><i></i><i></i><span>${esc(title)}</span></div>
  <div class="body" style="padding:${PAD}px 30px;font-size:${size}px;line-height:${lh}px">${body}</div>
</div>`,
  };
}

export const TERM_CSS = (s) => `
${s} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${s} .term .bar { height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${s} .term .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${s} .term .bar span { margin-left: 16px; font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${s} .term .body { font-family: "JetBrains Mono", monospace; font-weight: 400; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
${s} .term .ln { white-space: pre; }
${s} .term .ln.c { color: var(--link); }
${s} .term .ln.m { color: var(--muted); }
${s} .term .ln.h { color: var(--muted); }
${s} .term .ln b { position: relative; font-weight: 600; background: linear-gradient(var(--link), var(--link)) no-repeat 0 100% / calc(var(--u, 0) * 100%) 2.5px; padding-bottom: 3px; }
`;

/** Callout labels: a mono caption under the italic one, and a right-aligned variant. */
export const CALLOUT_CSS = (s) => `
${s} .callout-label.l { text-align: right; }
${s} .callout-label small { display: block; margin-top: 6px; font: 400 15px/1.2 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 1px; color: var(--muted); }
${s} .hl { fill: color-mix(in oklab, var(--link) 12%, transparent); stroke: none; }
`;

/** The XO mark (the product's chevrons, from brand/xo-logo.svg), one colour, drawable. */
export const MARK = (cls = "") =>
  `<svg class="xo-mark ${cls}" viewBox="20 150 455 200" fill="none" aria-hidden="true">` +
  [
    "36.99 165.84 118.47 247.31 31.16 334.61",
    "244.91 165.84 163.44 247.31 250.74 334.61",
    "328.12 165.06 246.65 246.53 333.95 333.84",
    "380.51 165.06 461.99 246.53 374.68 333.84",
  ]
    .map((p) => `<polyline pathLength="100" points="${p}"/>`)
    .join("") +
  `</svg>`;

export const MARK_CSS = (s) => `
${s} .xo-mark { display: block; overflow: visible; }
${s} .xo-mark polyline { stroke: var(--ink); stroke-width: 17; stroke-miterlimit: 10; stroke-dasharray: 100 110; }
`;
