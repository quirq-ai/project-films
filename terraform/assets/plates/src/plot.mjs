// plot: THE THREE THINGS, ON THE CLOUD. Each is drawn twice: dashed, as the file asks for it, and
// solid, as it stands once it is built. Frame 02 shows the first, frame 15 the second. The password
// hangs between two posts (the strip itself is src/scenes/_art.mjs).
//
//   node assets/plates/src/plot.mjs

import { plate } from "./plate.mjs";
import { STRIP, bucket, bucketPlan, cloud, drum, drumPlan, lines, pegs, seg } from "./shapes.mjs";
import { DECK, DRUM, PAIL, SIGN } from "./plot-geo.mjs";

const post = (x) => [seg(x, SIGN.y - 8, x, DECK.y + 12, "m", 5), lines([[x - 9, DECK.y + 13, x + 9, DECK.y + 13]], "m", 2.4)];
plate("plot", "A database, a place for photos and a password, on the cloud", {}, {
  cloud: cloud(DECK.x, DECK.y, DECK.rx, 42, 112, { seed: 12, back: 7, front: 8, rise: 0.7 }),
  pegs: [pegs(DRUM[0], DECK.y + 8, 178, 34), pegs(PAIL[0], DECK.y + 10, 178, 36), pegs(SIGN.x + STRIP(SIGN.cw).w / 2, DECK.y + 8, 430, 34)],
  drumP: drumPlan(...DRUM), drumB: drum(...DRUM),
  pailP: bucketPlan(...PAIL), pailB: bucket(...PAIL),
  posts: [post(SIGN.x + 26), post(SIGN.x + STRIP(SIGN.cw).w - 26)],
  // the same three asked for again, beside what stands there already (frame 15)
  againD: drumPlan(DRUM[0] + 34, DRUM[1] - 22, DRUM[2], DRUM[3]), againP: bucketPlan(PAIL[0] + 34, PAIL[1] - 20, PAIL[2]),
});
