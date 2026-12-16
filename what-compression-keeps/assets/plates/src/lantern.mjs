// lantern: THE LAMP ROOM, from close by: gallery, glass, the beehive of the lens, and the dome.
// The light itself is the scene's, because it goes out at 02:13 (frame 08).
//
//   node assets/plates/src/lantern.mjs

import { Sheet, writeSheet, hatch } from "./engrave.mjs";
import { tower, at, T, LANTERN } from "./tower-geo.mjs";

const sh = new Sheet(), p = at(LANTERN);
// the top of the shaft under the gallery, running out of the picture
const z0 = 496;
sh.add("main", [[p(-T.r1, T.neck), p(-T.r1 - 1, z0)], [p(T.r1, T.neck), p(T.r1 + 1, z0)]]);
sh.add("det", hatch([p(-T.r1, T.neck - 1), p(T.r1, T.neck - 1), p(T.r1, z0 + 3), p(-T.r1, z0 + 3)], 8, -60));
tower(sh, LANTERN);
writeSheet("lantern", "The lamp room of the lighthouse", sh);
