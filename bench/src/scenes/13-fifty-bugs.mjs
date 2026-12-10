// 13 · Fifty real bugs. The coding plate, at night: the pipeline engraves (the patch, the
// official grader, RESOLVED); on "fifty real GitHub issues" the deck of issues draws with two
// real titles; on "alone" the container outlines in the accent; on "terminal" the shell
// window types itself; on "no network" the globe draws and its cable is cut.

import { plateBox } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .cam { position: absolute; inset: 0; transform-origin: 960px 520px; }
#s13 .pw { ${plateBox(160, 110)} }
#s13 .plate-svg .X-issues, #s13 .plate-svg .X-term { color: var(--ink); }
#s13 .plate-svg .X-net { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(10, "FIFTY REAL BUGS · SWE-BENCH VERIFIED MINI")}
<div class="cam" id="s13-cam"><div class="pw" id="s13-pw">${ctx.plate("swe")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    const part = (name, at, dur, spread, tStagger = 0.08) => {
      const g = svg.querySelector(".X-" + name);
      if (!g) return;
      const sh = Array.from(g.querySelectorAll(SH));
      if (sh.length) k.draw(sh, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: tStagger }, at + 0.2);
    };
    const tFifty = k.word(seg, "fifty"), tAlone = k.word(seg, "alone"), tTerm = k.word(seg, "terminal"), tNo = k.word(seg, "no");
    k.drawPlate(svg, S, T, { acc: tAlone - 0.2, lbl: 0.6, mainSpread: 0.35, detSpread: 0.35, accSpread: 0.6 });
    part("issues", tFifty - 0.2, 0.55, 1.0, 0.1);
    part("term", tTerm - 0.3, 0.35, 0.8, 0.1);
    part("net", tNo - 0.25, 0.45, 0.5, 0.2);
    tl.fromTo($("#s13-cam"), { scale: 1.015 }, { scale: 1, duration: T, ease: "power1.out" }, S);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("terminal") - 0.2, vol: 0.16 }, { name: "seal", at: ctx.word("network") + 0.05, vol: 0.2 }];
  },
};
