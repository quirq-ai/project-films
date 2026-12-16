// The shears that never close (frame 11). Two halves, so that the cord can pass between the blades.
import * as A from "./art.mjs";
const s = A.shears(1090, 411, 1.14, 12);
A.writeStage("shears", "Large tailor's shears, open", [`<g class="O O-back">${s.back}</g>`, `<g class="O O-front">${s.front}</g>`]);
