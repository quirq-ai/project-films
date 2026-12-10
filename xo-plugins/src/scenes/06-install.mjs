// 06 · Install. Two crops of the README as GitHub renders it, captured live and signed out on
// 10 Dec 2026 at 22:11 UTC (FACTS.md "F06"): its Install block (README.md:12-20) and, a little
// further down, the line on the XO MCP server (README.md:39-40). Nothing covered or retouched;
// the crops leave out the sidebar (the contributor's login and avatar). The HUD counts STEPS 1
// to 3: the marketplace's line underlined on "Add" (Claude Code clones the repo: the docs),
// xo@xo on "xo@xo" (the plugin, then the marketplace, docs), xo-dev@xo after it; the second crop
// rises on "then", "sign in with your XO account" underlined on "sign", /mcp and xo on "/mcp".

import { mount } from "./_mount.mjs";

// both crops at the same scale (1500 / 838), so they read as one page; the install block's
// labels sit on its own blank right side, the sign-in line's below it
const A = { crop: { x: 225, y: 920, w: 838, h: 172 }, m: { x: 120, y: 236, w: 1500 } };
const B = { crop: { x: 225, y: 1464, w: 838, h: 58 }, m: { x: 120, y: 600, w: 1500 } };
// the install block's font: 8.0 px a character from x 241 (the capture's 1x pixels)
const c = (n) => 241 + 8 * n;
const UA = [
  ["add", c(14), c(50), 956],
  ["xo", c(22), c(27), 1015],
  ["dev", c(22), c(31), 1074],
];
const UB = [
  ["sign", 918, 1031, 1491],
  ["acct", 257, 381, 1515],
  ["mcp", 778, 820, 1491],
  ["xo2", 887, 914, 1491],
];

export default {
  id: "06",
  css: `
#s06 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s06 .lab { left: 1110px; font-size: 27px; }
#s06 .lab.below { left: 1500px; }
#s06 .lab.dim { color: var(--muted); }
`,
  html(ctx) {
    const a = mount(ctx, "gh-home@2x.png", A.crop, A.m, { id: "s06-a", capW: 1600 });
    const b = mount(ctx, "gh-home@2x.png", B.crop, B.m, { id: "s06-b", capW: 1600 });
    const ul = (m, [id, x0, x1, y]) => `<div class="ul" id="s06-u-${id}" style="left:${m.X(x0)}px;top:${m.Y(y)}px;width:${m.X(x1) - m.X(x0)}px"></div>`;
    const yA = (y) => a.Y(y), yB = (y) => b.Y(y);
    // the sign-in label hangs below the second crop, from the middle of "and sign in with"
    const sx = Math.round((b.X(918) + b.X(1031)) / 2), sy = Math.round(b.Y(1522) + 64);
    return `${ctx.fig(3, "README.md ON GITHUB · LIVE, 10 DEC 2026, 22:11 UTC")}
<div class="pg" id="s06-pa">${a.html}${UA.map((u) => ul(a, u)).join("")}</div>
<div class="pg" id="s06-pb">${b.html}${UB.map((u) => ul(b, u)).join("")}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s06-k-add" d="M${a.X(c(50)) + 10} ${yA(947)}H1094"/>
  <path pathLength="100" id="s06-k-xo" d="M${a.X(c(27)) + 10} ${yA(1006)}H1094"/>
  <path pathLength="100" id="s06-k-dev" d="M${a.X(c(31)) + 10} ${yA(1065)}H1094"/>
  <path pathLength="100" id="s06-k-sign" d="M${sx} ${yB(1491) + 8}V${sy}H1488"/>
</svg>
<div class="callout-label lab" id="s06-l-add" style="top:${yA(947) - 34}px">adds the catalog:<br>Claude Code clones the repo</div>
<div class="callout-label lab" id="s06-l-xo" style="top:${yA(1006) - 18}px">plugin xo @ marketplace xo</div>
<div class="callout-label lab dim" id="s06-l-dev" style="top:${yA(1065) - 18}px">or xo-dev, for XO on dev</div>
<div class="callout-label lab below" id="s06-l-sign" style="top:${sy - 34}px">dev and prod logins<br>are kept apart</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-pa"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-a-cam"), { scale: 1.03, transformOrigin: "30% 40%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    const callout = (id, at) => {
      k.draw([$("#s06-k-" + id)], at, 0.4, 0, "power2.out");
      k.rise($("#s06-l-" + id), at + 0.2, { y: 8, dur: 0.5 });
    };
    // 1 add the marketplace
    const add = k.word(seg, "Add") - 0.05;
    k.strike($("#s06-u-add"), add, 0.5, 0);
    callout("add", add + 0.35);
    k.counter(add + 0.05, "STEPS", 1, 0.3);
    // 2 install the plugin: xo@xo (xo-dev@xo beside it)
    const ins = k.word(seg, "xo@xo") - 0.1;
    k.strike($("#s06-u-xo"), ins, 0.4, 0);
    callout("xo", ins + 0.3);
    k.counter(k.word(seg, "install") - 0.05, "STEPS", 2, 0.3);
    k.strike($("#s06-u-dev"), ins + 0.9, 0.4, 0);
    callout("dev", ins + 1.1);
    // 3 sign in through /mcp
    tl.fromTo($("#s06-pb"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, k.word(seg, "then") - 0.2);
    const sign = k.word(seg, "sign") - 0.05;
    k.strike([$("#s06-u-sign"), $("#s06-u-acct")], sign, 0.45, 0.25);
    k.counter(sign + 0.05, "STEPS", 3, 0.3);
    const mcp = k.word(seg, "/mcp") - 0.1;
    k.strike([$("#s06-u-mcp"), $("#s06-u-xo2")], mcp, 0.35, 0.3);
    callout("sign", mcp + 0.35);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Add"), vol: 0.12 },
      { name: "tick", at: ctx.word("install"), vol: 0.12 },
      { name: "tick", at: ctx.word("sign"), vol: 0.12 },
    ];
  },
};
