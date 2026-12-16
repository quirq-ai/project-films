// Motion that several scenes share. The build turns a scene's `motion` into text, so nothing
// outside it exists in the page. withKit makes one text of the scene's motion, the helpers it
// uses (H) and the constants they read (G).

const src = (f) => {
  const s = f.toString().trim();
  return /^(async\s+)?function\b|^\(|^[A-Za-z_$][\w$]*\s*=>/.test(s) ? s : `function ${s}`;
};
export const withKit = (fn, helpers = {}, consts = {}) => {
  const text = `function (tl, S, T, k, seg, el) {
  const G = ${JSON.stringify(consts)};
  const H = { ${Object.entries(helpers).map(([n, f]) => `${n}: ${src(f)}`).join(",\n")} };
  return (${src(fn)})(tl, S, T, k, seg, el, H, G);
}`;
  return { toString: () => text };
};

/** Give every shape in hand-written SVG the pathLength the draw-on needs. */
export const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
