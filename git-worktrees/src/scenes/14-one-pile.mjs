// 14 · One pile for all five. The list of what they share gets one more row, and that one has no
// lock. Then the pile itself, a paper spike under the floor: login puts its half-written file on
// it, prices puts its own on top, and login takes back what is on top. Then the same tally as in
// 05 and 11, in the same place: 373 of 500 marks are blue again.

import { CX, FIVE, FLOOR, JOBS, PILE, SHOP, SPIKE, count, css, floor, grid, light, lit, motion, note, num, over, places, running, stage, stroke, tags, tally, threads } from "./_room.mjs";
import { branches } from "./13-one-branch.mjs";

const T = tally(PILE, "each agent"), RUN = running(T, "x");
const MARK = '<svg class="ic" viewBox="0 0 64 64" width="22" height="22" stroke-width="4.8"><path d="M32,4V54"/><path d="M14,58H50"/><path d="M10,42H54"/><path d="M10,28H54"/></svg>';

export default {
  id: "14",
  css: `${css("#s14")}${lit("#s14", [SHOP, ...Object.values(FIVE)])}
#s14 .row .old { display: none; }
#s14 .row .none { left: 148px; font-weight: 600; }
#s14 #s14-b-stash { color: var(--link); }
#s14 .t { position: absolute; left: 120px; white-space: pre; font: 400 40px/50px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s14 .t i { font-style: normal; color: var(--muted); }
#s14 .t b { font-weight: 600; color: var(--link); }
#s14 .got { width: 124px; z-index: 2; background: var(--link); border-color: var(--link); color: var(--surface); }`,
  html(ctx) {
    const Y = FLOOR + 13, R = 12;
    return `${light("s14")}${ctx.fig(9, "LOCAL RUN · ONE PILE FOR FIVE DESKS")}
${stage(ctx, "s14", "bulbs", "agents")}${threads("s14", 524)}
${over(JOBS.map((j, i) => { const x = CX[i] - 26, s = x < SPIKE.cx ? 1 : -1; return stroke(`M${x},526V${Y - R}Q${x},${Y} ${x + s * R},${Y}H${SPIKE.cx - s * R}Q${SPIKE.cx},${Y} ${SPIKE.cx},${Y + R}V${SPIKE.tip - 5}`, `s14-y-${j}`); }), "s14-lines")}
${stage(ctx, "s14", "desks", "cabinet")}${floor("s14")}${tags("s14")}
${branches("s14", "SHARED BY ALL FIVE DESKS", [["stash", MARK, "stash", '<span class="sha none">no lock</span>']])}
<div class="t" id="s14-c1" style="top:668px"><i>login$</i> git stash</div><div class="t" id="s14-c2" style="top:718px"><i>prices$</i> git stash</div><div class="t" id="s14-c3" style="top:768px"><i>login$</i> git stash pop</div><div class="t" id="s14-c4" style="top:818px">modified:   <b>prices.js</b></div>
${stage(ctx, "s14", "pile")}
<div class="cid got" id="s14-g1" style="left:${CX[0] - 62}px">prices.js</div><div class="cid got" id="s14-g2" style="left:${CX[1] - 62}px">login.js</div>
${places("s14-wait")}${grid("s14-grid", T)}
${num("s14-n", count(T, "x"), ["OF 500 TIMES", "SOMEBODY", "ELSE'S WORK"])}
${note("s14-note1", ["TWO DESKS AT THE SAME INSTANT:", "BOTH GOT THE SAME PIECE,", "199 TIMES OF 200"])}
${note("s14-note2", ["KEEP IT IN A COMMIT", "ON YOUR OWN BRANCH INSTEAD"])}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, eyes = $$("#s14-agents .eyes"), G = D.SPIKE;
    const type = (s, at, dur) => tl.fromTo(s, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: dur, ease: "steps(20)" }, at);
    // one thing they share has no guard
    H.rise("#s14-b-stash", w("thing") - 0.1, { y: 10, dur: 0.4 });
    H.show("#s14-b-stash .none", w("no", 0) - 0.1, 0.12);
    // the pile
    const p = w("one", 0) - 0.1;
    H.draw("#s14-pile .K-base", p, 0.6);
    H.draw("#s14-pile .K-needle", p + 0.3, 0.6);
    H.show("#s14-pile .K-f-login, #s14-pile .K-f-prices", p + 0.8, 0.1);
    type("#s14-c1", w("stash", 0) - 0.55, 0.6);
    // a sheet that is n times its size, its middle moved by (x, y): it scales from its top left corner
    const small = (x, y, n) => ({ x: x + ((1 - n) * (G.w + G.k)) / 2, y: y + ((1 - n) * G.d) / 2, scale: n });
    // a sheet leaves a desk, comes over the needle, and goes down on it
    const put = (job, i, at) => {
      const s = `#s14-pile .K-s-${job}`, dx = D.CX[i] - 64 - G.cx, dy = 452 - (G.y[i] - 20), up = G.tip - 34 - G.y[i];
      H.show(s, at, 0.1);
      H.to(s, at, 0.7, small(dx, dy, 0.17), { x: 0, y: up, scale: 1 }, { ease: "power2.inOut", first: true });
      H.to(s, at + 0.72, 0.2, { y: up }, { y: 0 }, { ease: "power2.in" });
      H.look(eyes[i], at - 0.1, [0, 0], [4, 5]);
    };
    put("login", 0, w("puts") - 0.1);
    type("#s14-c2", w("work", 0) - 0.15, 0.5);
    put("prices", 1, w("work", 0) + 0.2);
    // and takes back whatever is on top: from the pile to a desk, and what the desk has got
    const take = (job, i, to, at) => {
      const s = `#s14-pile .K-s-${job}`;
      H.to(s, at, 0.22, { y: 0 }, { y: G.tip - 30 - G.y[i] }, { ease: "power2.out" });
      H.to(s, at + 0.2, 0.62, { x: 0, y: G.tip - 30 - G.y[i], scale: 1 }, small(D.CX[to] - G.cx, 566 - (G.y[i] - 20), 0.35), { ease: "power2.inOut" });
      H.hide(s, at + 0.76, 0.1);
      H.show(`#s14-g${to + 1}`, at + 0.74, 0.1);
    };
    type("#s14-c3", w("takes") - 0.05, 0.7);
    H.look(eyes[0], w("takes") + 0.1, [4, 5], [6, 6]);
    take("prices", 1, 0, w("top") - 0.35);
    H.show("#s14-c4", w("top") + 0.35, 0.1);
    H.look(eyes[0], w("top") + 0.6, [6, 6], [0, 6]);
    // one pile for all five desks
    H.hide("#s14-threads", w("one", 1) - 0.1, 0.4, { to: 0.22 });
    D.JOBS.forEach((j, i) => H.line("#s14-y-" + j, w("all") - 0.1 + i * 0.16, 0.6));
    // so the old trouble is back
    const so = w("so") - 0.15;
    take("login", 0, 1, so);
    H.hide("#s14-lines, #s14-c1, #s14-c2, #s14-c3, #s14-c4", so + 0.15, 0.3);
    H.hide("#s14-pile", so + 0.8, 0.2);
    H.hide("#s14-lh, #s14 .row", so + 0.3, 0.3);
    H.hide("#s14-threads", so + 0.6, 0.4, { from: 0.22, to: 1 });
    const a = w("trouble") + 0.1, d = 1.5;
    H.show("#s14-wait", a - 0.25, 0.25);
    H.rounds("#s14-grid", a, d);
    H.hide("#s14-wait", a + d, 0.3);
    H.show("#s14-n", a - 0.05, 0.25);
    H.runs("#s14-n-n", a, d, D.RUN);
    eyes.forEach((e, i) => H.look(e, w("somebody") - 0.1 + i * 0.05, i === 0 ? [0, 6] : i === 1 ? [4, 5] : [0, 0], [i < 3 ? 6 : -6, 2]));
    // small print: what can go worse, and the way out
    const n1 = w("back", 1) - 0.1, n2 = n1 + 4.3;
    H.rise("#s14-note1", n1, { y: 10 });
    H.hide("#s14-note1", n2 - 0.2, 0.2);
    H.rise("#s14-note2", n2, { y: 10 });
  }, { JOBS, CX, SPIKE, RUN }),
  sfx(ctx) {
    const a = ctx.word("trouble") + 0.1;
    return [{ name: "keys", at: ctx.word("stash", 0) - 0.5, vol: 0.16 }, { name: "seal", at: ctx.word("puts") + 0.82, vol: 0.24 }, { name: "seal", at: ctx.word("work", 0) + 1.12, vol: 0.24 }, { name: "keys", at: ctx.word("takes") - 0.05, vol: 0.16 }, { name: "page", at: ctx.word("top") - 0.3, vol: 0.28 }, { name: "page", at: ctx.word("so") - 0.1, vol: 0.2 }, ...Array.from({ length: 8 }, (_, i) => ({ name: "tick", at: a + (1.5 * (i + 0.4)) / 8, vol: 0.08 }))];
  },
};
