// The hourglass, once: dashed in frame 02 (what you imagine), solid in frames 07 and 12 (the server
// that counts). Around (0, 0), 428 high. at(k) scales it.
import { P, r1, rand } from "./lib.mjs";

export const glassArt = (k = 1) => {
  const q = (x, y) => P(x * k, y * k), n = (v) => r1(v * k);
  const bulb = (m) => `M${q(-82, -184 * m)}C${q(-104, -118 * m)} ${q(-84, -58 * m)} ${q(-20, -20 * m)}C${q(-11, -13 * m)} ${q(-8, -8 * m)} ${q(-8, 0)}`;
  const bulbR = (m) => `M${q(82, -184 * m)}C${q(104, -118 * m)} ${q(84, -58 * m)} ${q(20, -20 * m)}C${q(11, -13 * m)} ${q(8, -8 * m)} ${q(8, 0)}`;
  const cap = (m) => `M${q(-132, -214 * m)}h${n(264)}v${n(22 * m)}h${n(-264)}Z`, cap2 = (m) => `M${q(-118, -192 * m)}h${n(236)}v${n(9 * m)}h${n(-236)}Z`;
  const post = (x) => `M${q(x - 6, -183)}V${n(183)}h${n(12)}V${n(-183)}Z`;
  const knots = [-104, 0, 104].map((y) => [-112, 112].map((x) => `M${q(x - 9, y - 6)}h${n(18)}v${n(12)}h${n(-18)}Z`).join("")).join("");
  // the glass as one closed shape, for the light behind it
  const full = `M${q(-82, -184)}C${q(-104, -118)} ${q(-84, -58)} ${q(-20, -20)}C${q(-6, -11)} ${q(-6, 11)} ${q(-20, 20)}C${q(-84, 58)} ${q(-104, 118)} ${q(-82, 184)}H${n(82)}C${q(104, 118)} ${q(84, 58)} ${q(20, 20)}C${q(6, 11)} ${q(6, -11)} ${q(20, -20)}C${q(84, -58)} ${q(104, -118)} ${q(82, -184)}Z`;
  // sand: nearly all of it still above, a little already below
  const top = `M${q(-95.500, -134)}Q${q(0, -127)} ${q(95.500, -134)}C${q(95, -88)} ${q(72, -50)} ${q(20, -20)}C${q(12, -14)} ${q(5, -8)} ${q(4, 0)}H${n(-4)}C${q(-5, -8)} ${q(-12, -14)} ${q(-20, -20)}C${q(-72, -50)} ${q(-95, -88)} ${q(-95.500, -134)}Z`;
  const heap = `M${q(-46, 183)}Q${q(-18, 178)} ${q(0, 160)}Q${q(18, 178)} ${q(46, 183)}Z`;
  // the same sand when the glass lies on its side (turned a quarter to the right): it has run to the lower wall
  const topSide = `M${q(66, -184)}L${q(82, -184)}C${q(104, -118)} ${q(84, -58)} ${q(20, -20)}C${q(11, -13)} ${q(8, -8)} ${q(8, -2)}L${q(-2, -14)}C${q(-30, -30)} ${q(-66, -62)} ${q(-72, -104)}L${q(-72, -184)}Z`;
  const heapSide = `M${q(66, 184)}C${q(84, 160)} ${q(93, 130)} ${q(91, 104)}Q${q(82, 140)} ${q(58, 184)}Z`;
  // grains: one short stroke each, inside the sand
  let dots = "";
  for (let i = 0; i < 330; i++) { const y = -128 + rand(i, 1) * 118, h = y < -60 ? 92 - Math.max(0, y + 100) * 0.35 : 78 * Math.max(0.05, (-12 - y) / 48), x = (rand(i, 2) * 2 - 1) * Math.max(0, h - 5); if (y < -14) dots += `M${q(x, y)}h${n(1.300)}`; }
  for (let i = 0; i < 26; i++) { const x = (rand(i, 5) * 2 - 1) * 34, y = 181 - rand(i, 6) * 15 * (1 - Math.abs(x) / 46); dots += `M${q(x, y)}h${n(1.300)}`; }
  let gleam = `M${q(-84, -168)}C${q(-93, -128)} ${q(-84, -92)} ${q(-64, -66)}M${q(-64, 70)}C${q(-84, 96)} ${q(-92, 130)} ${q(-85, 166)}M${q(-76, -160)}C${q(-82, -134)} ${q(-78, -110)} ${q(-68, -92)}`;
  let wood = "";
  for (let i = 0; i < 9; i++) wood += `M${q(-124 + rand(i, 8) * 150, -211 + i * 2.1)}h${n(30 + rand(i, 9) * 70)}M${q(-124 + rand(i, 10) * 150, 195 + i * 2.1)}h${n(30 + rand(i, 11) * 70)}`;
  for (const x of [-112, 112]) wood += `M${q(x + 2.600, -178)}V${n(-114)}M${q(x + 2.600, -94)}V${n(-10)}M${q(x + 2.600, 10)}V${n(94)}M${q(x + 2.600, 114)}V${n(178)}`;
  return { bulbs: [bulb(1), bulbR(1), bulb(-1), bulbR(-1)], full, caps: [cap(1), cap(-1)], caps2: [cap2(1), cap2(-1)], posts: [post(-112), post(112)], knots, top, heap, topSide, heapSide, dots, gleam, wood };
};
