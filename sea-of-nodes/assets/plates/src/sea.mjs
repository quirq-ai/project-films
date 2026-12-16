// sea: what is left when the list goes. Open water to the horizon, in engraved rows that grow as
// they come nearer. The scenes float the barrels on it. Drawn in screen pixels (parts.mjs).
//
//   node assets/plates/src/sea.mjs

import { writePlate } from "./lib.mjs";
import { HY, screen, waves } from "./parts.mjs";

const con = [], main = [], det = [];
con.push(`<path d="M110 ${HY}H1810"/>`);
det.push(...waves(110, 1810, HY + 12, 872, { seed: 1 }));
writePlate("sea", "The sea: open water to the horizon", { con: screen(con), main, det: screen(det) });
