// 01 · Who made the pull request? The real command at the left, large, under the sign of your
// computer; under GitHub's sign an empty place, where the page lands on "pull request". Three
// lines on the page are empty. On "Who made it?" the first one is underlined, and stays empty.

import { pageCss, page, PAGE } from "./_page.mjs";

const C = { x: 116, y: 372, w: 772 }, G = { x: 972, y: 330, w: 828 };

export default {
  id: "01",
  css: `${pageCss("#s01")}
#s01 .sign { position: absolute; display: grid; place-items: center; height: 62px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 5px; outline: 1.2px solid var(--ink2); outline-offset: -8px; color: var(--ink); white-space: nowrap; }
#s01 .you { left: ${C.x}px; top: 250px; width: 330px; font: 600 24px/1 "JetBrains Mono", monospace; letter-spacing: 3px; }
#s01 .them { left: ${G.x}px; top: 250px; width: 250px; font: var(--display-w) 42px/1 var(--display); letter-spacing: 8px; padding-left: 8px; }
#s01 .cmd { position: absolute; left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; height: 350px; border: 2.4px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s01 .cmd .bar { height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s01 .cmd .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s01 .cmd .big { position: absolute; left: 40px; top: 98px; font: 500 75px/1 "JetBrains Mono", monospace; letter-spacing: -1px; color: var(--ink); white-space: pre; font-variant-ligatures: none; }
#s01 .cmd .ps { color: var(--link); }
#s01 .cmd .o { position: absolute; left: 44px; font: 400 26px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; }
#s01 .slot { position: absolute; left: ${G.x}px; top: ${G.y}px; width: ${G.w}px; height: ${Math.round((G.w * PAGE.h) / PAGE.w)}px; overflow: visible; }
#s01 .slot rect { fill: none; stroke: var(--link); stroke-width: 2.2; stroke-dasharray: 14 11; }
#s01 .go { position: absolute; inset: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
#s01 .go path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const h = Math.round((G.w * PAGE.h) / PAGE.w);
    return `<div class="sign you" id="s01-you">YOUR COMPUTER</div><div class="sign them" id="s01-them">GITHUB</div>
<div class="cmd" id="s01-cmd"><div class="bar"><i></i><i></i><i></i></div><div class="big"><span class="ps">$ </span><span id="s01-c" data-text="gh pr create">gh pr create</span></div>
<div class="o" id="s01-o1" style="top:216px">...</div><div class="o" id="s01-o2" style="top:268px;color:var(--link)">https://github.com/heron-club/birds/pull/7</div></div>
<svg class="slot" id="s01-slot" viewBox="0 0 ${G.w} ${h}"><rect width="${G.w}" height="${h}" rx="3"/></svg>
<svg class="go" viewBox="0 0 1920 1080"><path pathLength="100" id="s01-go" d="M904 546H956M942 532L956 546L942 560"/></svg>
${page("s01", { x: G.x, y: G.y, w: G.w, leg: 84, ink: ["made"] })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise([$("#s01-you"), $("#s01-cmd")], S + 0.02, { y: 18, dur: 0.5, stagger: 0.06 });
    k.rise($("#s01-them"), S + 0.14, { y: 18, dur: 0.5 });
    tl.fromTo($("#s01-slot"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.25);
    k.typeOn($("#s01-c"), w("gh") - 0.05, 1.75);
    tl.fromTo($("#s01-o1"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("and"));
    k.draw([$("#s01-go")], w("later") - 0.1, 0.5, 0);
    // the page lands in its place
    const p = $("#s01-page"), at = w("pull") - 0.25;
    tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
    tl.fromTo(p, { y: -46, rotation: -1.6, transformOrigin: "50% 0%" }, { y: 0, rotation: 0, duration: 0.65, ease: "back.out(1.5)" }, at);
    tl.fromTo($("#s01-slot"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at + 0.15);
    tl.fromTo($("#s01-o2"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("request"));
    // who made it?
    k.draw([$("#s01-u-made")], w("Who") + 0.1, 0.7, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("gh"), vol: 0.24 },
      { name: "seal", at: ctx.word("pull") + 0.1, vol: 0.26 },
      { name: "pencil", at: ctx.word("Who") + 0.1, vol: 0.16 },
    ];
  },
};
