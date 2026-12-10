// 05 · Kept. Claude Code keeps transcripts 30 days by default (cleanupPeriodDays; Claude Code
// docs, read 11 Dec 2026); Argus keeps the rows. The files engrave first along a 120-day
// axis; the older nine are struck on "deletes" and fade; the 30-day bracket draws on
// "thirty"; Argus's ledger of rows, the accent, draws on "keeps", and its notes on "good".

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-del { color: var(--ink); }
#s05 .plate-svg .K-win text { fill: var(--ink); }
#s05 .plate-svg .K-keep { color: var(--link); }
#s05 .plate-svg .K-keep text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "KEPT FOR GOOD · 30 DAYS AGAINST EVERY ROW")}
<div class="pw" id="s05-pw">${ctx.plate("kept")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const keeps = k.word(seg, "keeps");
    k.drawPlate(svg, S, T, { acc: keeps - 0.25, accSpread: 0.8, lbl: 0.4, mainSpread: 0.1, detSpread: 0.12, lblSpan: 0.8 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const g = (key) => svg.querySelector(".K-" + key);
    const strokes = (key) => Array.from(g(key)?.querySelectorAll(SH) ?? []);
    const texts = (key) => Array.from(g(key)?.querySelectorAll("text") ?? []);
    // the older files engrave with the rest
    k.draw(strokes("old"), S + 0.25, 0.8, 0.9, "power2.inOut");
    // struck on "deletes", then they fade
    const del = k.word(seg, "deletes") - 0.1;
    k.draw(strokes("del"), del, 0.35, 0.8, "power2.out");
    tl.fromTo(texts("del"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, del + 0.5);
    const days = k.word(seg, "days") + 0.3;
    tl.fromTo([g("old"), g("del")], { opacity: 1 }, { opacity: 0.22, duration: 0.8, ease: "power1.inOut" }, days);
    // the 30-day window
    const win = k.word(seg, "thirty") - 0.15;
    k.draw(strokes("win"), win, 0.55, 0.15, "power2.inOut");
    tl.fromTo(texts("win"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, win + 0.2);
    // the ledger's notes
    const good = k.word(seg, "good") - 0.2;
    k.draw(strokes("keep"), good, 0.5, 0, "power2.out");
    tl.fromTo(texts("keep"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.15 }, good + 0.15);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("deletes") - 0.1, vol: 0.14 },
      { name: "seal", at: ctx.word("keeps") - 0.1, vol: 0.18 },
    ];
  },
};
