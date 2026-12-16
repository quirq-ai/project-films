// Plate "entry": the strip of the file that names the compiler (frame 15).
//
//   node assets/plates/src/entry.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { strip } from "./parts.mjs";
import { ENTRY } from "./compile-geo.mjs";

writePlate("entry", "The compiler's entry in the file", {});
appendKeyed("entry", { strip: { w: 2, items: strip(flat(0, 0, 1), ENTRY.x, ENTRY.y, ENTRY.w, ENTRY.h, 7).main } });
