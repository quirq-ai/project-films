// server: THE SERVER DOES NOT NEED THE FOLDERS. The cabinet of the trip plates on its own. Its bay stays
// empty: the scene puts the table and the finished pages there.
//
//   node assets/plates/src/server.mjs

import { line, hatch, writePlate } from "./lib.mjs";
import { RACK3 as R, BAY3 } from "./trip-geo.mjs";
import { rack } from "./trip-parts.mjs";

const K = rack(R, BAY3);
const con = [line(R.x - 50, R.y + R.h + 15, R.x + R.w + 62, R.y + R.h + 15), hatch(R.x - 40, R.y + R.h + 16, R.w + 92, 9, 8, -30)];
writePlate("server", "The server does not need the folders", { con, main: K.main, det: K.det, acc: [], lbl: [] });
