// 09: the change as it stands on the thread: one note with six lines. It says what the plan was and
// what it became. It isn't the plan, which stands on its own shelf.
import { NOTES, PLAN, RUN } from "./_lab.mjs";
import { A, TRIO, css, hours, art, motion, say, without } from "./_world.mjs";

const C = 868, y = 236, h = 440, X = 128; // the cord, and the note hung on it
const N = NOTES[6];
const row = (i, sign, name, at) => `<g class="r${sign === "+" ? "n" : "w"}${i}"><rect class="bx" x="${X + 48}" y="${y + 80 + (sign === "+" ? i + 3 : i) * 54}" width="448" height="48" rx="7"/>${A.text(X + 66, y + 115 + (sign === "+" ? i + 3 : i) * 54, `${sign}${name} ${at}`, { size: 36, weight: 500, cls: sign === "+" ? "" : "o" })}</g>`;

export default {
  id: "09",
  css: `${css("#s09")}
${hours("#s09", [1, 1, 1])}
#s09 .mid { position: absolute; left: 860px; width: 200px; top: 766px; text-align: center; font: italic var(--serif-w) 44px/52px var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html: (ctx) => `${ctx.fig(3, `THE CHANGE, AS CODEX WROTE IT DOWN · ${RUN}`)}
<div class="full">${without(ctx.plate("trio", "art"), ["cloth0", "cloth1", "cloth2"])}</div>
${art([A.cord([[C, 202], [C, 712]], { w: 14, p: 20, name: "big" }),
    A.slip({ hx: C, y, h, w: C + 46 - X, side: "L", seed: 6, inset: 46, cw: 14, cls: "n6", inner: `${A.text(X + 48, y + 54, "plan.txt", { size: 25, weight: 600 })}${PLAN.map((p, i) => row(i, "-", p, N.was[i])).join("")}${PLAN.map((p, i) => row(i, "+", p, N.now[i])).join("")}` }),
    `<g class="was"><path class="ac" d="M644,324H658V402M644,480H658V402M658,402H672"/></g><g class="now"><path class="ac" d="M644,486H658V564M644,642H658V564M658,564H672"/></g>`,
    `<g class="one"><ellipse class="ac" cx="${TRIO.cx[2]}" cy="468" rx="119" ry="135"/></g>`])}
${say("s09-was", 686, 376, "was", "acc")}${say("s09-now", 686, 538, "is now", "acc")}
<div class="place l" id="s09-a">the note</div><div class="mid" id="s09-m">is not</div><div class="place r" id="s09-b">the plan</div>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    [9, 11, 13].forEach((x, i) => H.set(i, x));
    H.engrave(".O-big", S + 0.05, 0.6);
    H.put(".n6", w("change") - 0.5, { dir: -1 });
    H.write([".rw0", ".rw1", ".rw2", ".rn0", ".rn1", ".rn2"], w("change") - 0.1, 0.35, 0.13);
    H.engrave(".O-plank", S + 0.1, 0.7);
    H.engrave(".O-strip", S + 0.25, 0.5);
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.15, 0.9, { each: 0.1 });
    H.show([".u0", ".u1", ".u2"], S + 0.7, 0.3);
    H.draw(".O-plan .L-acc", S + 0.9, 0.5, 0);
    H.show(".O-plan .L-lbl", S + 1.1, 0.3);
    // lunch was at twelve, now it's at one
    H.draw(".was", w("note") - 0.1, 0.4, 0.1); H.rise("#s09-was", w("note") + 0.1, { y: 8, dur: 0.3 });
    H.draw(".now", w("note") + 0.25, 0.4, 0.1); H.rise("#s09-now", w("note") + 0.45, { y: 8, dur: 0.3 });
    H.box(".rw2 .bx", w("lunch"));
    H.box(".rn2 .bx", w("now"));
    H.draw(".one", w("one") - 0.05, 0.5, 0);
    H.rise("#s09-a", w("note", 1) - 0.05, { y: 18, dur: 0.4 });
    H.rise("#s09-m", w("is", 2) - 0.02, { y: 10, dur: 0.35 });
    H.rise("#s09-b", w("plan") - 0.05, { y: 18, dur: 0.4 });
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("change") - 0.3, vol: 0.2 }],
};
