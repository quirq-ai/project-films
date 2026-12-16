// Plate "server": the game's computer, a rack with one window. What stands in the window is the
// stage's business: a table, an hourglass, or one number.
// Keyed groups: body, units (disks, lamp, power button), frame (the window's frame, over what is inside).
import { P, r1, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BODY as B, BUTTON, LAMP, LOWU, TOPU, WIN as W } from "./server-geo.mjs";
import { C, L } from "./stone.mjs";

const box = (x, y, w, h, r) => `M${P(x + r, y)}H${r1(x + w - r)}Q${P(x + w, y)} ${P(x + w, y + r)}V${r1(y + h - r)}Q${P(x + w, y + h)} ${P(x + w - r, y + h)}H${r1(x + r)}Q${P(x, y + h)} ${P(x, y + h - r)}V${r1(y + r)}Q${P(x, y)} ${P(x + r, y)}Z`;
const body = [];
for (const x of [B.x + 40, B.x + B.w - 112]) body.push(L(`M${P(x, B.y + B.h - 2)}h72l-5,14h-62Z`, 2, "iron"));
// the right side, seen a little from the left
body.push(L(`M${P(B.x + B.w - 4, B.y + 6)}l20,13V${B.y + B.h - 19}l-20,14Z`, 2, "stone"), L(Array.from({ length: 47 }, (_, i) => `M${P(B.x + B.w + 1, B.y + 20 + i * 12.2)}l12,${i < 23 ? 5 : 3}`).join(""), 0.9));
body.push(L(box(B.x, B.y, B.w, B.h, 9), 3, "plain"));
// the two posts of the rack, with their rows of holes
let holes = "";
for (const x of [B.x + 25, B.x + B.w - 25]) {
  body.push(L(`M${P(x - 15, B.y + 10)}h30V${B.y + B.h - 10}h-30Z`, 1.3, "stone"));
  for (let y = B.y + 24; y < B.y + B.h - 18; y += 19.2) holes += `M${P(x - 4, y)}h8v8h-8Z`;
}
body.push(L(holes, 1.1, "air"));

// a unit: a front plate with two screws in the posts
const unit = (u) => [L(box(u.x - 8, u.y, u.w + 16, u.h, 4), 1.9, "plain"), ...[u.x - 24, u.x + u.w + 24].flatMap((x) => [C(x, u.y + u.h / 2, 5, 1.4, "plain"), L(`M${P(x - 3.2, u.y + u.h / 2 + 3.2)}l6.4,-6.4`, 1.1)])];
const units = [...unit(TOPU), ...unit(LOWU)];
// the disks
let grip = "";
for (let i = 0; i < 12; i++) {
  const x = TOPU.x + 8 + i * 44.6, y = TOPU.y + 7, w = 39, h = TOPU.h - 14;
  units.push(L(box(x, y, w, h, 3), 1.3, "stone"));
  grip += `M${P(x + 6, y + 8)}h18M${P(x + 6, y + 14)}h18M${P(x + 6, y + 20)}h18M${P(x + w - 7, y + 7)}v${h - 14}`;
}
units.push(L(grip, 1));
for (let i = 0; i < 3; i++) units.push(C(TOPU.x + 570 + i * 26, TOPU.y + TOPU.h / 2, 6.5, 1.4, i ? "air" : "plain"));
units.push(L(`M${P(TOPU.x + 648, TOPU.y + 12)}v${TOPU.h - 24}`, 3));
// below: slots for the air, the lamp and the power button
let slots = "";
for (let x = LOWU.x + 12; x < LOWU.x + 470; x += 13) slots += `M${P(x, LOWU.y + 11)}v${LOWU.h - 22}`;
units.push(L(slots, 3.4, "slot"), C(LAMP.x, LAMP.y, LAMP.r + 3.5, 1.5, "plain"), C(BUTTON.x, BUTTON.y, BUTTON.r, 1.8, "plain"));
units.push(L(`M${P(BUTTON.x, BUTTON.y - 8)}v8M${P(BUTTON.x - 5.2, BUTTON.y - 4.6)}A7.2,7.2 0 1 0 ${P(BUTTON.x + 5.2, BUTTON.y - 4.6)}`, 2.1));

// the window's frame
const f = 8, frame = [L(`${box(W.x - f, W.y - f, W.w + 2 * f, W.h + 2 * f, 5)}M${P(W.x, W.y)}v${W.h}h${W.w}v${-W.h}Z`, 2, "ring")];
writePlate("server", "The game's computer: a server", {});
appendKeyed("server", { body: { w: 2, items: body }, units: { w: 2, items: units }, frame: { w: 2, items: frame } });
