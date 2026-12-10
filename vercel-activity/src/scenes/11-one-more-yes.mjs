// 11 · One more yes (night). Plate "check" at 1:1 with its origin at (160, 80). The deploy's
// meta, the question and GitHub engrave with the layers; the message's row is underlined on
// "yes"; the request to api.github.com draws on "asked" and NO TOKEN shows on "no login"
// (activity.ts:165-168: only Accept and User-Agent headers); the yes path draws on "public"
// (200 and "private": false, activity.ts:170-171); the failure paths draw on "error" and the
// HIDDEN box is ringed on "hides" (activity.ts:169, 173-174; page.tsx:88).

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: 160px; top: 80px; width: 1600px; height: 1000px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-0, #s11 .plate-svg .K-2 { color: var(--link); }
#s11 .plate-svg .K-2 text { fill: var(--link); }
`,
  html(ctx) {
    // the plate's HIDDEN box is (980, 560, 540, 150) in plate units
    const h = { x: 160 + 980 - 10, y: 80 + 560 - 10, w: 560, h: 170 };
    return `${ctx.fig(7, "ONE MORE YES · src/lib/activity.ts:159-175")}
<div class="pw" id="s11-pw">${ctx.plate("check")}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s11-hid" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="16"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.2, detSpread: 0.18, lblSpan: 1.4 });
    tl.fromTo($("#s11-pw"), { scale: 1.015, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keyed = (n, at, dur, spread, textAt) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, textAt ?? at + 0.25);
    };
    keyed(0, k.word(seg, "yes") - 0.3, 0.5, 0);
    keyed(1, k.word(seg, "asked") - 0.15, 0.6, 0.5, k.word(seg, "no") - 0.1);
    keyed(2, k.word(seg, "public") - 0.35, 0.7, 0.3);
    keyed(3, k.word(seg, "error") - 0.25, 0.7, 0.3);
    k.draw([$("#s11-hid")], k.word(seg, "hides") - 0.15, 0.55, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("hides") - 0.05, vol: 0.22 }];
  },
};
