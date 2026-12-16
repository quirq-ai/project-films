// 05: the cloths come off, and the clocks stand where Codex put them. The window had said so, in one
// small line. Then the two places: the words on the left, the work on the right.
import { RUN, WIN } from "./_lab.mjs";
import { around, art, css, hours, lab, motion, plate, tag, win } from "./_world.mjs";

const cap = (id, x, w, t) => `<div class="keyc" id="s05-${id}" style="left:${x}px;width:${w}px"><u></u><span>${t}</span></div>`;

export default {
  id: "05",
  css: `${css("#s05")}
#s05 .cur { opacity: .45; left: 356px !important; }
#s05 .keyc { top: 738px; }
${hours("#s05", [], ["t2-1"])}
#s05 .big { position: absolute; left: 98px; top: 449px; width: 856px; height: 126px; background: var(--surface); border: 2.5px solid var(--link); border-radius: 10px; box-shadow: 0 26px 50px -26px rgba(28,27,24,.5); }
#s05 .big div { position: absolute; left: 34px; font: 500 34px/44px "JetBrains Mono", monospace; letter-spacing: -0.2px; white-space: pre; color: var(--ink); }
#s05 .big u { position: absolute; left: 34px; top: 101px; height: 4px; width: 546px; background: var(--link); transform-origin: 0 50%; }
#s05 .got { position: absolute; left: 16px; top: 368px; width: 366px; height: 38px; border: 2.5px solid var(--link); border-radius: 8px; }`,
  html: (ctx) => `${tag(RUN, "THE PLAN IS MADE UP")}
${win("s05", { have: "1", typed: true, back: true }).replace(/<\/div>$/, `<div class="got" id="s05-got"></div></div>`)}
${plate(ctx, "shelf")}
${art([around("still")])}
<div class="big" id="s05-big" data-layout-allow-overlap><div style="top:14px" data-layout-allow-overlap>${WIN.back[0]}</div><div style="top:58px" data-layout-allow-overlap>${WIN.back[1]}</div><u id="s05-ul"></u></div>
${cap("k0", 125, 128, "esc")}${cap("k1", 275, 128, "esc")}${cap("k2", 425, 176, "enter")}
${lab("s05-app0", 1000, 742, "IN THE DESKTOP APP IT IS A BUTTON")}${lab("s05-app1", 1000, 772, "ON YOUR LAST MESSAGE")}
<div class="place l" id="s05-words">the words</div><div class="place r" id="s05-work">the work</div>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    [9, 11, 13].forEach((h, i) => H.set(i, h, S - 0.05));
    H.hide(["#s05-k0", "#s05-k1", "#s05-k2", "#s05-app0", "#s05-app1"], S + 0.1, 0.3);
    // the cloths come off: nine, eleven, one
    [0, 1, 2].forEach((i) => { H.lift(`.O-cloth${i}`, w("lunch") + 0.1 + i * 0.1); H.hour(i, null, 1, w("still") + 0.1 + i * 0.1); });
    H.draw(".still", w("one") - 0.05, 0.5, 0);
    // one small line, read large
    tl.fromTo(H.all("#s05-big"), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, w("One", 1));
    tl.fromTo(H.all("#s05-big"), { scale: 0.66, x: -100 }, { scale: 1, x: 0, duration: 0.55, ease: "power3.out" }, w("One", 1));
    H.strike("#s05-ul", w("file") + 0.1, w("unchanged") + 0.45 - w("file"));
    // why the words, and not the work
    H.show("#s05-got", w("words") - 0.1, 0.2);
    H.rise("#s05-words", w("words") - 0.1, { y: 18, dur: 0.45 });
    H.rise("#s05-work", w("work") - 0.1, { y: 18, dur: 0.45 });
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("still") - 0.2, vol: 0.2 }, { name: "tick", at: ctx.word("one"), vol: 0.22 }],
};
