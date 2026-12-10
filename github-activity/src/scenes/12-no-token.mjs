// 12 · No token (night). The same code built and run with no GITHUB_TOKEN at all (local run,
// 10 Dec 2026, 21:46 UTC): it still renders, every count at 0 and "0 public", with the page's
// own alert (src/app/page.tsx:16-20; the message is src/lib/github.ts:106). PUBLIC REPOS falls
// to 0 on "loads"; the zeros are ringed on "zeros", the missing token on "missing", with the
// README's setting for it (README:21: a fine-grained, read-only token for public repositories).

import { mount } from "./_mount.mjs";

const CROP = { x: 248, y: 80, w: 1104, h: 265 };
const M = { x: 310, y: 318, w: 1300 };

export default {
  id: "12",
  css: `
#s12 .callout-label.top { left: 600px; top: 232px; }
`,
  html(ctx) {
    const m = mount(ctx, "local-no-token@2x.png", CROP, M, { id: "s12-m" });
    const { X, Y, s } = m;
    // the five zeros, boxed around the glyphs (1x: the big one 196..236 high, the others 197..217),
    // clear of the small labels above them (which end at 186)
    const zs = [[265, 297, 196, 236], [488, 504, 197, 218], [711, 727, 197, 218], [935, 951, 197, 218], [1158, 1174, 197, 218]]
      .map(([x0, x1, y0, y1]) => ({ x: Math.round(X(x0) - 8), y: Math.round(Y(y0) - 6), w: Math.round((x1 - x0) * s + 16), h: Math.round((y1 - y0) * s + 12) }));
    // GITHUB_TOKEN is not configured, 454..667 x 99..117
    const tk = [X(454) - 5, Y(99) - 7, X(667) + 5, Y(117) + 7];
    const tx = Math.round((tk[0] + tk[2]) / 2);
    return `${ctx.fig(8, "NO TOKEN · LOCAL RUN, 10 DEC 2026, 21:46 UTC")}
<div class="rig" id="s12-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${zs.map((z, i) => `<rect pathLength="100" class="s12-z" id="s12-z${i}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="10"/>`).join("\n  ")}
  <rect pathLength="100" id="s12-c1" x="${tk[0]}" y="${tk[1]}" width="${tk[2] - tk[0]}" height="${tk[3] - tk[1]}" rx="10"/>
  <path pathLength="100" id="s12-l1" d="M${tx} ${tk[1] - 4}L${tx} 278"/>
</svg>
<div class="callout-label top" id="s12-t1">what is missing: a read-only token</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    k.counter(k.word(seg, "loads") - 0.1, "PUBLIC REPOS", 0, 1.0);
    k.draw(Array.from(el.querySelectorAll(".s12-z")), k.word(seg, "zeros") - 0.15, 0.5, 0.5, "power2.inOut");
    const t = k.word(seg, "missing") - 0.15;
    k.draw([$("#s12-c1")], t, 0.55, 0, "power2.inOut");
    k.draw([$("#s12-l1")], t + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s12-t1"), t + 0.4, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("loads"), vol: 0.18 }];
  },
};
