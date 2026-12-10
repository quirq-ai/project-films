// Shared pieces for the Quirq Wiki film.
//
// globe(): the wiki's own mark, the globe with Q, λ, q, あ and W, redrawn as line work from its
// source (quirq-ai/wiki src/components/Wordmark.astro, viewBox 0 0 68 68): the same circle, the
// same seams, the same five glyphs in the same places, in the film's ink instead of its grey
// gradient, so it can draw itself on.
//
// NOLIG: JetBrains Mono joins "--", "==", "<!--" and "-->" into ligatures; one of them looks
// like a long dash. Every mono line in this film is set without them.

export const NOLIG = `
.plate-svg .mono, .mono-nolig { font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
`;

export function globe(id) {
  return `<svg class="globe" id="${id}" viewBox="0 0 68 68" aria-hidden="true">
  <circle class="g-ring" pathLength="100" cx="33" cy="33" r="29"/>
  <path class="g-seam" pathLength="100" d="M7 22h11v-4h5v4h15v-4h5v4h15"/>
  <path class="g-seam" pathLength="100" d="M5 37h12v5h5v-5h17v5h5v-5h17"/>
  <path class="g-seam" pathLength="100" d="M12 50h14v-4h5v4h22"/>
  <path class="g-seam" pathLength="100" d="M23 7v14l-4 4 4 4v9"/>
  <path class="g-seam" pathLength="100" d="M42 7v14l4 4-4 4v9"/>
  <path class="g-seam" pathLength="100" d="M17 38v12l5 7"/>
  <path class="g-seam" pathLength="100" d="M44 38v12l-4 10"/>
  <path class="g-seam" pathLength="100" d="M31 48v14"/>
  <g class="g-gl" text-anchor="middle"><text x="30" y="18" font-size="12">Q</text><text x="13" y="34" font-size="11">λ</text><text x="32" y="37" font-size="18">q</text><text x="52" y="34" font-size="12">あ</text><text x="31" y="58" font-size="12">W</text></g>
</svg>`;
}

/** CSS for a globe drawn in the film's ink. */
export const GLOBE_CSS = (scope) => `
${scope} .globe { position: absolute; overflow: visible; }
${scope} .globe .g-ring { fill: none; stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 100 110; }
${scope} .globe .g-seam { fill: none; stroke: var(--ink2); stroke-width: 0.75; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
${scope} .globe .g-gl text { font-family: var(--display), serif; fill: var(--ink); }
`;

// The Main Page as the open shows it (1x capture pixels of home@2x.png, 10 Dec 2026): the
// header, the title, the welcome box with its three numbers, the tops of the two panels below.
// The crop stops above the featured description, which uses an em dash.
export const HOME_CROP = { x: 30, y: 20, w: 1300, h: 548 };
export const HOME_M = { x: 260, y: 216, w: 1400 };

/** The open's framing of the Main Page: tight on the welcome box (x 288 to 1308, y 258 to 412),
 *  which fills the mount. Local (inside the mount) pixels; o is the transform origin. */
export function homeTight() {
  const C = HOME_CROP, M = HOME_M;
  const s = M.w / C.w, h = Math.round(C.h * s);
  const cx = (798 - C.x) * s, cy = (335 - C.y) * s;
  const Z = M.w / ((1308 - 288 + 40) * s);
  const lx = (x) => +((x - C.x) * s).toFixed(1), ly = (y) => +((y - C.y) * s).toFixed(1);
  return { s, h, lx, ly, Z: +Z.toFixed(3), tx: +(M.w / 2 - cx).toFixed(1), ty: +(h / 2 - cy).toFixed(1), o: `${cx.toFixed(1)}px ${cy.toFixed(1)}px` };
}

