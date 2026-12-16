// Drawn things that come back in several plates and scenes: the counting wheel and the browser
// tab. Each returns SVG strings in its own small coordinates.
import { circle, line, path_, rect, P, hatchCircle } from "./lib.mjs";

/** A surveyor's counting wheel, hub at (0,0), rim radius 100. `turn` holds what rolls. */
export function wheel() {
  const turn = [], still = [];
  turn.push(circle(0, 0, 100), circle(0, 0, 91), circle(0, 0, 17));
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5, c = Math.cos(a), s = Math.sin(a), nx = -s * 3.2, ny = c * 3.2;
    turn.push(path_(`M${P(17 * c + nx, 17 * s + ny)}L${P(91 * c + nx * 0.5, 91 * s + ny * 0.5)}M${P(17 * c - nx, 17 * s - ny)}L${P(91 * c - nx * 0.5, 91 * s - ny * 0.5)}`));
  }
  let t = "";
  for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30; t += `M${P(93.5 * Math.cos(a), 93.5 * Math.sin(a))}L${P(97.5 * Math.cos(a), 97.5 * Math.sin(a))}`; }
  turn.push(path_(t));
  // one spoke is marked, so the turning shows
  const mark = [circle(66 * Math.cos(-1.2566), 66 * Math.sin(-1.2566), 8)];
  // the fork, the stick and the handle lean back; the dial that counts sits on the stick
  still.push(path_(`M${P(-8, -2)}L${P(-50, -134)}L${P(-100, -300)}`), path_(`M${P(8, -4)}L${P(-34, -138)}L${P(-85, -304)}`));
  still.push(circle(0, 0, 8));
  still.push(path_(`M${P(-100, -300)}C${P(-106, -320)} ${P(-122, -328)} ${P(-146, -322)}L${P(-151, -308)}C${P(-130, -309)} ${P(-114, -308)} ${P(-100, -300)}`));
  still.push(path_(`M${P(-85, -304)}C${P(-95, -330)} ${P(-120, -343)} ${P(-150, -336)}L${P(-146, -322)}`));
  const D = { x: -62, y: -196, r: 34 };
  const dial = [circle(D.x, D.y, D.r), circle(D.x, D.y, D.r - 6)];
  let tk = "";
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; tk += `M${P(D.x + 21 * Math.cos(a), D.y + 21 * Math.sin(a))}L${P(D.x + 26 * Math.cos(a), D.y + 26 * Math.sin(a))}`; }
  dial.push(path_(tk));
  const hand = [path_(`M${P(D.x, D.y)}L${P(D.x, D.y - 19)}`)];
  return { turn, mark, still, dial, hand, D };
}

/** A browser tab: a window with one tab, at (x, y), w by h. */
export function tab(x, y, w, h, bar = 34, tw = 120) {
  const r = 10;
  return {
    frame: [
      path_(`M${P(x + r, y + bar)}L${P(x + w - r, y + bar)}Q${P(x + w, y + bar)} ${P(x + w, y + bar + r)}L${P(x + w, y + h - r)}Q${P(x + w, y + h)} ${P(x + w - r, y + h)}L${P(x + r, y + h)}Q${P(x, y + h)} ${P(x, y + h - r)}L${P(x, y + bar + r)}Q${P(x, y + bar)} ${P(x + r, y + bar)}Z`),
      path_(`M${P(x + 18, y + bar)}L${P(x + 26, y + 8)}Q${P(x + 28, y)} ${P(x + 36, y)}L${P(x + 26 + tw, y)}Q${P(x + 34 + tw, y)} ${P(x + 36 + tw, y + 8)}L${P(x + 44 + tw, y + bar)}`),
    ],
    cross: [path_(`M${P(x + tw + 10, y + 13)}L${P(x + tw + 20, y + 23)}M${P(x + tw + 20, y + 13)}L${P(x + tw + 10, y + 23)}`)],
  };
}
void hatchCircle; void line; void rect;
