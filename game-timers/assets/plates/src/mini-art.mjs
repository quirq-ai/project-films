// The castle again, small enough for a phone's screen or for a row of seven. Same parts in the same
// order as the large one (gatehouse, old tower behind it, keep with its flag pole, the new tower on
// the right), drawn with few, firm lines. Around (0, 0): the middle of its ground line, 300 wide at k = 1.
import { P, r1 } from "./lib.mjs";
import { C, L, teeth } from "./stone.mjs";

export const miniCastle = (k = 1, { tower = "none", w = 2.2, dial = true } = {}) => {
  const q = (x, y) => P(x * k, y * k), n = (v) => r1(v * k), t = (x, y, ww, c, h) => teeth(x * k, y * k, ww * k, c, h * k);
  const out = [], thin = Math.max(0.9, w * 0.55);
  const slot = (x, y, a, b) => L(`M${q(x - a / 2, y + b)}V${n(y + a / 2)}A${n(a / 2)},${n(a / 2)} 0 0 1 ${q(x + a / 2, y + a / 2)}V${n(y + b)}Z`, thin, "dark");
  // the old tower
  out.push(L(`M${q(-113, -10)}V${n(-132)}H${n(-85)}V${n(-10)}Z`, w, "wall"), slot(-99, -118, 6, 15), L(`M${q(-99, -172)}L${q(-119, -130)}H${n(-79)}Z`, w, "roof"), L(`M${q(-99, -172)}V${n(-188)}`, w));
  // the walls
  out.push(L(`${t(-66, -46, 30, 2, 7)}V0H${n(-66)}Z`, w, "wall"), L(`${t(30, -46, 46, 3, 7)}V0H${n(30)}Z`, w, "wall"));
  // the keep
  out.push(L(`M${q(8, -146)}V${n(-178)}`, w), L(`${t(0, -144, 17, 2, 6)}V${n(-130)}H0Z`, w, "wall"));
  out.push(L(`M${q(-36, 0)}V${n(-130)}H${n(30)}V0Z`, w, "wall"), L(`${t(-40, -130, 74, 5, 8)}V${n(-119)}H${n(-40)}Z`, w, "wall"), slot(-21, -112, 7, 14), slot(15, -112, 7, 14), slot(-21, -32, 7, 15), slot(15, -32, 7, 15));
  if (dial) out.push(L(`M${q(-27, -86)}h${n(48)}v${n(34)}h${n(-48)}Z`, thin, "plain"), L(`M${q(-20, -80)}A${n(17)},${n(17)} 0 0 0 ${q(14, -80)}M${q(-3, -80)}L${q(-16, -73)}M${q(-3, -80)}L${q(-11, -66)}M${q(-3, -80)}V${n(-63)}M${q(-3, -80)}L${q(5, -66)}M${q(-3, -80)}L${q(10, -73)}`, thin));
  // the gatehouse
  out.push(L(`${t(-124, -58, 42, 3, 7)}V0H${n(-124)}Z`, w, "wall"), L(`M${q(-113, 0)}V${n(-26)}A${n(10)},${n(10)} 0 0 1 ${q(-93, -26)}V0Z`, thin, "dark"));
  for (const x of [-142, -84]) out.push(L(`${t(x, -72, 20, 2, 7)}V0H${n(x)}Z`, w, "wall"), slot(x + 10, -54, 4, 13));
  // the new tower: a stump, a stump in its scaffold, or finished
  if (tower === "stump" || tower === "work") out.push(L(`M${q(76, 0)}V${n(-38)}l${P(10 * k, -4 * k)}v${n(4)}h${n(12)}v${n(4)}h${n(18)}V0Z`, w, "wall"));
  if (tower === "work") {
    for (const x of [64, 84, 108, 128]) out.push(L(`M${q(x, 0)}V${n(-126)}`, w));
    for (const y of [-30, -60, -90, -116]) out.push(L(`M${q(59, y)}H${n(133)}`, w * 1.15));
    out.push(L(`M${q(84, -126)}H${n(146)}M${q(142, -126)}V${n(-78)}`, thin), L(`M${q(137, -78)}h${n(10)}v${n(8)}h${n(-10)}Z`, thin, "wall"), L(`M${q(64, -30)}L${q(84, -58)}M${q(128, -60)}L${q(108, -88)}`, thin));
  }
  if (tower === "done") out.push(L(`M${q(96, -176)}V${n(-196)}`, w), L(`M${q(78, 0)}V${n(-122)}H${n(114)}V0Z`, w, "wall"), L(`M${q(96, -178)}L${q(77, -134)}H${n(115)}Z`, w, "roof"), L(`${t(73, -128, 46, 4, 7)}V${n(-118)}H${n(73)}Z`, w, "wall"), slot(94, -104, 6, 14), slot(100, -68, 6, 14), slot(92, -34, 6, 14));
  out.push(L(`M${q(-150, 0)}H${n(150)}`, w));
  return out.join("");
};
void C;
