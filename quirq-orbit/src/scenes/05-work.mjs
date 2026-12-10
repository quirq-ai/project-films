// 05 · Work. A real click on the live home page (10 Dec 2026, open-work.mp4): 0.8 s in, the
// Work globe's label is clicked (page 1264, 333); the ring swings Work to the front and its
// panel opens on the "Try it live" tab, 14 repositories (defaultCat 'live',
// js/content.js:65). The clip starts 0.3 s in, so the click lands on "Work". On "repository"
// the page for one repository takes over (a live capture of #work/instants): every one of
// the 51 has a phase, so each renders as a showcase (js/main.js:359-379, :451-452), a live
// stage with a play card. The HUD shows REPOS 51.

import { clip, over, overlay, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
const FROM = 0.3;
const FULL = { x: 0, y: 0, w: 1600, h: 1000 };

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + SIDE_CSS("s05") + `
#s05 #s05-b1 { top: 232px; }
#s05 #s05-u1 { top: 452px; }
#s05 #s05-l1 { top: 486px; }
#s05 #s05-rule { top: 560px; width: 560px; }
#s05 #s05-b2 { top: 584px; font-size: 150px; }
#s05 #s05-u2 { top: 752px; }
#s05 #s05-l2 { top: 786px; }
`,
  html(ctx) {
    const m = clip(ctx, "open-work.mp4", M, { id: "s05-m", start: ctx.seg.start, dur: 5.7, from: FROM });
    return `${LIVE("QUIRQ ORBIT · OPENING WORK")}
${m.frame}
<div class="sd big" id="s05-b1">14</div>
<div class="sd unit" id="s05-u1">TRY IT LIVE</div>
<div class="sd ln" id="s05-l1">the tab Work opens on</div>
<div class="sd rl" id="s05-rule"></div>
<div class="sd big" id="s05-b2">51</div>
<div class="sd unit" id="s05-u2">SHOWCASE PAGES</div>
<div class="sd ln" id="s05-l2">one for every repository</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "open-work.mp4", M, { id: "s05-m", start: ctx.seg.start, dur: 5.7, from: FROM });
    const tap = { x: m.X(1264), y: m.Y(333) };
    // the "Try it live 14" tab (page 1004 to 1146, y 258 to 298)
    const tb = { x: m.X(1004), y: m.Y(258), w: m.X(1146) - m.X(1004), h: m.Y(298) - m.Y(258) };
    // the showcase's stage and play card (page 516 to 1446, y 277 to 680)
    const st = { x: m.X(512), y: m.Y(273), w: m.X(1450) - m.X(512), h: m.Y(684) - m.Y(273) };
    const box = (id, b, rx) => `<g id="${id}"><rect pathLength="100" class="halo" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}"/><rect pathLength="100" class="thick" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}"/></g>`;
    const inner = `${over(ctx, "detail-instants@2x.png", FULL, M, { id: "s05-d" })}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s05-tp"><circle pathLength="100" class="halo" cx="${tap.x}" cy="${tap.y}" r="20"/><circle pathLength="100" class="thick" cx="${tap.x}" cy="${tap.y}" r="20"/></g>
  ${box("s05-tb", tb, 12)}
  ${box("s05-st", st, 10)}
</svg>
<div class="pill" id="s05-pl" style="left:${m.X(704)}px;top:${m.Y(138)}px"><b>#work/instants</b></div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the click on Work
    const tp = $("s05-tp");
    k.draw(Array.from(tp.querySelectorAll("circle")), W("Work") - 0.08, 0.35, 0, "power2.out");
    tl.fromTo(tp, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, W("Work") + 0.75);
    // the tab it opens on
    k.draw(Array.from($("s05-tb").querySelectorAll("rect")), W("fourteen") - 0.1, 0.5, 0, "power2.out");
    k.rise($("s05-b1"), W("fourteen") - 0.12, { y: 24, dur: 0.6 });
    k.countUp($("s05-b1"), W("fourteen") - 0.12, 0.7, 0, 14);
    k.fade($("s05-u1"), W("apps") - 0.1, 0.45);
    k.rise($("s05-l1"), W("try") - 0.2, { y: 12 });
    // one repository's page takes over
    const d = $("s05-d");
    tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, W("repository") - 0.25);
    tl.fromTo($("s05-tb"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, W("repository") - 0.25);
    k.strike($("s05-rule"), W("every") - 0.1, 0.6);
    k.draw(Array.from($("s05-st").querySelectorAll("rect")), W("showcase") - 0.12, 0.6, 0, "power2.out");
    tl.fromTo($("s05-pl"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, W("showcase") + 0.2);
    k.rise($("s05-b2"), W("repository") - 0.05, { y: 20, dur: 0.6 });
    k.fade($("s05-u2"), W("showcase") - 0.1, 0.45);
    k.rise($("s05-l2"), W("page") - 0.25, { y: 12 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Work") - 0.02, vol: 0.16 }];
  },
};
