// 09 · The surface (night). Landed on space-drift, live (10 Dec 2026, the G bonds overlay
// on): the app's own world signature is ringed on "twelve" (12 molecules, 143 atoms, 6.7 MB);
// the caption counts to 143 as the narrator says it; the README.md atom the landing faces is
// ringed on "atoms"; the chemistry tally (src 110 of 143) is boxed on "source". FACTS.md.

import { mount } from "./_mount.mjs";

const CROP = { x: 540, y: 150, w: 1040, h: 650 };
const M = { x: 790, y: 236, w: 1000 };

export default {
  id: "09",
  css: `
#s09 .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s09 .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s09 .callout-label.l { text-align: right; }
#s09 .cap { width: 600px; }
`,
  html(ctx) {
    const m = mount(ctx, "surface-g1@2x.png", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const ws = { x: X(1300) - 6, y: Y(218) - 6, w: X(1560) - X(1300) + 12, h: Y(268) - Y(218) + 12 };
    const wx = Math.round(ws.x + ws.w / 2);
    const at = { cx: Math.round((X(720) + X(878)) / 2), cy: Math.round((Y(455) + Y(608)) / 2), rx: 86, ry: 82 };
    const tally = { x: X(1300) - 7, y: Y(548) - 8, w: X(1560) - X(1300) + 14, h: Y(562) - Y(548) + 16 };
    const ay = 470;
    return `${ctx.fig(5, "THE SURFACE · G OVERLAY · LIVE, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s09-c1" x="${ws.x}" y="${ws.y}" width="${ws.w}" height="${ws.h}" rx="10"/>
  <path pathLength="100" class="cl" id="s09-l1a" d="M${wx} ${ws.y - 4}V${M.y}"/>
  <path pathLength="100" class="cp" id="s09-l1b" d="M${wx} ${M.y - 6}V214H1504"/>
  <ellipse pathLength="100" class="cl" id="s09-c2" cx="${at.cx}" cy="${at.cy}" rx="${at.rx}" ry="${at.ry}"/>
  <path pathLength="100" class="cl" id="s09-l2a" d="M${at.cx - at.rx - 2} ${at.cy - 22}L${at.cx - at.rx - 70} ${ay}H${M.x}"/>
  <path pathLength="100" class="cp" id="s09-l2b" d="M${M.x - 6} ${ay}H766"/>
  <rect pathLength="100" class="cl" id="s09-c3" x="${tally.x}" y="${tally.y}" width="${tally.w}" height="${tally.h}" rx="8"/>
</svg>
<div class="callout-label l" id="s09-t1" style="right:${1920 - 1490}px;top:${214 - 19}px">the app's own count</div>
<div class="callout-label l" id="s09-t2" style="right:${1920 - 754}px;top:${ay - 20}px">an atom: README.md</div>
${ctx.cap("s09c", { big: "143", unit: "ATOMS", title: "On space-drift", line: "12 molecules · 6.7 MB · 110 atoms are source" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s09-m-cam"), { scale: 1.04, transformOrigin: "45% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
    // "twelve": the world signature
    const tw = k.word(seg, "twelve") - 0.15;
    k.draw([$("#s09-c1")], tw, 0.5, 0, "power2.inOut");
    k.draw([$("#s09-l1a")], tw + 0.3, 0.2, 0, "power2.out");
    k.draw([$("#s09-l1b")], tw + 0.45, 0.3, 0, "power2.out");
    k.rise($("#s09-t1"), tw + 0.6, { y: 10, dur: 0.5 });
    // the caption block arrives with the count and lands on 143 as it is said
    const c0 = tw - 0.4;
    k.capBlock("s09c", c0);
    k.countUp("#s09c-big", c0 + 0.1, k.word(seg, "atoms") - (c0 + 0.1), 0, 143);
    // "atoms": the README.md atom the landing faces
    const at = k.word(seg, "atoms") - 0.1;
    k.draw([$("#s09-c2")], at, 0.5, 0, "power2.inOut");
    k.draw([$("#s09-l2a")], at + 0.3, 0.3, 0, "power2.out");
    k.draw([$("#s09-l2b")], at + 0.55, 0.15, 0, "power2.out");
    k.rise($("#s09-t2"), at + 0.6, { y: 10, dur: 0.5 });
    // "source": the planet's chemistry tally
    k.draw([$("#s09-c3")], k.word(seg, "source") - 0.15, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("atoms") - 0.05, vol: 0.14 }];
  },
};
