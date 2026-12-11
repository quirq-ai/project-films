// 07 · The decision kit. The plate "kit" (assets/plates/src/kit.mjs) on one time ruler. On
// "undone" any decision's 3 s commit window with Undo draws, then SENT on "seconds"
// (js/kit.js:14, 22; "Undo for 3 seconds." js/decide.js:312). On "Destructive" the second
// row: the detail must be on screen 0.3 s (READ_MS), then on "held" the bar fills over the
// real 1.2 s (HOLD_MS, js/kit.js:23) and the padlock closes, as the product's own hold button
// does (sound "lock", js/decide.js:810); the same 3 s Undo follows. On "always" the queue:
// destructive last, set apart (js/content.js:49-57, 7-8).

import { plateCss } from "./_kit.mjs";

export default {
  id: "07",
  css: plateCss("07") + `
#s07 .plate-svg .K-hold { color: var(--link); }
#s07 .plate-svg .K-hold text { fill: var(--link); }
#s07 .plate-svg .K-u1 text.serif-i { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE DECISION KIT")}
<div class="pw" id="s07-pw">${ctx.plate("kit")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, lblSpan: 0.6, mainSpread: 0.05, detSpread: 0.05 });
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.015, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    // any decision
    const d = k.word(seg, "decision") - 0.25;
    k.draw(shapes("r1"), d, 0.4, 0, "power2.out");
    tl.fromTo(texts("r1"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, d);
    // its 3 s commit window, with Undo, then sent
    const u = k.word(seg, "undone") - 0.2;
    const u1 = shapes("u1"), u1t = texts("u1");
    k.draw([u1[0]], u, 0.9, 0, "power1.inOut");
    k.draw([u1[1]], u + 0.35, 0.6, 0, "power2.out");
    tl.fromTo(u1t[0], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, u + 0.2);
    tl.fromTo(u1t[1], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, k.word(seg, "three") - 0.1);
    const sent = k.word(seg, "seconds") + 0.1;
    k.draw([u1[2]], sent, 0.35, 0, "power2.out");
    tl.fromTo(u1t[2], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, sent + 0.2);
    // destructive: read first
    const x = k.word(seg, "Destructive") - 0.2;
    k.draw(shapes("r2"), x, 0.45, 0.2, "power2.out");
    tl.fromTo(texts("r2"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.25 }, x);
    // then held down for the real 1.2 s, and the padlock closes
    const h = k.word(seg, "held") - 0.45;
    const hs = shapes("hold"); // [bar, hatch, lock body, shackle]
    k.draw([hs[0]], h, 0.35, 0, "power2.out");
    tl.fromTo(texts("hold"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, h);
    tl.fromTo(hs[1], { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.2, ease: "power1.in" }, h + 0.3);
    k.draw([hs[2], hs[3]], h + 1.5, 0.3, 0, "power2.out");
    tl.fromTo(hs[3], { y: -6 }, { y: 0, duration: 0.18, ease: "power2.in" }, h + 1.62);
    // the same Undo window after it
    const u2 = h + 1.75;
    k.draw(shapes("u2"), u2, 0.7, 0.3, "power1.inOut");
    tl.fromTo(texts("u2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.3 }, u2 + 0.2);
    // always last
    const l = k.word(seg, "always") - 0.25;
    k.draw(shapes("last"), l, 0.4, 0.8, "power2.out");
    tl.fromTo(texts("last"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.2 }, l + 0.5);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("seconds") + 0.15, vol: 0.12 },
      { name: "lock", at: ctx.word("held") - 0.45 + 1.62, vol: 0.2 },
    ];
  },
};
