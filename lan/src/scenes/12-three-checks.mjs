// 12 · Three checks. Night. Three doors engrave; each one's check is written on as it is named:
// lan-server's Clerk token check on "server" (server/auth.go, 401), Headscale's one group per
// network on "Headscale's" (server/headscale.go), and each peer's WhoIs on "each" (the accent;
// cli/up.go:155-170, 403). On "connection" the peer's padlock clicks: every connection.

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-peer { color: var(--link); }
#s12 .plate-svg .K-peer text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "WHERE IDENTITY IS CHECKED · VALUES FROM THE LOCAL RUN")}
<div class="pw" id="s12-pw">${ctx.plate("checks")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.2, mainSpread: 0.16, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, dur = 0.6, spread = 0.15) => {
      const g = G(key);
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at + 0.15);
    };
    show("server", k.word(seg, "server") - 0.25, 0.6, 0.2);
    show("policy", k.word(seg, "Headscale's") - 0.2, 0.6, 0.2);
    show("peer", k.word(seg, "each") - 0.2, 0.6, 0.2);
    // every connection: the peer's door and its padlock pulse once
    const pk = G("peer");
    const c = k.word(seg, "connection");
    if (pk) tl.fromTo(pk, { opacity: 1 }, { opacity: 0.45, duration: 0.18, ease: "power1.in", yoyo: true, repeat: 1, immediateRender: false }, c);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("server") - 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("Headscale's") - 0.15, vol: 0.16 },
      { name: "lock", at: ctx.word("connection"), vol: 0.22 },
    ];
  },
};
