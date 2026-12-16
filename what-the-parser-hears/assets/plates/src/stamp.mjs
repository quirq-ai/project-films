// stamp: WHAT A PROGRAM CAN SAY WHEN IT WAS TOLD WHAT TO EXPECT. The mark of a rubber stamp.
//
//   node assets/plates/src/stamp.mjs

import { rect, hatch, display, writePlate } from "./lib.mjs";
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
main.push(rect(6, 6, 308, 88, 9));
det.push(rect(14, 14, 292, 72, 5), hatch(18, 18, 22, 64, 6, -50), hatch(280, 18, 22, 64, 6, -50));
lbl.push(display(160, 69, "REFUSED", { anchor: "middle", size: 56 }).replace("<text ", '<text letter-spacing="4" '));
writePlate("stamp", "Refused", { con, main, det, acc, lbl });
onScreen("stamp");
