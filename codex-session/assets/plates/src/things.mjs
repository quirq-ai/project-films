// The plan as the plates show it: three clocks, a strip of paper with what each one is for, and
// friends.txt beside them. The hours a clock goes through are all here, t<clock>-<number>, and a
// scene shows one of them at a time.

import { path_ } from "./lib.mjs";
import * as A from "./art.mjs";

export const NAMES = ["breakfast", "swim", "lunch"];
export const HOURS = [["8:00", "9:00"], ["10:00", "11:00"], ["12:00", "1:00", "2:00"]];
export const FRIENDS = ["Mia", "Tom", "Jo", "Sam", "Lea"];

/** A shelf with the three clocks, their strip, and the cloths over them. g: places.mjs. */
export function shelf(g, { iron = true, cloths = true, card = true, name = "" } = {}) {
  const pitch = g.cx[1] - g.cx[0], out = [A.plank(g.x0, g.x1, g.y, { iron }), A.strip(g.cx, g.y + 6, pitch, NAMES)];
  g.cx.forEach((x, i) => out.push(A.under(i, x, g.y + 33, NAMES[i], HOURS[i], pitch > 190 ? {} : { size: 24, mono: 19 })));
  g.cx.forEach((x, i) => out.push(A.clock(x, g.y - 1.2 * g.R, g.R, i)));
  if (card) out.push(A.card(g.card.x, g.card.y, g.card.w, g.card.h, "friends.txt", FRIENDS, { name: "friends" }));
  if (name) out.push(named(g, name));
  if (cloths) g.cx.forEach((x, i) => out.push(A.cloth(x, g.y, g.R, i)));
  return out;
}
/** Which file this is: a line around the strip, and its name under it. */
export function named(g, name, y = g.y + 84) {
  const pitch = g.cx[1] - g.cx[0], a = g.cx[0] - pitch / 2 + 4, b = g.cx[2] + pitch / 2 - 4;
  return A.obj("plan", { acc: [path_(`M${a},${g.y + 6}H${b}V${g.y + 44}H${a}Z`)], lbl: [A.text((a + b) / 2, y, name, { size: 23, weight: 600, anchor: "middle", ls: 0.5 })] }, { w: { acc: 2.8 } });
}
