// 01 · Your move. A real move on the live board, against the club player (the page's default),
// captured state by state at 2x on 10 Dec 2026 (FACTS.md, f1-seq-0..3): black has just taken
// on c3 (7...Nxc3); on "Make" the b2 pawn is touched (its dots and the red ring on c3); on
// "move" it takes (8.bxc3) and the page reads "they are thinking…"; on "plays" the reply lands
// (8...Nc6) with the readout "depth 3 · 15,824 positions · 10 ms", and the HUD's POSITIONS
// takes it. The states are real; the time between them is the film's (the real reply came
// about 190 ms after the move). The crop stops above the page's status line (its em dash).

import { mount } from "./_nc.mjs";

const CROP = { x: 0, y: 0, w: 1080, h: 740 };
const M = { x: 455, y: 166, w: 1010 };
const SEQ = ["f1-seq-0@2x.png", "f1-seq-1@2x.png", "f1-seq-2@2x.png", "f1-seq-3@2x.png"];

export default {
  id: "01",
  css: `
#s01 .mount .im { opacity: 0; }
#s01 .mount .im0 { opacity: 1; }
`,
  html(ctx) {
    const m = mount(ctx, SEQ, CROP, M, { id: "s01-m", iw: 1080 });
    return `<div class="rig" id="s01-rig" style="position:absolute;inset:0">${m.html}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    // the camera leans in on the board (its centre is about 31% across, 57% down the mount)
    tl.fromTo($("#s01-m-cam"), { scale: 1, transformOrigin: "31% 57%" }, { scale: 1.07, duration: T, ease: "sine.inOut" }, S);
    const touch = k.word(seg, "Make") - 0.05;
    const moved = k.word(seg, "move") + 0.3;
    const reply = k.word(seg, "plays") + 0.12;
    tl.fromTo($("#s01-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, touch);
    tl.fromTo($("#s01-m .im2"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, moved);
    tl.fromTo($("#s01-m .im3"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, reply);
    // the scene schedules its own counter, so it sets its opening value too (runtime.js:247-250)
    k.counter(S + 0.3, "POSITIONS", 16197, 1.4);
    k.counter(reply + 0.05, "POSITIONS", 15824, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("move") + 0.28, vol: 0.2 },
      { name: "tick", at: ctx.word("plays") + 0.14, vol: 0.22 },
    ];
  },
};
