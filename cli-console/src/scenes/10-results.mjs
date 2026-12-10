// 10 · Results. Two real runs from the local run (11 Dec 2026; FACTS.md), the Results card
// of each. First git status --short --branch in the made-up garden-log repository: exit 0
// and its real output (RUNS ticks to 1, the console's own History count). On "JSON" the
// card crossfades to the second run, jq selecting the beds watered weekly from the made-up
// beds.json, which the console lays out as a table (RUNS ticks to 2).

import { mount } from "./_mount.mjs";

const CROP = { x: 316, y: 626, w: 1216, h: 282 };
const M = { x: 180, y: 300, w: 1560 };

export default {
  id: "10",
  css: `
#s10 .im1 { opacity: 0; }
`,
  html(ctx) {
    const m = mount(ctx, ["c-result@2x.png", "c-jq-result@2x.png"], CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const ex = [X(400) - 6, Y(650) - 6, X(532) + 6, Y(672) + 6];
    const out = [X(345) - 8, Y(780) - 8, X(462) + 10, Y(820) + 8];
    const tab = [X(347) - 8, Y(786) - 6, X(1501) + 8, Y(886) + 4];
    const ox = Math.round((out[0] + out[2]) / 2);
    const tx = Math.round((tab[0] + tab[2]) / 2);
    return `${ctx.fig(6, "RESULTS · LOCAL RUN, MADE-UP DATA")}
<div class="rig" id="s10-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s10-c0" x="${ex[0]}" y="${ex[1]}" width="${ex[2] - ex[0]}" height="${ex[3] - ex[1]}" rx="10"/>
  <rect pathLength="100" id="s10-c1" x="${out[0]}" y="${out[1]}" width="${out[2] - out[0]}" height="${out[3] - out[1]}" rx="10"/>
  <path pathLength="100" id="s10-l1" d="M${ox} ${out[3] + 4}L${ox} 728"/>
  <rect pathLength="100" id="s10-c2" x="${tab[0]}" y="${tab[1]}" width="${tab[2] - tab[0]}" height="${tab[3] - tab[1]}" rx="12"/>
  <path pathLength="100" id="s10-l2" d="M${tx} ${tab[3] + 4}L${tx} 728"/>
</svg>
<div class="callout-label" id="s10-t1" style="left:${ox + 14}px;top:716px">the real output, exit 0</div>
<div class="callout-label" id="s10-t2" style="left:${tx + 14}px;top:716px">JSON records, as a table</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-rig"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.counter(S + 0.3, "RUNS", 1, 0.6);
    const r = k.word(seg, "real") - 0.1;
    k.draw([$("#s10-c0")], r, 0.5, 0, "power2.inOut");
    k.draw([$("#s10-c1")], k.word(seg, "output") - 0.1, 0.55, 0, "power2.inOut");
    k.draw([$("#s10-l1")], k.word(seg, "output") + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s10-t1"), k.word(seg, "output") + 0.45, { y: 10, dur: 0.5 });
    const j = k.word(seg, "JSON") - 0.2;
    tl.fromTo($("#s10-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, j);
    tl.fromTo([$("#s10-c0"), $("#s10-c1"), $("#s10-l1"), $("#s10-t1")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, j);
    k.counter(j + 0.2, "RUNS", 2, 0.6);
    const t = k.word(seg, "table") - 0.15;
    k.draw([$("#s10-c2")], t, 0.7, 0, "power2.inOut");
    k.draw([$("#s10-l2")], t + 0.45, 0.3, 0, "power2.out");
    k.rise($("#s10-t2"), t + 0.6, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.35, vol: 0.22 },
      { name: "tick", at: ctx.word("JSON") + 0.05, vol: 0.22 },
    ];
  },
};
