// 11 · The pause (night). The freshness dial engraves on the left; from "quiet" its accent
// arc runs round to 150 minutes and the hand stops there on "minutes". On "pauses" PAUSED
// is named, OPEN SLOTS falls to 0 (what a paused Book offers: src/booking.js:86) and the
// real paused page (local run, before its first publish) is ringed on "nothing". On
// "publishes" the dial resets, the same page comes back with times (the same local run,
// after a publish) and the counter returns to the live 43 on "again".

import { PL, mount } from "./_mount.mjs";

const CROP = { x: 561, y: 283, w: 759, h: 488 };
const M = { x: 1010, y: 262, w: 740 };

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--link); }
#s11 .plate-svg .K text { fill: var(--link); }
#s11 .mount .im1 { opacity: 0; }
#s11 .tag { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, ["local-paused-month@2x.png", "local-open-month@2x.png"], CROP, M, { id: "s11-m" });
    const r = [m.X(1052), m.Y(372), m.X(1306), m.Y(598)];
    return `${ctx.fig(7, "THE PAUSE · LOCAL RUN")}
<div class="pw" id="s11-pw">${ctx.plate("fresh")}</div>
${m.html}
<div class="tag" id="s11-t0" style="left:${M.x}px;top:${M.y + m.h + 30}px">BEFORE A PUBLISH: PAUSED</div>
<div class="tag" id="s11-t1" style="left:${M.x}px;top:${M.y + m.h + 30}px;opacity:0">AFTER A PUBLISH: OPEN</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s11-ring" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="12"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo($("#s11-m"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.2);
    tl.fromTo($("#s11-t0"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.8);
    const quiet = k.word(seg, "quiet"), minutes = k.word(seg, "minutes"), pauses = k.word(seg, "pauses");
    const nothing = k.word(seg, "nothing"), pub = k.word(seg, "publishes"), again = k.word(seg, "again");
    const arc = svg.querySelector(".K-arc path");
    const hand = Array.from(svg.querySelectorAll(".K-hand path"));
    const paused = Array.from(svg.querySelectorAll(".K-paused text"));
    // the quiet stretch runs round the dial to 150
    k.draw([arc], quiet - 0.1, Math.max(0.6, minutes - quiet + 0.3), 0, "power1.inOut");
    k.draw(hand, minutes + 0.05, 0.5, 0.15, "power2.out");
    tl.fromTo(paused, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, pauses - 0.05);
    k.counter(pauses, "OPEN SLOTS", 0, 0.8);
    k.draw([$("#s11-ring")], nothing - 0.15, 0.6, 0, "power2.inOut");
    // a publish: the dial resets and the page offers times again
    tl.fromTo(arc, { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.6, ease: "power2.in", immediateRender: false }, pub);
    tl.fromTo([...hand, ...paused], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, pub);
    tl.fromTo($("#s11-ring"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, pub);
    tl.fromTo($("#s11-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.inOut", immediateRender: false }, pub + 0.1);
    tl.fromTo($("#s11-t0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, pub + 0.1);
    tl.fromTo($("#s11-t1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, pub + 0.4);
    k.counter(again, "OPEN SLOTS", 43, 1.0);
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("pauses") - 0.05, vol: 0.3 },
      { name: "tick", at: ctx.word("again") + 0.1, vol: 0.22 },
    ];
  },
};
