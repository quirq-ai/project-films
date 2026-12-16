// 10 · Nothing on record, so three to add. What the file asks for on the left, the page for what
// is already on record in the middle, with nothing on it. Three empty rows make three plus signs,
// and the plan line of frame 01 has its reason.

import { entry, records, recordsCss, run, so } from "./_records.mjs";

export default {
  id: "10",
  css: `${recordsCss("#s10")}
#s10 .en { font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(6, "EXAMPLE, FROM THE SOURCE")}
${records("s10")}
${[0, 1, 2].map((i) => entry("s10", i, "nothing")).join("")}
${[0, 1, 2].map((i) => so("s10", i, "+", "new")).join("")}
${run("s10", "THE PLAN", `<div class="ln" id="s10-l1">Plan: <span class="hl">3 to add<u id="s10-u"></u></span>, 0 to change, 0 to destroy.</div>`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s10-h1"), S + 0.08, { y: 10, dur: 0.45 });
    ["db", "photos", "pw"].forEach((i, n) => {
      const t = S + 0.1 + n * 0.12;
      k.rise($("#s10-n-" + i), t, { y: 10, dur: 0.45 }); k.fade($("#s10-m-" + i), t + 0.1, 0.4);
      if (i !== "pw") G("i-" + i, t, 0.6, 0.3); else k.fade($("#s10-pw"), t, 0.4);
    });
    G("page", S + 0.15, 0.7, 0.5);
    k.rise($("#s10-h3"), S + 0.5, { y: 10, dur: 0.45 });
    k.rise($("#s10-h2"), w("already") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($("#s10-run"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.4);
    // nothing, three times; so three are new
    [0, 1, 2].forEach((i) => {
      k.rise($("#s10-e" + i), w("nothing") - 0.15 + i * 0.16, { y: 8, dur: 0.4 });
      k.fade($("#s10-p" + i), S + 0.6 + i * 0.1, 0.4);
      tl.fromTo($("#s10-p" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("all") - 0.1 + i * 0.3);
      k.pop($("#s10-s" + i), w("all") - 0.1 + i * 0.3, { from: 0.7, dur: 0.4 });
    });
    tl.fromTo($("#s10-l1"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("that's") - 0.05);
    k.strike($("#s10-u"), w("three", 1) - 0.05, 0.45, 0);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("already"), vol: 0.22 },
      { name: "tick", at: ctx.word("all"), vol: 0.18 },
      { name: "tick", at: ctx.word("three"), vol: 0.18 },
      { name: "tick", at: ctx.word("are"), vol: 0.18 },
      { name: "seal", at: ctx.word("three", 1), vol: 0.22 },
    ];
  },
};
