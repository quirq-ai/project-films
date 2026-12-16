// 04: taking back is three keys. The words go back into the box and the answer goes. The cloths fall
// again: what happened to the plan waits for the next frame.
import { RUN, WIN } from "./_lab.mjs";
import { SHELF, around, art, css, hours, lab, motion, plate, tag, win } from "./_world.mjs";
import { bag } from "./_bag.mjs";

const cap = (id, x, w, t) => `<div class="keyc" id="s04-${id}" style="left:${x}px;width:${w}px"><u></u><span>${t}</span></div>`;

export default {
  id: "04",
  css: `${css("#s04")}
#s04 .cur { opacity: .45; }
#s04 #s04-cur2 { left: 356px; top: 374px; }
${hours("#s04", [1, 1, 1], ["t0-1", "t1-1", "t2-1"])}
#s04 .sel { position: absolute; left: 14px; right: 14px; top: 245px; height: 37px; border-radius: 7px; background: color-mix(in oklab, var(--link) 14%, transparent); border: 1.5px solid var(--link); }
#s04 .keyc { top: 738px; }`,
  html: (ctx) => `${tag(RUN, "THE PLAN IS MADE UP")}
${win("s04", { back: true, feet: [`${WIN.esc2[0]}<em>${WIN.esc2[1]}</em>${WIN.esc2[2]}`] }).replace('<div class="hr"', '<div class="sel" id="s04-sel"></div><div class="cur" id="s04-cur2"></div><div class="hr"')}
${plate(ctx, "shelf")}
${art([bag(), around("meant")])}
${lab("s04-this", SHELF.cx[2], 306, "YOU MEAN THIS ONE", "c acc")}
${cap("k0", 125, 128, "esc")}${cap("k1", 275, 128, "esc")}${cap("k2", 425, 176, "enter")}
${lab("s04-app0", 1000, 742, "IN THE DESKTOP APP IT IS A BUTTON")}${lab("s04-app1", 1000, 772, "ON YOUR LAST MESSAGE")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    [9, 11, 13].forEach((h, i) => H.set(i, h, S - 0.05));
    // the cloths fall; what was said about the plan goes with them
    H.hide([".meant", "#s04-this"], S + 0.05, 0.25);
    H.drop([".O-cloth0", ".O-cloth1", ".O-cloth2"], S + 0.08, { each: 0.12 });
    [0, 1, 2].forEach((i) => H.hour(i, 1, null, S + 0.2 + i * 0.12));
    H.hide(".O-bag", S + 0.3, 0.3);
    // three keys
    H.rise(["#s04-k0", "#s04-k1", "#s04-k2"], S + 0.4, { y: 18, dur: 0.4, stagger: 0.1 });
    const press = (id, t) => {
      tl.fromTo(H.all(id), { y: 0 }, { y: 6, duration: 0.07, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo(H.all(id), { y: 6 }, { y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, t + 0.16);
      tl.fromTo(H.all(`${id} u`), { opacity: 0 }, { opacity: 0.32, duration: 0.07, ease: "none" }, t);
      tl.fromTo(H.all(`${id} u`), { opacity: 0.32 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, t + 0.2);
    };
    press("#s04-k0", w("Escape")); press("#s04-k1", w("twice")); press("#s04-k2", w("Enter"));
    const foot = (a, b, t) => { H.hide(a, t, 0.06); H.show(b, t + 0.05, 0.08, { again: b === "#s04-foot" }); };
    foot("#s04-foot", "#s04-foot1", w("twice") + 0.1);
    foot("#s04-foot1", "#s04-foot", w("jump") + 0.3);
    H.show("#s04-sel", w("twice") + 0.1, 0.12);
    H.hide("#s04-sel", w("jump") - 0.1, 0.2);
    // your words jump back into the box
    H.hide("#s04-ask2 b", w("jump") - 0.05, 0.1);
    H.hide("#s04-empty", w("jump") + 0.1, 0.2);
    H.hide("#s04-cur", w("jump") + 0.1, 0.1, { from: 0.45 });
    H.show("#s04-cur2", w("jump") + 0.62, 0.1, { to: 0.45 });
    tl.fromTo(H.all("#s04-ask2"), { y: 0 }, { y: 123, duration: 0.62, ease: "power2.inOut", immediateRender: false }, w("jump"));
    // and its answer is gone
    H.hide("#s04-d2", w("its"), 0.25);
    H.hide("#s04-say2", w("answer"), w("gone") + 0.1 - w("answer"));
    H.show(["#s04-back0", "#s04-back1"], w("as") + 0.2, 0.3);
    H.rise(["#s04-app0", "#s04-app1"], w("Your") - 0.1, { y: 10, dur: 0.4, stagger: 0.1 });
  }),
  sfx: (ctx) => ["Escape", "twice", "Enter"].map((x) => ({ name: "tick", at: ctx.word(x), vol: 0.34 })).concat({ name: "page", at: ctx.word("jump"), vol: 0.22 }),
};
