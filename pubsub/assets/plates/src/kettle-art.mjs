// The kettle as markup, for a place where it moves or is filled: an accent drawing on a plain ground.
import { Sheet, r1 } from "./ink.mjs";
import { kettle } from "./parts.mjs";
export function kettleArt(x, y, s = 1, { w = 2.4, dw = 1.2, cls = "a", fill = "" } = {}) {
  const k = new Sheet("k", "k");
  kettle(k, x, y, s, { m: "m", d: "d", w, dw });
  const body = k.items.map((it) => `<path class="${cls}" stroke-width="${it.w ?? w}" d="${it.sh.map((q) => "M" + q.pts.map((p) => p.map(r1).join(",")).join("L") + (q.closed ? "Z" : "")).join("")}"/>`).join("");
  return (fill ? `<path class="${fill}" stroke="none" d="${kettleShape(x, y, s)}"/>` : "") + body;
}
/** The kettle's outline as one filled shape (body, lid and spout). */
export const kettleShape = (x, y, s) => {
  const p = (d) => d.replace(/-?\d+(\.\d+)? -?\d+(\.\d+)?/g, (m) => { const [a, b] = m.split(" ").map(Number); return `${r1(x + a * s)} ${r1(y + b * s)}`; });
  return p("M-50 0C-64 -4 -70 -26 -62 -48C-56 -66 -42 -78 -29 -82C-26 -95 -12 -100 0 -100C12 -100 26 -95 29 -82C42 -78 50 -70 56 -58C70 -62 75 -74 88 -86L101 -76C84 -60 78 -36 62 -32C64 -20 60 -4 50 0L41 8L-41 8Z");
};
