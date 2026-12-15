// 05 · Five objects. The commits plate (FIG. 2), moved right, with only its first commit: the two
// files, the lists that hold them on "list", the note on "commit" with each of its fields ticked
// as it is named. The count and the HUD follow the order Git really wrote them in the lab.

import { PL, box } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; ${box(PL)}; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink); }
#s05 .plate-svg .K-readme2, #s05 .plate-svg .K-root2, #s05 .plate-svg .K-c2, #s05 .plate-svg .K-same, #s05 .plate-svg .K-parent { display: none; }
#s05 .ov { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s05 .ov path, #s05 .ov rect { stroke-dasharray: 100 110; }
#s05 .ov text { fill: var(--link); stroke: none; font: italic var(--serif-w) 34px/1 var(--serif); }
#s05 .cap { width: 440px; }
#s05 .cap .cap-big { font-size: 230px; }
#s05 .cap .cap-line { max-width: 430px; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    return `${ctx.fig(2, "LOCAL RUN · THE FIRST COMMIT")}
${ctx.cap("s05", { big: "5", unit: "OBJECTS", title: "One commit", line: "two files, two folders, one note" })}
<div class="pw" id="s05-pw">${ctx.plate("commits")}
  <svg class="ov" viewBox="0 0 1600 1000">
    <path ${p} id="s05-u0" d="M150 216H196"/><path ${p} id="s05-u1" d="M346 216H510"/><path ${p} id="s05-u2" d="M150 260H302"/><path ${p} id="s05-u3" d="M150 184H510"/>
    <path ${p} id="s05-t" d="M990 552H1040"/><text x="1052" y="562" id="s05-tt">a tree</text>
    <rect ${p} id="s05-f0" x="174" y="583" width="172" height="202" rx="12"/><rect ${p} id="s05-f1" x="722" y="651" width="156" height="143" rx="12"/>
    <rect ${p} id="s05-f2" x="120" y="320" width="420" height="144" rx="16"/><rect ${p} id="s05-f3" x="610" y="498" width="380" height="108" rx="16"/>
    <rect ${p} id="s05-f4" x="120" y="86" width="420" height="190" rx="16"/>
  </svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const SHIFT = 300; // px: frame 06 starts here and pans back to 0
    tl.fromTo($("#s05-pw"), { x: SHIFT, y: 8 }, { x: SHIFT, y: 0, duration: 1.2, ease: "expo.out" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { lbl: 0.5, mainSpread: 0.05, detSpread: 0.05 });
    const group = (key, at, dur = 0.55, spread = 0.35) => {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line")), at, dur, spread);
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at + 0.2);
    };
    group("readme", S + 0.05);
    group("mainc", S + 0.3);
    k.counter(S + 0.6, "OBJECTS", 2, 0.3);
    group("src", w("list") - 0.35);
    group("root", w("names") - 0.15);
    k.counter(w("names") + 0.2, "OBJECTS", 4, 0.4);
    k.draw([$("#s05-t")], w("tree") - 0.25, 0.35, 0);
    k.rise($("#s05-tt"), w("tree") - 0.1, { y: 8, dur: 0.4 });
    group("c1", w("commit") - 0.35, 0.6, 0.4);
    k.counter(w("commit") + 0.2, "OBJECTS", 5, 0.4);
    // who, when, why, which tree
    ["who", "when", "why"].forEach((x, i) => k.draw([$("#s05-u" + i)], w(x) - 0.05, 0.4, 0, "power2.out"));
    k.draw([$("#s05-u3")], w("which") - 0.05, 0.5, 0, "power2.out");
    // the count
    const ring = (ids, at) => k.draw(ids.map((i) => $("#s05-f" + i)), at, 0.5, 0.2, "power2.out");
    k.capBlock("s05", w("Two") - 0.35);
    const big = $("#s05-big"), t0 = w("Two") - 0.35, a = w("two", 1) - t0, b = w("one") - t0, o = { t: 0 };
    big.textContent = "2";
    tl.fromTo(o, { t: 0 }, { t: b + 0.2, duration: b + 0.2, ease: "none", onUpdate: () => (big.textContent = o.t < a ? "2" : o.t < b ? "4" : "5") }, t0);
    ring([0, 1], w("Two") - 0.05);
    ring([2, 3], w("two", 1) - 0.05);
    ring([4], w("one") - 0.05);
    k.pulseMeter(w("five") - 0.1, 1.6);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("who"), vol: 0.12 },
      { name: "tick", at: ctx.word("when"), vol: 0.12 },
      { name: "tick", at: ctx.word("why"), vol: 0.12 },
      { name: "tick", at: ctx.word("which"), vol: 0.12 },
      { name: "seal", at: ctx.word("five"), vol: 0.22 },
    ];
  },
};
