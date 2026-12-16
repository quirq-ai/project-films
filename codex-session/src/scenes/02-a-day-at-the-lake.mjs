// 02: who and what. The window on the left, your files on the right. The cloths come off one by one,
// so that the three hours can be seen; friends.txt stands beside the plan from here on.
import { RUN } from "./_lab.mjs";
import { css, lab, motion, plate, tag, ttl, win } from "./_world.mjs";

export default {
  id: "02",
  css: `${css("#s02")}
#s02 .cur { opacity: .45; }`,
  html: (ctx) => `${tag(RUN, "THE PLAN IS MADE UP")}
${win("s02", { have: "" })}
${plate(ctx, "shelf")}
${lab("s02-files", 983, 314, "YOUR FILES")}
${ttl("s02-name", 122, 722, "Codex")}
${lab("s02-who0", 340, 733, "OPENAI'S CODING AGENT,")}${lab("s02-who1", 340, 763, "IN A TERMINAL, ON YOUR OWN COMPUTER")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    H.rise("#s02-win", S + 0.05, { y: 26, dur: 0.6 });
    H.engrave(".O-plank", S + 0.1, 0.8);
    H.engrave(".O-strip", S + 0.3, 0.6);
    H.engrave([".O-cloth0", ".O-cloth1", ".O-cloth2"], S + 0.15, 1.0, { each: 0.1 });
    H.show([".O-clock0", ".O-clock1", ".O-clock2"], S + 1.5, 0.01);
    H.engrave(".O-friends", S + 0.5, 1.0);
    [8, 10, 12].forEach((h, i) => H.set(i, h));
    H.rise("#s02-name", w("Codex") + 0.05, { y: 16, dur: 0.45 });
    H.rise(["#s02-who0", "#s02-who1"], w("helper"), { y: 10, dur: 0.4, stagger: 0.12 });
    // the box is where you type
    [0, 0.5, 1.0, 1.5].forEach((d) => { H.hide("#s02-cur", w("type") + d, 0.05, { from: 0.45 }); H.show("#s02-cur", w("type") + d + 0.25, 0.05, { to: 0.45, again: true }); });
    H.rise("#s02-files", w("your"), { y: 8, dur: 0.4 });
    H.hide("#s02-files", w("breakfast") - 0.3, 0.25); // before a cloth comes by
    // this file: its name, then its three lines, each with its clock
    H.draw(".O-plan .L-acc", w("This"), 0.7, 0);
    H.show(".O-plan .L-lbl", w("This") + 0.25, 0.3);
    [["breakfast", "eight"], ["swim", "ten"], ["lunch", "twelve"]].forEach(([name, hour], i) => {
      H.write(`.nm${i}`, w(name) - 0.05, 0.4);
      H.lift(`.O-cloth${i}`, w(name) + 0.08);
      H.hour(i, null, 0, w(hour) - 0.02, 0.2);
    });
  }),
  sfx: (ctx) => ["breakfast", "swim", "lunch"].map((x) => ({ name: "page", at: ctx.word(x) + 0.1, vol: 0.16 })),
};
