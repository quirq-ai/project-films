// The two programs of chapter II, as two hands: the desk's (a dark sleeve, from the left) and the
// shelf check's (a striped dust coat, from the right). They are the same two hands, at the same two
// places, in 09, 10 and 12, so that in 12 the only new thing is the turnstile between them.
//
// Each hand comes in two parts, behind the paper and in front of it: the palm and the fingers are
// behind, the thumb is in front. Drawn once, wrist to the right, gripping an edge at (0, 0); the
// drawing is the one of the publish and subscribe film, with other sleeves.

const BACK = `<path class="hf" d="M-70 -34C-50 -46 -18 -50 4 -52C30 -58 52 -58 72 -48C94 -38 110 -30 138 -28L138 46C114 50 96 60 76 63C50 68 16 64 -8 54C-30 46 -56 40 -70 34Z"/><path class="hl" d="M-8 -18C14 -24 34 -28 52 -26M8 40C26 48 44 52 62 50M78 -36C84 -30 88 -22 90 -14M84 54C94 48 106 44 120 43M76 47C88 40 102 37 118 36M92 -30C100 -24 108 -20 118 -19"/>`;
const THUMB = `<path class="hf" d="M84 24C66 -8 40 -22 12 -21C-12 -20 -34 -19 -52 -13C-68 -8 -69 10 -53 14C-34 19 -12 17 6 22C28 28 46 40 60 50"/><path class="hn" d="M-62 -2C-58 -9 -44 -12 -33 -10C-29 -4 -29 4 -33 9C-44 11 -56 9 -61 5C-63 3 -63 0 -62 -2Z"/><path class="hl" d="M-6 -15C-1 -8 -1 8 -6 14M1 -14C6 -7 6 8 1 15M22 -12C34 -8 46 0 54 9M20 18C30 20 42 27 50 35"/>`;
const CUFF = `<path class="hf" d="M130 -42L172 -45L172 64L130 61Z"/><path class="hl" d="M137 -42V61M165 -45V63"/><circle class="hl" cx="151" cy="42" r="4.6"/>`;
const len = 900; // the sleeve runs on past the edge of the picture, also when the hand reaches the drawer
const stripes = Array.from({ length: 22 }, (_, i) => { const x = 188 + i * 33; return `M${x} ${-52 - (x - 172) * 0.07}V${69 + (x - 172) * 0.07}`; }).join("");
const SLEEVE = {
  desk: `<path class="hd1" d="M172 -54L${len} -110L${len} 124L172 73Z"/><path class="hd2" d="M186 -46L${len} -100M186 65L${len} 114M214 -6C260 -10 300 -2 340 8M230 30C280 26 320 34 372 46M470 -20C530 -16 590 -4 660 8"/>`,
  shelves: `<path class="hf" d="M172 -54L${len} -110L${len} 124L172 73Z"/><path class="hs" d="${stripes}"/><path class="hl" d="M172 -54L172 73"/>`,
  // the owner's: a plain light coat, with a seam and three buttons
  owner: `<path class="hf" d="M172 -54L${len} -110L${len} 124L172 73Z"/><path class="hl" d="M196 -56V75M206 -57V76M206 8C300 2 400 4 ${len} -2"/><circle class="hl" cx="228" cy="56" r="5"/><circle class="hl" cx="250" cy="58" r="5"/><circle class="hl" cx="272" cy="60" r="5"/>`,
};
export const handCss = (sc) => `
${sc} .hf { fill: var(--bg); stroke: var(--ink); stroke-width: 2.4; }
${sc} .hl { stroke: var(--ink2); stroke-width: 1.5; }
${sc} .hn { fill: color-mix(in oklab, var(--ink) 7%, var(--bg)); stroke: var(--ink); stroke-width: 1.6; }
${sc} .hd1 { fill: color-mix(in oklab, var(--ink) 82%, var(--bg)); stroke: var(--ink); stroke-width: 2.4; }
${sc} .hd2 { stroke: color-mix(in oklab, var(--ink) 50%, var(--bg)); stroke-width: 1.6; }
${sc} .hs { stroke: color-mix(in oklab, var(--ink) 62%, var(--bg)); stroke-width: 9; stroke-linecap: butt; }
`;
/** One part ("back" or "front") of a hand at (x, y). who: "desk" comes from the left, "shelves" from the right. */
export const hand = (who, part, x, y, { s = 0.92, rot } = {}) => {
  const f = who === "desk" ? -1 : 1, r = rot ?? (who === "desk" ? -8 : 8);
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f * s} ${s})">${part === "back" ? SLEEVE[who] + BACK + CUFF : THUMB}</g>`;
};
