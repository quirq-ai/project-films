// Geometry the tool wall shares with frame 07 (plate units, 1600x1000; mounted at 0.9 at 368,114).
// Three rows of lists on the left, one set of six tools on the right, one frame round both.
export const MOUNT = { s: 0.9, x: 368, y: 114 };
export const ROWS = [250, 452, 654].map((y) => ({ y, h: 176 })); // a row per language
export const SHEET = { x: 352, w: 588 }; // where the lists stand
export const WALL = { x: 1024, y: 250, w: 556, h: 580 }; // where the tools hang
export const FRAME = { x: 318, y: 176, r: 1596, b: 852 }; // the frame called LLVM
export const CELL = { w: WALL.w / 2, h: 202 };
// real passes of this run (lab/order.txt), and what each is for (docs/Passes.md @23.1.8)
export const TOOLS = [
  ["SROA", "fewer trips to memory"],
  ["SimplifyCFG", "fewer jumps"],
  ["InstCombine", "fewer, simpler steps"],
  ["GVN", "nothing done twice"],
  ["ADCE", "nothing unused"],
  ["LoopVectorize", "several at once"],
];
