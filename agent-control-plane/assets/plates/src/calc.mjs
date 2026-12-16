// calc: A CALCULATOR. bc, the one in the terminal that comes with the Mac, drawn as the adding
// machine it never was, so that nobody takes it for an agent. Frame 13 shows it big; the same
// figure stands small in the fifth room (house.mjs).
//
//   node assets/plates/src/calc.mjs
//
// Keys: calc, calcd (fine lines), crank.

import { Sheet, writeSheet } from "./engrave.mjs";
import { calculator, crank } from "./figures.mjs";
import { CALC } from "./geo.mjs";

const S = new Sheet();
calculator(S, "calc", CALC.x, CALC.y, CALC.s, { detail: "calcd" });
crank(S, "crank", CALC.x, CALC.y, CALC.s);
writeSheet("calc", "A calculator with a crank", S, {});
