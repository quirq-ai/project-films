// 07 · The program stops. The LOCAL RUN's recorder at 0:09, three seconds after we stopped
// the local program (at 0:06): the time stamp lands on "stopped"; on "middle of the call" a
// line runs from the Computer meter (Theo is answering); on "said" a ring draws round the
// page's notice; on "held" the rail's footer is underlined (67 KB saved, 25 KB waiting).
// Beside it, the uploads of the call's first 9 seconds from the record log: six accepted, then
// three refused (marked on "stopped").
// SECONDS SAVED stays at 6.

import { mount } from "./_mount.mjs";

// The recorder's top (title, clock, meters, the notice) and, apart, its footer line.
const CROP = { x: 0, y: 56, w: 336, h: 344 };
const M = { x: 200, y: 214, w: 540 };
const FOOT = { x: 0, y: 956, w: 336, h: 30 };
const MF = { x: 200, y: 808, w: 540 };

export default {
  id: "07",
  css: `
#s07 .stamp { position: absolute; left: 880px; top: 232px; }
#s07 .stamp .big { font: var(--display-w) 150px/0.86 var(--display); color: var(--ink); }
#s07 .stamp .unit { margin-top: 32px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--link); }
#s07 .stamp .rule { margin-top: 22px; width: 620px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s07 .ups { position: absolute; left: 880px; top: 632px; width: 860px; height: 150px; overflow: visible; }
#s07 .ups .k { font: 500 16px "JetBrains Mono", monospace; letter-spacing: 3px; fill: var(--muted); }
#s07 .ups .t { font: 400 15px "JetBrains Mono", monospace; letter-spacing: 1px; fill: var(--muted); }
#s07 .ups path { stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-dasharray: 100 110; }
#s07 .ups .ok { fill: var(--ink); }
#s07 .ups path.no { stroke: var(--link); stroke-width: 3.2; }
#s07 .callout-label { color: var(--ink); }
#s07 .callout-label b { font-weight: inherit; color: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, "rec-outage@2x.png", CROP, M, { id: "s07-m" });
    const f = mount(ctx, "rec-outage@2x.png", FOOT, MF, { id: "s07-f" });
    const { X, Y } = m;
    const yc = Y(276), yf = f.Y(971);
    // Uploads to the program in the call's first 9 seconds (FACTS.md, record log): six accepted
    // at 1.015 to 6.114 s, then three refused while it was stopped (7.13, 7.64, 8.65 s).
    const ux = (t) => Math.round(10 + t * 88);
    const ok = [1.015, 2.033, 3.053, 4.074, 5.093, 6.114], no = [7.13, 7.64, 8.65];
    const ups = `<svg class="ups" id="s07-ups" viewBox="0 0 860 150"><text class="k" x="0" y="20">UPLOADS TO THE PROGRAM · RECORD LOG</text><path pathLength="100" id="s07-ax" d="M${ux(0)} 100L${ux(9.4)} 100"/>${ok.map((t, i) => `<circle class="ok" id="s07-ok${i}" cx="${ux(t)}" cy="78" r="7"/>`).join("")}${no.map((t, i) => `<path pathLength="100" class="no" id="s07-no${i}" d="M${ux(t) - 8} 70L${ux(t) + 8} 86M${ux(t) + 8} 70L${ux(t) - 8} 86"/>`).join("")}${[0, 3, 6, 9].map((t) => `<text class="t" x="${ux(t)}" y="128" text-anchor="middle">0:0${t}</text>`).join("")}</svg>`;
    return `${ctx.fig(4, "THE RECORDER AT 0:09 · LOCAL RUN")}
${m.html}
${f.html}
<div class="stamp" id="s07-stamp"><div class="big">0:06</div><div class="unit">THE PROGRAM STOPS</div><div class="rule" id="s07-rule"></div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s07-l1" d="M${X(318)} ${yc}L866 ${yc}"/>
  <rect pathLength="100" id="s07-ring" x="${X(20) - 9}" y="${Y(303) - 9}" width="${X(315) - X(20) + 18}" height="${Y(385) - Y(303) + 18}" rx="14"/>
  <path pathLength="100" id="s07-u" d="M${f.X(21)} ${yf + 14}L${f.X(184)} ${yf + 14}"/>
  <path pathLength="100" id="s07-l3" d="M${f.X(194)} ${yf}L866 ${yf}"/>
</svg>
${ups}
<div class="callout-label" id="s07-t1" style="left:880px;top:${yc - 20}px">Theo is still answering</div>
<div class="callout-label" id="s07-t3" style="left:880px;top:${yf - 20}px">6 seconds on disk, <b>25 KB held in the tab</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-f"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.2);
    tl.fromTo($("#s07-m-cam"), { scale: 1.03, transformOrigin: "50% 60%" }, { scale: 1, duration: T, ease: "power1.out" }, S + 0.05);
    tl.fromTo($("#s07-ups .k"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    k.draw([$("#s07-ax")], S + 0.3, 0.6, 0, "power2.out");
    tl.fromTo(Array.from(el.querySelectorAll("#s07-ups .t")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, S + 0.5);
    tl.fromTo(Array.from(el.querySelectorAll("#s07-ups .ok")), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", stagger: 0.07 }, S + 0.5);
    const stop = k.word(seg, "stopped") - 0.25;
    k.draw([$("#s07-no0"), $("#s07-no1"), $("#s07-no2")], stop + 0.5, 0.35, 0.5, "power2.out");
    tl.fromTo($("#s07-stamp .big"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, stop);
    tl.fromTo($("#s07-stamp .unit"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, stop + 0.25);
    tl.fromTo($("#s07-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, stop + 0.1);
    const mid = k.word(seg, "middle") - 0.2;
    k.draw([$("#s07-l1")], mid, 0.5, 0, "power2.out");
    k.rise($("#s07-t1"), mid + 0.3, { y: 10, dur: 0.5 });
    k.draw([$("#s07-ring")], k.word(seg, "said") - 0.2, 0.6, 0, "power2.inOut");
    const held = k.word(seg, "held") - 0.25;
    k.draw([$("#s07-u")], held, 0.45, 0, "power2.out");
    k.draw([$("#s07-l3")], held + 0.15, 0.45, 0, "power2.out");
    k.rise($("#s07-t3"), held + 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("stopped") - 0.2, vol: 0.3 },
      { name: "pencil", at: ctx.word("said") - 0.2, vol: 0.14 },
      { name: "pencil", at: ctx.word("held") - 0.25, vol: 0.12 },
    ];
  },
};
