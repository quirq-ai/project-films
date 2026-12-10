// 12 · The commit. The live Data Lab paused at commit 50 of the bundled example (10 Dec 2026):
// pausing opens the commit bubble under the author at the root, first collapsed, then (on
// "files") with its file list open. Callouts on the words: the title (the message's first line, sun-credit.js) on
// "title", the list of changed files on "files", the line counts on "added" and "removed".
// The minus in "−728" is the product's own sign inside the capture.

import { still, CALLOUT_CSS, IMG } from "./_kit.mjs";

const CROP = { x: 486, y: 122, w: 444, h: 415 };
const M = { x: 260, y: 214, w: 640 };

export default {
  id: "12",
  css: CALLOUT_CSS("s12") + `
#s12 .rig { position: absolute; inset: 0; }
`,
  html(ctx) {
    const m = still(ctx, "live-bubble-c50@2x.png", IMG, CROP, M, { id: "s12-m", layers: [["live-bubble-c50-files@2x.png", "open"]] });
    const R = M.x + M.w, LX = R + 54;
    // page px: the title (510 to 907, 223 to 263); "32 files changed" with its chevron (503 to
    // 615, 296 to 309); "+39 −728 lines" (828 to 907, 296 to 309); the open list (325 to 537)
    const rect = (id, x0, y0, x1, y1, r) => `<rect pathLength="100" class="cl" id="${id}" x="${m.X(x0)}" y="${m.Y(y0)}" width="${m.X(x1) - m.X(x0)}" height="${m.Y(y1) - m.Y(y0)}" rx="${r}"/>`;
    const ty = Math.round((m.Y(216) + m.Y(270)) / 2), ly = Math.round((m.Y(290) + m.Y(315)) / 2);
    const b0 = m.Y(330), b1 = m.Y(530), by = Math.round((b0 + b1) / 2), bx = R + 32;
    return `${ctx.fig(ctx.seg.fig, "THE COMMIT · PAUSED, LIVE AT COMMIT 50 OF 50")}
<div class="rig" id="s12-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s12-c1", 503, 216, 913, 270, 12)}
  <path pathLength="100" class="cl" id="s12-l1a" d="M${m.X(913) + 6} ${ty}H${R}"/>
  <path pathLength="100" class="cp" id="s12-l1b" d="M${R + 6} ${ty}H${R + 44}"/>
  ${rect("s12-c2", 501, 290, 617, 315, 14)}
  <path pathLength="100" class="cp" id="s12-b2" d="M${bx - 10} ${b0}H${bx}V${b1}H${bx - 10}M${bx} ${by}H${bx + 12}"/>
  ${rect("s12-c3", 822, 290, 913, 315, 14)}
  <path pathLength="100" class="cl" id="s12-l3a" d="M${m.X(913) + 6} ${ly}H${R}"/>
  <path pathLength="100" class="cp" id="s12-l3b" d="M${R + 6} ${ly}H${R + 44}"/>
</svg>
</div>
<div class="callout-label" id="s12-t1" style="left:${LX}px;top:${ty - 19}px">its title</div>
<div class="mcap" id="s12-t1b" style="left:${LX + 2}px;top:${ty + 26}px">THE MESSAGE'S FIRST LINE</div>
<div class="callout-label" id="s12-t3" style="left:${LX}px;top:${ly - 19}px">39 lines added, 728 removed</div>
<div class="callout-label" id="s12-t2" style="left:${LX}px;top:${by - 19}px">the 32 files it changed</div>
<div class="mcap" id="s12-t2b" style="left:${LX + 2}px;top:${by + 26}px">HERE 4 REMOVED, 28 MODIFIED</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s12-rig"), { scale: 1, transformOrigin: "30% 40%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    k.rise($(".fig"), S + 0.12, { y: 8, dur: 0.5 });
    const W = (w) => k.word(seg, w);
    // "title"
    const t1 = W("title") - 0.15;
    k.draw([$("#s12-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("#s12-l1a")], t1 + 0.3, 0.3, 0, "power2.out");
    k.draw([$("#s12-l1b")], t1 + 0.55, 0.2, 0, "power2.out");
    k.rise([$("#s12-t1"), $("#s12-t1b")], t1 + 0.6, { y: 10, dur: 0.5, stagger: 0.12 });
    // "files": the list opens (the same bubble, captured with its list expanded)
    const t2 = W("files") - 0.3;
    k.draw([$("#s12-c2")], t2, 0.4, 0, "power2.inOut");
    tl.fromTo($("#s12-m img.open"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, t2 + 0.25);
    k.draw([$("#s12-b2")], t2 + 0.55, 0.5, 0, "power2.out");
    k.rise([$("#s12-t2"), $("#s12-t2b")], t2 + 0.8, { y: 10, dur: 0.5, stagger: 0.12 });
    // "added" and "removed"
    const t3 = W("added") - 0.2;
    k.draw([$("#s12-c3")], t3, 0.45, 0, "power2.inOut");
    k.draw([$("#s12-l3a")], t3 + 0.3, 0.25, 0, "power2.out");
    k.draw([$("#s12-l3b")], t3 + 0.5, 0.2, 0, "power2.out");
    k.rise($("#s12-t3"), t3 + 0.55, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("files") - 0.05, vol: 0.16 }];
  },
};
