// 10 · Keep (night). The save, live on 10 Dec 2026 in a fresh browser profile. Left, the
// side panel: Santorini's card as it landed (santorini), then with its bookmark filled after
// one click on "Save place" (save-toast; the toast itself sits on the credit row, so it is
// cropped out), then "Your places" with "Saved places · 4 locations" (saved-4), then the
// Projects panel with "Places to go · 3 places · Saved on this device" (projects). Right, the
// "Add to a project" dialog (add-dialog), with a ring on Places to go. The HUD's SAVED
// PLACES ticks from 3 to 4 on "Bookmark".

import { M, COL, still, CALLOUT_CSS } from "./_kit.mjs";

const A = { x: 120, y: 214, w: 392 };
const CA = { x: 72, y: 64, w: 384, h: 640 };
const B = { x: 610, y: 300, w: 660 };
const CB = { x: 560, y: 352, w: 480, h: 296 };

export default {
  id: "10",
  css: CALLOUT_CSS("s10") + `
#s10 .im1, #s10 .im2, #s10 .im3 { opacity: 0; }
#s10 .stack { top: 300px; }
`,
  html(ctx) {
    const a = still(ctx, ["santorini", "save-toast", "saved-4", "projects"], CA, A, { id: "s10-a" });
    const b = still(ctx, "add-dialog", CB, B, { id: "s10-b" });
    return `${ctx.fig(7, "KEEP A PLACE · LIVE")}
${a.html}
${b.html}
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0">
  <circle pathLength="100" class="cl" id="s10-c1" cx="${a.X(358)}" cy="${a.Y(521)}" r="30"/>
  <rect pathLength="100" class="cl" id="s10-c2" x="${a.X(90)}" y="${a.Y(342)}" width="${a.X(434) - a.X(90)}" height="${a.Y(376) - a.Y(342)}" rx="8"/>
  <rect pathLength="100" class="cl" id="s10-c3" x="${b.X(588)}" y="${b.Y(472)}" width="${b.X(1013) - b.X(588)}" height="${b.Y(553) - b.Y(472)}" rx="12"/>
</svg>
<div class="stack" id="s10-stack">
  <div class="row" id="s10-k1">SAVED PLACES · <b>3 → 4</b></div>
  <div class="row" id="s10-k2">PLACES TO GO · <b>2 → 3</b> PLACES</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s10-a"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const bk = k.word(seg, "Bookmark");
    k.draw([$("s10-c1")], bk - 0.1, 0.4, 0, "power2.out");
    tl.fromTo($("s10-a-i1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, bk + 0.25);
    k.counter(bk + 0.3, "SAVED PLACES", 4, 0.6);
    k.rise($("s10-k1"), bk + 0.3, { y: 8, dur: 0.45 });
    const sv = k.word(seg, "saved") - 0.1;
    tl.fromTo($("s10-c1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, sv);
    tl.fromTo($("s10-a-i2"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, sv);
    k.draw([$("s10-c2")], sv + 0.4, 0.45, 0, "power2.out");
    const ad = k.word(seg, "Add") - 0.15;
    tl.fromTo($("s10-b"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, ad);
    tl.fromTo($("s10-c2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, ad);
    const pg = k.word(seg, "Places") - 0.15;
    k.draw([$("s10-c3")], pg, 0.45, 0, "power2.out");
    tl.fromTo($("s10-a-i3"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, pg + 0.5);
    k.rise($("s10-k2"), pg + 0.5, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Bookmark") + 0.28, vol: 0.2 }];
  },
};
