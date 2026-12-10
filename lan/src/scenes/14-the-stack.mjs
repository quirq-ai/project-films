// 14 · The stack. Night. The deploy (deploy/docker-compose.yml, deploy/Caddyfile): two laptops
// running lan, one server with Caddy, lan-server and Headscale. The two Go programs are marked
// on "programs", state.json on "JSON", Headscale's part on "Headscale", its own relay (the
// accent) on "relay", the peers' direct line after it, and the one server on "server". Then
// the project's own end-to-end test, run here (LOCAL RUN): passed 17, failed 0, and the HUD
// counts to it.

import { PL } from "./_mount.mjs";

const e2e = "passed 17, failed 0";

export default {
  id: "14",
  css: `
#s14 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s14 .plate-svg .K { color: var(--ink); }
#s14 .plate-svg .K text { fill: var(--ink2); }
#s14 .plate-svg .K-relay { color: var(--link); }
#s14 .plate-svg .K-relay text { fill: var(--link); }
#s14 .e2e { position: absolute; left: 150px; top: 778px; }
#s14 .e2e .k { font: 500 13px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s14 .e2e .p { margin-top: 10px; display: flex; align-items: center; gap: 16px; padding: 10px 20px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); font: 400 19px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s14 .e2e .p i { font-style: normal; color: var(--muted); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE STACK · E2E: LOCAL RUN")}
<div class="pw" id="s14-pw">${ctx.plate("stack")}</div>
<div class="e2e" id="s14-e2e"><div class="k">THE PROJECT'S OWN TEST · LOCAL RUN</div><div class="p"><i>$ ./e2e/run.sh</i><span>${ctx.esc(e2e)}</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s14-pw"), { scale: 1.02, transformOrigin: "60% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, dur = 0.6, spread = 0.15) => {
      const g = G(key);
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.15);
    };
    show("programs", k.word(seg, "programs") - 0.45, 0.6, 0.2);
    show("json", k.word(seg, "JSON") - 0.15, 0.5, 0.1);
    show("headscale", k.word(seg, "Headscale") - 0.15, 0.5, 0.15);
    const relay = k.word(seg, "relay");
    show("relay", relay - 0.25, 0.6, 0.15);
    show("direct", relay + 0.35, 0.5, 0.1);
    show("server", k.word(seg, "server") - 0.3, 0.6, 0);
    // the project's own test; the HUD keeps the network's one member until it lands, then
    // turns to the test and counts to it
    const t = relay + 0.6;
    k.rise(el.querySelector("#s14-e2e"), t, { y: 12, dur: 0.6 });
    k.counter(t + 0.1, "E2E · PASSED", 0, 0.01);
    k.counter(t + 0.2, "E2E · PASSED", 17, 1.0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("programs") - 0.4, vol: 0.14 },
      { name: "whoosh", at: ctx.word("relay") - 0.2, vol: 0.14 },
      { name: "bell", at: ctx.word("relay") + 0.75, vol: 0.14 },
    ];
  },
};
