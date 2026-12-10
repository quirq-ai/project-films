// 04 · Five commands. The README's "Use" table and the line under it, as GitHub renders them
// (README.md:30-41), captured live and signed out on 10 Dec 2026 at 21:21 UTC. Nothing on the
// page is covered or retouched. On "five" the five commands are ringed one by one and the HUD
// counts COMMANDS 1 to 5; on "skill" the line "launchpad skill loads on its own" is underlined.

import { mount } from "./_mount.mjs";

// The capture is 1600 x 2200 at 1x; the Use heading, the table and the plain-requests line.
const CROP = { x: 440, y: 985, w: 1040, h: 360 };
const M = { x: 130, y: 250, w: 1270 };
// the five command cells: [x0, x1, centre y] in the capture's 1x pixels
const CMDS = [[462, 711, 1102], [462, 547, 1139], [462, 685, 1176], [462, 598, 1213], [462, 660, 1250]];

export default {
  id: "04",
  css: `
#s04 .lab { left: 1452px; }
#s04 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-readme@2x.png", CROP, M, { id: "s04-m", capW: 1600 });
    const { X, Y } = m;
    const rings = CMDS.map(([x0, x1, cy], i) => `<rect pathLength="100" id="s04-r${i}" x="${X(x0) - 6}" y="${Y(cy - 14)}" width="${X(x1) - X(x0) + 12}" height="${Y(cy + 14) - Y(cy - 14)}" rx="9"/>`).join("");
    const bx = X(1302), by0 = Y(1086), by1 = Y(1268), bm = Math.round((by0 + by1) / 2);
    const sy = Y(1322);
    return `${ctx.fig(1, "README.md ON GITHUB · LIVE, 10 DEC 2026, 21:21 UTC")}
<div class="pg" id="s04-pg">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rings}
  <path pathLength="100" id="s04-b" d="M${bx - 12} ${by0}H${bx}V${by1}H${bx - 12}"/>
  <path pathLength="100" id="s04-k0" d="M${bx + 4} ${bm}H1440"/>
  <path pathLength="100" id="s04-k1" d="M${X(702)} ${sy}H1440"/>
</svg>
<div class="ul" id="s04-u" style="left:${X(458)}px;top:${Y(1335)}px;width:${X(695) - X(458)}px"></div>
</div>
<div class="callout-label lab" id="s04-l0" style="top:${bm - 18}px">five slash commands</div>
<div class="callout-label lab" id="s04-l1" style="top:${sy - 36}px">and a skill that<br>loads on its own</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-m-cam"), { scale: 1.03, transformOrigin: "30% 45%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    const five = k.word(seg, "five") - 0.1;
    for (let i = 0; i < 5; i++) {
      k.draw([$("#s04-r" + i)], five + i * 0.16, 0.38, 0, "power2.inOut");
      k.counter(five + i * 0.16 + 0.1, "COMMANDS", i + 1, 0.25);
    }
    k.draw([$("#s04-b"), $("#s04-k0")], five + 0.85, 0.45, 0.2, "power2.inOut");
    k.rise($("#s04-l0"), five + 1.1, { y: 8, dur: 0.5 });
    const skill = k.word(seg, "skill") - 0.1;
    k.strike($("#s04-u"), skill, 0.5, 0);
    k.draw([$("#s04-k1")], skill + 0.45, 0.4, 0, "power2.out");
    k.rise($("#s04-l1"), skill + 0.75, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("five") - 0.02, vol: 0.18 }];
  },
};
