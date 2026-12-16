// bulbs: at night the light hangs from above, one bulb on a cord over each of the five desks.
//
//   node assets/plates/src/bulbs.mjs

import { CX, JOBS, TAG } from "./stage-geo.mjs";
import { bulb, writeStage } from "./stage.mjs";

writeStage("bulbs", "One bulb over each desk", Object.fromEntries(JOBS.map((j, i) => [`b-${j}`, bulb(CX[i], TAG.y + TAG.h + 8, 190)])));
