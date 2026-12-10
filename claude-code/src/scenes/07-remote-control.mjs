// 07 · Remote Control. Top left, the connect page after the code went back, from the LOCAL RUN
// (FACTS.md): "Remote Control is on. Open claude.ai/code or the Claude app and pick film-demo."
// Below and right, the path plate: the container running
// `claude remote-control --name film-demo` (the LOCAL RUN's log line). The stem draws on
// "Control"; the name is underlined on the page and lit in the cutaway on "name"; the browser
// and its path on "claude.ai/code", the phone on "app", each list with the session film-demo;
// on "drive" two pulses run from the devices back to the box (you drive the session there).

import { mount, PL } from "./_mount.mjs";

const CROP = { x: 466, y: 34, w: 668, h: 180 };
const M = { x: 130, y: 226, w: 840 };

export default {
  id: "07",
  css: `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s07 .plate-svg .K { color: var(--ink); }
#s07 .plate-svg .K text { fill: var(--ink2); }
#s07 .plate-svg .K-rc, #s07 .plate-svg .K-bp, #s07 .plate-svg .K-pp, #s07 .plate-svg .K-nb, #s07 .plate-svg .K-np, #s07 .plate-svg .K-nm, #s07 .plate-svg .K-dv { color: var(--link); }
#s07 .plate-svg .K-rc text, #s07 .plate-svg .K-nb text, #s07 .plate-svg .K-np text, #s07 .plate-svg .K-nm text { fill: var(--link); }
#s07 .plate-svg .K-dv path { stroke-dasharray: 7 193; stroke-dashoffset: 9; }
`,
  html(ctx) {
    const m = mount(ctx, "connect-running@2x.png", CROP, M, { id: "s07-m" });
    const { X, Y } = m;
    // capture pixels (1x): "film-demo" 1009..1090 x 145..165
    const u = `<path pathLength="100" id="s07-k0" d="M${X(1008)} ${Y(168) + 3}H${X(1091)}"/>`;
    return `${ctx.fig(4, "REMOTE CONTROL · THE PAGE FROM A LOCAL RUN")}
<div class="pw" id="s07-pw">${ctx.plate("path")}</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${u}</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, lblSpan: 0.5, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo($("#s07-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.1);
    tl.fromTo($("#s07-pw"), { scale: 1.02, transformOrigin: "40% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (n, at, dur = 0.7) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      const shapes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect"));
      if (shapes.length) k.draw(shapes, at, dur, 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at + (shapes.length ? dur * 0.6 : 0));
    };
    key("rc", k.word(seg, "Control") - 0.1, 0.55);
    const name = k.word(seg, "name") - 0.1;
    k.draw([$("#s07-k0")], name, 0.4, 0, "power2.out");
    key("nm", name + 0.1, 0.3);
    const web = k.word(seg, "claude.ai/code") - 0.15;
    key("bp", web, 0.5);
    key("b", web + 0.25, 0.8);
    key("nb", web + 0.95, 0.5);
    const app = k.word(seg, "app") - 0.45;
    key("pp", app, 0.5);
    key("p", app + 0.25, 0.7);
    key("np", app + 0.8, 0.45);
    // the drive pulses: a short dash runs from each device back to the box, twice
    const drive = k.word(seg, "drive") - 0.15;
    const dv = Array.from(svg.querySelectorAll(".K-dv path"));
    for (const [i, p] of dv.entries())
      for (const r of [0, 1]) tl.fromTo(p, { strokeDashoffset: 9 }, { strokeDashoffset: -102, duration: 0.8, ease: "power1.inOut", immediateRender: r === 0 }, drive + i * 0.1 + r * 0.6);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("name"), vol: 0.14 }, { name: "whoosh", at: ctx.word("drive") - 0.05, vol: 0.16 }];
  },
};
