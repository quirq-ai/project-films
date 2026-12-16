// The first and the last picture (frames 01, 09 and 20): the three clocks alone, under cloths at
// first. What is under them is the answer, so frame 01 leaves the clocks out.
import { TRIO } from "./places.mjs";
import { shelf } from "./things.mjs";
import { writeStage } from "./art.mjs";
writeStage("trio", "Three clocks on a shelf", shelf(TRIO, { card: false, name: "plan.txt" }));
