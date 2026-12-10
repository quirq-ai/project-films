// 01 · Public page, private account (the hook). The LOCAL RUN's real page (made-up data,
// FACTS.md "The local run") rises on the right and is named on "public". The Vercel account
// engraves on the left as a cabinet (plate "gate") and locks on "not". The two lists rise as
// two walls on "Two" and "lists"; on "between them" the flow runs through: unlisted projects
// stop at wall 1, IDs, authors and emails, preview URLs and logs stop at wall 2, and the rest
// reaches the page. The plate sits at 1:1 with its origin at (160, 80).

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 30, w: 1128, h: 880 };
const M = { x: 1070, y: 262, w: 716 };

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: 160px; top: 80px; width: 1600px; height: 1000px; }
#s01 .plate-svg .K { color: var(--ink); }
#s01 .plate-svg .K text { fill: var(--ink2); }
#s01 .plate-svg .K-0, #s01 .plate-svg .K-3 { color: var(--link); }
#s01 .plate-svg .K-4 { color: var(--ink2); }
#s01 .plate-svg .K-0 text { fill: var(--link); }
#s01 .lab { position: absolute; left: ${M.x}px; top: ${M.y - 46}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s01 .lab b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s01-m" });
    return `<div class="pw" id="s01-pw">${ctx.plate("gate")}</div>
${m.html}
<div class="lab" id="s01-lab"><b>THE PUBLIC PAGE</b> · LOCAL RUN, MADE-UP DATA</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    // the page first: the hook
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-m-cam"), { scale: 1.05, transformOrigin: "50% 20%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("#s01-lab"), k.word(seg, "public") - 0.25, { y: 10, dur: 0.5 });
    // the account engraves on "Vercel"
    const v = k.word(seg, "Vercel") - 0.4;
    k.drawPlate(svg, v, S + T - v, { acc: false, lbl: 0.6, mainSpread: 0.2, detSpread: 0.2, lblSpan: 1.2 });
    const keyed = (n, at, dur, spread) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at + 0.2);
    };
    keyed(0, k.word(seg, "not") - 0.25, 0.5, 0.15);
    keyed(1, k.word(seg, "Two") - 0.15, 0.6, 0.2);
    keyed(2, k.word(seg, "lists") - 0.1, 0.6, 0.2);
    keyed(3, k.word(seg, "between") - 0.2, 0.8, 0.3);
    keyed(4, k.word(seg, "between") + 0.15, 0.6, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Vercel") - 0.3, vol: 0.16 },
      { name: "lock", at: ctx.word("not") - 0.05, vol: 0.3 },
    ];
  },
};
