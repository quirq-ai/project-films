// 10 · The list (night). The list plate (assets/plates/src/list.mjs, from
// tools/import-quirq/repos.py): the five steps draw in; on "GitHub" the ask (gh api
// orgs/quirq-ai/repos, type=public) and the accent arrows between the steps; on "phase" the
// phase rule (info(), first match wins) and its counts on the last run; on "fifty-one" the
// list's 51 (js/repos.js, committed in ceed733 on 27 Nov 2026); on "fifty-eight" GitHub's 58
// public repositories on 10 Dec 2026 and the six made since. The HUD reads REPOS 51, then
// PUBLIC 58.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE LIST · TOOLS/IMPORT-QUIRQ/REPOS.PY")}
<div class="pw" id="s10-pw">${ctx.plate("list")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("GitHub") + 0.2, accSpread: 0.8, lbl: 0.5, lblSpan: 1.4, mainSpread: 0.2, detSpread: 0.2 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("gh", W("GitHub") - 0.3, 0.5);
    key("phase", W("phase") - 0.4, 0.6, 0.5);
    key("bars", W("phase") + 0.35, 0.5, 0.4);
    key("run", W("fifty-one") - 0.3, 0.4);
    key("today", W("fifty-eight") - 0.3, 0.5, 0.3);
    k.counter(S + 0.05, "REPOS", 0, 0.01);
    k.counter(W("fifty-one") - 0.1, "REPOS", 51, 0.8);
    k.counter(W("fifty-eight") - 0.1, "PUBLIC", 58, 0.8);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("fifty-eight") + 0.4, vol: 0.18 }];
  },
};
