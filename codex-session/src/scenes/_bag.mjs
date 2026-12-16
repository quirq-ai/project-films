// bag.txt, the packing list: the part that was fine (frames 03 and 04).
import { BAG } from "./_lab.mjs";
import { A } from "./_world.mjs";
export const bag = () => {
  const x = 1000, y = 742, w = 470, h = 50;
  return A.obj("bag", {
    F: [A.rect(x, y, w, h)], main: [A.rect(x, y, w, h)],
    lbl: [A.text(x + 20, y + 32, "bag.txt", { size: 20, weight: 600 }), A.text(x + 130, y + 33, BAG.join(", "), { f: "serif-i", size: 28 })],
    acc: [`<path class="ok" d="M${x + w - 62},${y + 24}l12,13l24,-28"/>`],
  }, { w: { main: 2, acc: 4 } });
};
