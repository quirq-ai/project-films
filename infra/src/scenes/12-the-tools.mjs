// 12 · The tools. The tools plate, station by station on the words (toolchains as the line
// opens on "Tools"): toolchains publishes
// CPython 3.14.8 by digest, the digest travels on (promoted.toml), rollers reads it, sync
// carries the pin into xo-space's manifest, and the roll stops at a pull request (in the
// accent). Two real records under it: the rollers' last weekly run (7 Dec 2026, 19:47 UTC:
// "toolchain pins are current") and xo-space's pin, infra/repo.toml lines 11 to 14 at
// 1d90251 (the source URL cut with "…"). No roll has been needed yet (FACTS.md).

import { acts, actsCss, card, cardCss } from "./_kit.mjs";

const PIN = [
  ["11", `# linux-x86_64 is built so far. <span class="tg">Rollers move this pin; never edit it by hand.<u id="s12-u1"></u></span>`],
  ["12", `[toolchains.python]`],
  ["13", `version = "3.14.8"`],
  ["14", `platforms."linux-x86_64" = { source = "oci://ghcr.io/…/python@sha256:32c0b762…", … }`],
];

export default {
  id: "12",
  css: `
${actsCss("#s12")}
${cardCss("#s12", { size: 19, lh: 1.5 })}
#s12 .pw { position: absolute; left: 240px; top: 74px; width: 1440px; height: 900px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-5 { color: var(--link); }
#s12 .plate-svg .K-5 text { fill: var(--link); }
#s12 #s12-rl { left: 130px; top: 684px; width: 700px; }
#s12 #s12-pin { left: 870px; top: 684px; width: 920px; }
#s12 #s12-pin .bd { font-size: 16px; }
#s12 .ln .n { display: inline-block; width: 3.2ch; color: var(--muted); }
#s12 .tg { position: relative; }
#s12 .tg u { bottom: -3px; left: 0; right: 0; }
`,
  html(ctx) {
    const rl = card(ctx, "s12-rl", `<b>rollers</b> · weekly run, 7 Dec 2026, 19:47 UTC`, [
      { t: "innernet: toolchain pins are current" },
      { t: "xo-space: toolchain pins are current" },
    ]);
    const pin = card(ctx, "s12-pin", `<b>xo-space</b> · infra/repo.toml at 1d90251`, PIN.map(([n, h]) => ({ h: `<span class="n">${n}</span>${h}` })));
    return `${ctx.fig(9, "THE TOOLS · TOOLCHAINS, ROLLERS, SYNC")}
${acts("s12", ["toolchains", "rollers", "sync"])}
<div class="pw" id="s12-pw">${ctx.plate("tools")}</div>
${rl}
${pin}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6 });
    tl.fromTo($("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const tc = k.word(seg, "toolchains"), rl = k.word(seg, "rollers"), pin = k.word(seg, "pin");
    const at = { 1: S + 0.4, 2: k.word(seg, "digest") - 0.4, 3: rl - 0.15, 4: pin - 0.25, 5: k.word(seg, "stopping") - 0.15 };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], 0.6, 0.25, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.25);
    }
    k.pop($("#s12-a0"), tc - 0.1);
    k.fade($("#s12-al"), (tc - 0.1) - 0.1, 0.3);
    k.pop($("#s12-a1"), rl - 0.1);
    tl.fromTo($("#s12-rl"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, rl + 0.3);
    tl.fromTo($("#s12-pin"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, pin - 0.1);
    k.strike($("#s12-u1"), pin + 0.3, 0.55, 0);
    k.pop($("#s12-a2"), k.word(seg, "sync") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("stopping") - 0.05, vol: 0.22 }];
  },
};
