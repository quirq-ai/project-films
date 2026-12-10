// 05 · Three tests. The three panels engrave, then each test draws as the narrator names it:
// the crowd doubling to 2,048 users, prompts climbing to a million tokens, long documents.
// Each panel's request count (all 11 runs, 10 Dec 2026) counts up on its word, and the HUD
// tallies REQUESTS with them: 98,832, then 98,997, then 107,993.

import { plateBox } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .cam { position: absolute; inset: 0; transform-origin: 960px 520px; }
#s05 .pw { ${plateBox(160, 80)} }
#s05 .plate-svg .X-t1, #s05 .plate-svg .X-t2, #s05 .plate-svg .X-t3 { color: var(--ink); }
#s05 .plate-svg .X-n1, #s05 .plate-svg .X-n2, #s05 .plate-svg .X-n3 { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THREE TESTS · ALL 11 RUNS · 10 DEC 2026")}
<div class="cam" id="s05-cam"><div class="pw" id="s05-pw">${ctx.plate("tests")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    const part = (name, at, dur, spread) => {
      const g = svg.querySelector(".X-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll(SH)), at, dur, spread, "power2.out");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.08, spread / tx.length) }, at + 0.1);
    };
    const num = (name, at, to) => {
      const t = svg.querySelector(".X-" + name + " text");
      if (!t) return;
      tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      k.countUp(t, at, 0.9, 0, to);
    };
    const tUp = k.word(seg, "up"), tUsers = k.word(seg, "users"), tPrompts = k.word(seg, "prompts");
    const tMillion = k.word(seg, "million"), tLong = k.word(seg, "long"), tDocs = k.word(seg, "documents");

    k.drawPlate(svg, S, T, { acc: false, lbl: 0.35, mainSpread: 0.1, detSpread: 0.1 });
    k.counter(S + 0.1, "REQUESTS", 0, 0.1);

    part("t1", tUp - 0.15, 0.5, 1.3);
    num("n1", tUsers - 0.05, 98832);
    k.counter(tUsers, "REQUESTS", 98832, 0.9);

    part("t2", tPrompts - 0.15, 0.45, 0.9);
    num("n2", tMillion - 0.05, 165);
    k.counter(tMillion, "REQUESTS", 98997, 0.6);

    part("t3", tLong - 0.2, 0.4, 0.6);
    num("n3", tDocs - 0.05, 8996);
    k.counter(tDocs, "REQUESTS", 107993, 0.9);

    tl.fromTo($("#s05-cam"), { scale: 0.99 }, { scale: 1.012, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("users") + 0.85, vol: 0.24 },
      { name: "tick", at: ctx.word("million") + 0.55, vol: 0.22 },
      { name: "tick", at: ctx.word("documents") + 0.85, vol: 0.24 },
    ];
  },
};
