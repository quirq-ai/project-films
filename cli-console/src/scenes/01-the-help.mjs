// 01 · The help. The hook: the real manual page of git status on this Mac (11 Dec 2026;
// FACTS.md). The engraved terminal rises at once and types the command; the page arrives
// while the narrator says the tools document themselves; on "git" the NAME line is
// underlined; on "options" the first option is ringed in the accent and brackets mark the
// next three.

import { term, termCss, rowTop, T } from "./_term.mjs";

export default {
  id: "01",
  css: `${termCss("#s01")}
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .callouts .soft { stroke: var(--ink2); stroke-width: 1.8; }
`,
  html(ctx) {
    // the first option (rows 5 and 6 of the card) and the next three option pairs
    const x0 = T.x + T.padX + 2 * T.ch, y0 = rowTop(5) + 2, y1 = rowTop(7) - 1;
    const ring = `<rect pathLength="100" id="s01-ring" x="${x0 - 14}" y="${y0}" width="${Math.round(44 * T.ch) + 30}" height="${y1 - y0}" rx="10"/>`;
    const br = [7, 9, 11].map((r, i) => {
      const a = rowTop(r) + 4, b = rowTop(r + 2) - 4, x = x0 - 8;
      return `<path pathLength="100" class="soft" id="s01-b${i}" d="M${x + 10} ${a}L${x} ${a}L${x} ${b}L${x + 10} ${b}"/>`;
    }).join("");
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LOCAL RUN</b><i></i><span>THIS MAC · 11 DEC 2026</span></div>
<div class="rig" id="s01-rig" style="position:absolute;inset:0">
${term(ctx, "s01")}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${ring}${br}</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-rig"), { scale: 1.0, transformOrigin: "50% 45%" }, { scale: 1.025, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.typeOn($("#s01-cmd"), S + 0.3, 0.8);
    const rows = Array.from(el.querySelectorAll("[id^='s01-o']"));
    tl.fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none", stagger: 0.09 }, k.word(seg, "tools") - 0.2);
    k.strike($("#s01-u"), k.word(seg, "git") - 0.05, 0.7, 0);
    const o = k.word(seg, "options");
    k.draw([$("#s01-ring")], o - 0.2, 0.7, 0, "power2.inOut");
    k.draw([0, 1, 2].map((i) => $("#s01-b" + i)), o + 0.3, 0.5, 0.4, "power2.out");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.3, vol: 0.3 },
      { name: "pencil", at: ctx.word("options") - 0.2, vol: 0.18 },
    ];
  },
};
