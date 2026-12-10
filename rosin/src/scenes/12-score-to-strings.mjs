// 12 · Score to strings (night, plate "auto"). What Auto does, from the served code, while
// Spring keeps playing from frame 11 (the same recording's notes, group "auto", fading out
// at the end of this frame; the HUD keeps counting them). The first notes of Spring, I. with
// their beats on "solo"; the string and finger each gets, and the movement's totals, on
// "string"; the 25 ms timer booking 0.15 s ahead on "playback"; the four parts and the solo on
// "four orchestra parts"; their pans, left to right, on "left".

import { KEYED_CSS, PL } from "./_kit.mjs";
import { heard } from "./_clips.mjs";

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-score .serif-i { fill: var(--ink); }
#s12 .plate-svg .K-fing text { fill: var(--link); }
`,
  html(ctx) {
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    return `${ctx.fig(ctx.seg.fig, "SCORE TO STRINGS")}
<div class="pw" id="s12-pw">${ctx.plate("auto")}</div>
<div id="s12-data" data-notes="${JSON.stringify(notes)}" hidden></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    k.drawPlate(svg, S, 1.6, { acc: false, lbl: 0.2, lblSpan: 0.4 });
    const notes = JSON.parse(el.querySelector("#s12-data").dataset.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.12));
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.7) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.04, 0.6 / tx.length) }, t + 0.15);
    };
    key("score", W("solo") - 0.2, 0.6);
    key("fing", W("string") - 0.15, 0.6);
    key("clock", W("playback") - 0.25, 0.9);
    key("parts", W("four") - 0.15, 0.8);
    key("pan", W("left") - 0.15, 0.8);
  },
};
