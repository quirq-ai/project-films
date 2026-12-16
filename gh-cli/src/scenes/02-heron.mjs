// 02 · A heron, only on your computer. The stage draws on as it is named: your station on "you",
// the guide on "guide", GitHub's hall around it on "the shared copy". Then closer to your side: the
// heron is drawn on the easel, a copy goes onto a wagon on "saved", its line lights on "branch".
// Out again: everything is at the left, and the page in the guide is empty.

import { worldCss, world, heronArt, wagon, EASEL, STOP, RAIL } from "./_world.mjs";

export default {
  id: "02",
  css: `${worldCss("#s02", { show: ["sidingacc"] })}
#s02 .only { position: absolute; left: 470px; top: 494px; font: italic var(--serif-w) 44px/1.12 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const over = `${heronArt({ ...EASEL, id: "s02-art", bold: 1.45, pen: true })}
<g id="s02-copy">${heronArt({ ...EASEL, id: "s02-fly", bold: 1.45 })}</g>${wagon("s02-wg")}
<path class="a pen" pathLength="100" id="s02-br" stroke-width="2.6" d="M548 548C556 572 556 590 548 618M537 605L548 619L561 607"/>
<text class="li" id="s02-own" x="548" y="566" text-anchor="middle" font-family="Newsreader, serif" font-style="italic" font-size="27">its own branch</text>`;
    return `${ctx.fig(1, "YOU, GITHUB, AND ONE DRAWING")}
${world(ctx, "s02", over)}
<div class="only" id="s02-only">only here</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const cam = $("#s02-cam");
    const part = (key, at, dur = 0.7, spread = 0.6) => {
      const g = $(`.plate-world .K-${key}`);
      const f = Array.from(g.querySelectorAll(".f, .s"));
      if (f.length) tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, at + dur * 0.35);
      k.draw(Array.from(g.querySelectorAll("path,line,circle,ellipse,rect")).filter((e) => !e.closest(".f")), at, dur, spread);
      const t = Array.from(g.querySelectorAll("text"));
      if (t.length) tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at + dur * 0.6);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the ground, then each place on its word
    part("main", S + 0.02, 0.9, 0.2); part("land", S + 0.1, 1.2, 0.4);
    part("house", w("you") - 0.35, 0.7, 0.7); part("housesign", w("you") + 0.35, 0.5, 0.1);
    part("lamp", w("friend"), 0.5, 0.1); part("light", w("friend") + 0.3, 0.4, 0.1); part("easel", w("friend") + 0.1, 0.5, 0.2);
    part("mast", w("making"), 0.6, 0.2); part("shelf", w("making"), 0.5, 0.1); part("key", w("making") + 0.15, 0.5, 0.2); part("lever", w("making") + 0.3, 0.4, 0.1);
    part("truck", w("guide") - 0.35, 0.5, 0.4); part("book", w("guide") - 0.15, 0.6, 0.3);
    part("wren", w("birds") - 0.1, 0.5, 0.4); part("gap", w("birds") + 0.45, 0.4, 0);
    part("hall", w("shared") - 0.25, 0.8, 0.7); part("board", w("copy"), 0.6, 0.4); part("sounder", w("copy") + 0.2, 0.5, 0.4);
    part("hallsign", w("is") - 0.05, 0.4, 0.1);
    tl.fromTo($(".K-github"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("GitHub") - 0.1);
    part("mainsign", w("GitHub") + 0.1, 0.4, 0);
    part("poles", w("GitHub") + 0.15, 0.7, 0.5); part("wire0", w("GitHub") + 0.45, 0.5, 0); part("wire1", w("GitHub") + 0.65, 0.4, 0); part("wire2", w("GitHub") + 0.8, 0.4, 0);
    // closer to your station
    const A = { x: 0, y: 0, scale: 1 }, B = { x: -62, y: -413, scale: 1.5 };
    tl.fromTo(cam, A, { ...B, duration: 1.3, ease: "power3.inOut" }, w("You've") - 0.45);
    const right = ["hall", "hallsign", "github", "board", "sounder", "truck", "book", "wren", "gap", "mainsign", "wire2"].map((x) => $(`.plate-world .K-${x}`));
    tl.fromTo(right, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, w("You've") - 0.35);
    tl.fromTo(right, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none", immediateRender: false }, w("So") + 0.45);
    // the heron, drawn
    const d = w("drawn") - 0.1, art = $("#s02-art");
    tl.fromTo([art.querySelector(".pg"), art.querySelector(".edge")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, d - 0.4);
    const pens = Array.from(art.querySelectorAll(".pen"));
    k.draw(pens, d, 0.45, 0.75, "power1.inOut");
    tl.fromTo(pens, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, d + 0.35);
    tl.fromTo(Array.from(art.querySelectorAll("path:not(.pen)")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, d + 1.0);
    // saved: the siding, the signal, a wagon, and a copy of the page goes onto it
    const s = w("saved") - 0.15;
    part("siding", s, 0.5, 0.2); part("signal", s + 0.1, 0.5, 0.2); part("arm", s + 0.3, 0.35, 0);
    const wg = $("#s02-wg"), wart = $("#s02-wg-art");
    wg.setAttribute("transform", "translate(545 815)");
    tl.fromTo(wg, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, s + 0.15);
    tl.fromTo(wart, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, s + 1.05);
    const fly = $("#s02-copy"), o = { p: 0 };
    tl.fromTo(fly, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, s + 0.3);
    tl.fromTo(o, { p: 0 }, { p: 1, duration: 0.75, ease: "power2.inOut", onUpdate: () => {
      const q = o.p, z = 1 - (1 - 104 / 126) * q;
      fly.setAttribute("transform", `translate(${(156 + (493 - 156) * q).toFixed(2)} ${(586 + (632.3 - 586) * q - 46 * Math.sin(Math.PI * q)).toFixed(2)}) scale(${z.toFixed(4)}) translate(-156 -586)`);
    } }, s + 0.35);
    tl.fromTo(fly, { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, s + 1.13);
    // a branch of its own
    part("sidingacc", w("branch") - 0.2, 0.7, 0.2);
    part("branchsign", w("branch") + 0.1, 0.4, 0.1);
    tl.fromTo($("#s02-own"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("branch") - 0.15);
    // out again: only on your computer
    tl.fromTo(cam, { ...B }, { ...A, duration: 1.3, ease: "power3.inOut", immediateRender: false }, w("So") - 0.2);
    tl.fromTo($("#s02-own"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("only") - 0.25);
    k.rise($("#s02-only"), w("only") - 0.1, { y: 12, dur: 0.5 });
    k.draw([$("#s02-br")], w("only") + 0.15, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("drawn") - 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("saved") + 0.2, vol: 0.2 },
      { name: "tick", at: ctx.word("branch"), vol: 0.14 },
    ];
  },
};
