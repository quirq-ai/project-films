// Writes a plate of this film. Its shapes are given in screen coordinates (1920x1080): the plate
// is the 1600x1000 window that starts at (160, 60), so a plate mounted at MOUNT shows every mark
// exactly where it was drawn. Layers draw on together (k.drawPlate); groups are keyed parts that a
// scene draws on a word of its own.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writePlate } from "./lib.mjs";

export const MOUNT = { x: 160, y: 60, w: 1600, h: 1000 };
const on = (items) => (items?.length ? [`<g transform="translate(${-MOUNT.x} ${-MOUNT.y})">`, ...items.flat(9), "</g>"] : []);

export function plate(id, title, layers, groups = {}) {
  writePlate(id, title, Object.fromEntries(["con", "main", "det", "acc", "lbl"].map((l) => [l, on(layers[l])])));
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  const body = Object.entries(groups).map(([key, items]) => `<g class="K K-${key}" stroke-linecap="round" stroke-linejoin="round">\n${on(items).join("\n")}\n</g>`).join("\n");
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/<\/svg>\s*$/, `${body}\n</svg>\n`));
}
