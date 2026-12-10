// 12 · Measured (FIG. 8, night). The measured plate: nine pushes from the LOCAL RUN, each row
// one push, its three ticks the three copies, in seconds after the push returned (FACTS.md).
// The axes engrave first; the rows draw on "nine" (K-1); the span every copy fell in, 1.2 to
// 3.0 s, is the accent on "within" (K-5).

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-5 { color: var(--link); }
#s12 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(8, "NINE PUSHES · LOCAL RUN, ONE LAPTOP")}
<div class="pw" id="s12-pw">${ctx.plate("measured")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const rows = svg.querySelector(".K-1");
    const nine = k.word(seg, "nine") - 0.15;
    if (rows) {
      // one row at a time: its line runs out to the last copy, then the three ticks, then the label
      const R = [];
      for (const c of Array.from(rows.children)) {
        const tag = c.tagName.toLowerCase();
        if (tag === "path" && (c.getAttribute("d") || "").startsWith("M330,")) R.push({ line: c, ticks: [], texts: [] });
        else if (R.length) (tag === "path" ? R[R.length - 1].ticks : R[R.length - 1].texts).push(c);
      }
      R.forEach((r, i) => {
        const t = nine + i * 0.17;
        k.draw([r.line], t, 0.45, 0, "power2.out");
        k.draw(r.ticks, t + 0.38, 0.12, 0.08, "none");
        if (r.texts.length) tl.fromTo(r.texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.5);
      });
    }
    const span = svg.querySelector(".K-5");
    const w = k.word(seg, "within") - 0.15;
    if (span) {
      k.draw(Array.from(span.querySelectorAll("path")), w, 0.8, 0.1, "power2.inOut");
      tl.fromTo(Array.from(span.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w + 0.3);
    }
  },
  sfx(ctx) {
    const nine = ctx.word("nine");
    return [0, 1, 2].map((i) => ({ name: "tick", at: nine + 0.1 + i * 0.45, vol: 0.16 }));
  },
};
