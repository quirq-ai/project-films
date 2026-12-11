// 05 · The ranking. The plate "rank" (assets/plates/src/rank.mjs): four asks on the page;
// on "Quick" the axis of seconds of you with the three effort labels (Glance 5 s, Decide 60 s,
// Think 300 s; js/content.js:11-15); on "first" the rank numerals count on, effort first
// (js/content.js:49-57); on "unblocks" each card's agent minutes, steps left × 21
// (js/content.js:31-35); on "per" the bid, leverage ÷ effort (js/content.js:46-47); on "Small"
// the ask under 30 agent minutes drops into "Can wait" with the product's own words
// (js/pacing.js:15, 35-37).

import { plateCss } from "./_kit.mjs";

export default {
  id: "05",
  css: plateCss("05") + `
#s05 .plate-svg .K-rk { color: var(--link); }
#s05 .plate-svg .K-rk text { fill: var(--link); }
#s05 .plate-svg .K-wait text.serif-i { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THE RANKING")}
<div class="pw" id="s05-pw">${ctx.plate("rank")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 0.8, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.015, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    // seconds of you, and the three efforts
    const q = k.word(seg, "Quick") - 0.15;
    k.draw(shapes("eff"), q, 0.6, 0.5, "power2.out");
    tl.fromTo(texts("eff"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, q + 0.2);
    // the order: quick asks first
    const f = k.word(seg, "first") - 0.2;
    k.draw(shapes("rk"), f, 0.35, 0.6, "power2.out");
    tl.fromTo(texts("rk"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", stagger: 0.16 }, f + 0.1);
    // what each answer frees
    const u = k.word(seg, "unblocks") - 0.2;
    k.draw(shapes("lev"), u, 0.5, 0.7, "power2.out");
    tl.fromTo(texts("lev"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, u + 0.2);
    // per second of you: the bid
    const b = k.word(seg, "per") - 0.25;
    k.draw(shapes("bid"), b, 0.5, 0, "power2.inOut");
    tl.fromTo(texts("bid"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.14 }, b + 0.1);
    // small asks that block nobody wait
    const w = k.word(seg, "Small") - 0.2;
    k.draw(shapes("wait"), w, 0.55, 0.5, "power2.inOut");
    tl.fromTo(texts("wait"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.18 }, w + 0.35);
  },
  sfx(ctx) {
    const f = ctx.word("first") - 0.1;
    return [0, 1, 2, 3].map((i) => ({ name: "tick", at: f + i * 0.16, vol: 0.12 }));
  },
};
