// The stage of the open (frames 02 to 05, and 18): your files. Three clocks on a shelf, one for each
// line of plan.txt, and friends.txt, a list of five names. Only Codex's work ever moves a clock.
import { SHELF } from "./places.mjs";
import { shelf } from "./things.mjs";
import { writeStage } from "./art.mjs";
writeStage("shelf", "Three clocks and a list of friends on a shelf", shelf(SHELF, { name: "plan.txt" }));
