// 08 · Nothing lost. The saved call from the LOCAL RUN: its two-sided waveform (You above,
// Other side below), with the stretch the program was stopped (0:06.2 to 0:10.8, from the
// record log) shaded from the start. On "back" its end is marked; on "sent" the one upload
// that carried the waiting 110 KB (at 0:14.6) is marked; on "Theo's" a ring draws round his
// first answer, inside the shaded stretch. SECONDS SAVED: 6, then 14, then all 28.

import { mount } from "./_mount.mjs";

// Title, meta line, waveform and legend of the saved call, 1x capture pixels.
const CROP = { x: 380, y: 64, w: 950, h: 226 };
const M = { x: 160, y: 214, w: 1600 };

export default {
  id: "08",
  css: `
#s08 .band { position: absolute; background: color-mix(in oklab, var(--link) 11%, transparent); border-left: 2px dashed var(--link); border-right: 2px dashed var(--link); }
#s08 .lab { position: absolute; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s08 .lab b { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); margin-right: 14px; }
#s08 .lab.c { transform: translateX(-50%); }
`,
  html(ctx) {
    const m = mount(ctx, "saved@2x.png", CROP, M, { id: "s08-m" });
    const { X, Y } = m;
    const T = (t) => X(392 + (918 * t) / 28.2);
    const x0 = T(6.23), x1 = T(10.75), xs = T(14.65);
    const yTop = Y(160), yBot = Y(258), yBase = Y(212);
    const cx = Math.round((x0 + x1) / 2);
    return `${ctx.fig(5, "THE SAVED CALL · LOCAL RUN")}
${m.html}
<div class="band" id="s08-band" style="left:${x0}px;top:${yTop}px;width:${x1 - x0}px;height:${yBot - yTop}px"></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s08-l1" d="M${cx} ${yBot + 6}L${cx} 676"/>
  <path pathLength="100" id="s08-back" d="M${x1} ${yTop - 22}L${x1} ${yBot + 22}"/>
  <path pathLength="100" id="s08-l2" d="M${xs} ${yTop - 10}L${xs} 676"/>
  <rect pathLength="100" id="s08-ring" x="${T(6.2)}" y="${yBase + 2}" width="${T(10.7) - T(6.2)}" height="${yBot - yBase + 6}" rx="10"/>
</svg>
<div class="lab c" id="s08-t1" style="left:${cx}px;top:688px"><b>0:06 TO 0:10</b>program stopped</div>
<div class="lab" id="s08-t2" style="left:${xs - 14}px;top:688px"><b>0:14</b>the waiting 110 KB, sent in one go</div>
<div class="lab c" id="s08-t3" style="left:${cx}px;top:740px">Theo's answer, all of it said while it was down</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s08-m-cam"), { scale: 1.02, transformOrigin: "35% 70%" }, { scale: 1, duration: T, ease: "power1.out" }, S + 0.05);
    tl.fromTo($("#s08-band"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.25);
    k.draw([$("#s08-l1")], S + 0.4, 0.4, 0, "power2.out");
    k.rise($("#s08-t1"), S + 0.6, { y: 10, dur: 0.5 });
    k.draw([$("#s08-back")], k.word(seg, "back") - 0.2, 0.5, 0, "power2.out");
    const sent = k.word(seg, "sent") - 0.2;
    k.draw([$("#s08-l2")], sent, 0.45, 0, "power2.out");
    k.rise($("#s08-t2"), sent + 0.3, { y: 10, dur: 0.5 });
    k.counter(sent + 0.2, "SECONDS SAVED", 14, 0.6);
    const theo = k.word(seg, "Theo's") - 0.15;
    k.draw([$("#s08-ring")], theo, 0.6, 0, "power2.inOut");
    k.rise($("#s08-t3"), theo + 0.35, { y: 10, dur: 0.5 });
    k.counter(k.word(seg, "there") - 0.5, "SECONDS SAVED", 28, 1.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("back") - 0.2, vol: 0.16 },
      { name: "whoosh", at: ctx.word("sent") - 0.2, vol: 0.2 },
      { name: "pencil", at: ctx.word("Theo's") - 0.15, vol: 0.14 },
    ];
  },
};
