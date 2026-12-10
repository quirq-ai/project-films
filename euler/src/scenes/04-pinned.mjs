// 04 · Pinned, not copied. The pins plate: each app's own repository, its pin in
// infra/repo.toml, setup (app/<id> plus Euler's adapter) and the build the manifest names
// (FACTS.md, How it knows each app). The rows engrave first; on "apps" the brackets say what
// lives where; on "pins" each pin reaches back to one commit of its own repository (the real
// short hashes, in the accent); on "manifest" euler.workspace.json is ringed; on "build" the
// builds and their output folders arrive.

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-pin, #s04 .plate-svg .K-man { color: var(--link); }
#s04 .plate-svg .K-pin text { fill: var(--link); }
#s04 .plate-svg .K-build text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(1, "PINNED, NOT COPIED")}
<div class="pw" id="s04-pw">${ctx.plate("pins")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.45, lblSpan: 1.1, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["copy", "apps", -0.05, 0.3], ["pin", "pins", -0.15, 0.5], ["man", "manifest", -0.15, 0.1], ["build", "build", -0.2, 0.45]];
    for (const [g0, w, off, spread] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle")), t, 0.6, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: Math.min(0.08, 0.5 / tx.length) }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("pins") - 0.05, vol: 0.14 }];
  },
};
