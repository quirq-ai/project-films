// 06 · Start and stop. The switch plate: Innernet's build, its prepared runtime and its route,
// joined by the route's handler (src/compiled.mjs:133-159). On "mounts" the build feeds the
// runtime and the switch closes; on "exists" the build is checked and the START line lands.
// On "Stop" the HUD's Running count falls to 2 (Home's count with one app stopped, FACTS.md,
// The HUD) and the STOP line lands; on "route" the switch opens and a request now gets 503;
// on "ready" the runtime is ringed, kept; on "restart" the switch closes on the same runtime
// and the count returns to 3.

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink); }
#s06 .plate-svg .K-on, #s06 .plate-svg .K-check, #s06 .plate-svg .K-kept { color: var(--link); }
#s06 .plate-svg .K-check text, #s06 .plate-svg .K-kept text { fill: var(--link); }
#s06 .plate-svg .K-off text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(3, "START, STOP, RESTART")}
<div class="pw" id="s06-pw">${ctx.plate("switch")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const G = (key) => svg.querySelector(".K-" + key);
    const strokes = (key) => Array.from(G(key).querySelectorAll("path,line,rect,circle"));
    const texts = (key) => Array.from(G(key).querySelectorAll("text"));
    const showText = (key, t) => tl.fromTo(texts(key), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06 }, t);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, lblSpan: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);

    // Start: the build feeds the runtime, the switch closes, the build is found
    const mo = k.word(seg, "mounts");
    k.draw(strokes("prep"), mo - 0.35, 0.5, 0, "power2.inOut");
    k.draw(strokes("on"), mo + 0.05, 0.35, 0, "power3.out");
    const ex = k.word(seg, "exists");
    k.draw(strokes("check"), ex - 0.25, 0.45, 0.15, "power2.inOut");
    showText("check", ex - 0.05);
    showText("l1", ex + 0.1);

    // Stop: the count falls, the switch opens, a request gets 503
    const st = k.word(seg, "stop");
    k.counter(st, "RUNNING", 2, 0.5);
    tl.fromTo(texts("l1"), { opacity: 1 }, { opacity: 0.4, duration: 0.3, ease: "none", immediateRender: false }, st);
    showText("l2", st + 0.05);
    const ro = k.word(seg, "route");
    tl.fromTo(G("on"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, ro - 0.25);
    k.draw(strokes("off"), ro - 0.2, 0.35, 0, "power3.out");
    showText("off", ro + 0.1);

    // Kept: the runtime stays prepared
    const rd = k.word(seg, "ready");
    k.draw(strokes("kept"), rd - 0.25, 0.6, 0, "power2.inOut");
    showText("kept", rd);

    // Restart: the same runtime, the switch closes again
    const re = k.word(seg, "restart");
    tl.fromTo(G("off"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, re - 0.05);
    tl.fromTo(G("on"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, re + 0.05);
    k.counter(re + 0.05, "RUNNING", 3, 0.5);
    tl.fromTo(texts("l2"), { opacity: 1 }, { opacity: 0.4, duration: 0.3, ease: "none", immediateRender: false }, re);
    showText("l3", re + 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("mounts") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("route") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("restart") + 0.05, vol: 0.14 },
    ];
  },
};
