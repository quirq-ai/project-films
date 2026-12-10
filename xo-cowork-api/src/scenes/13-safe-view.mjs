// 13 · The safe view. The docs page's own try-out of GET /xo-auth/state on the scratch run
// (10 Dec 2026, before any sign-in). On "memory" a note recalls where the token lives (the
// in-memory auth_state, routers/auth/auth.py:33-39); on "state" the route and its docstring's
// "(safe view)" are underlined (auth.py:288-290); on "whether" the page scrolls to the answer
// and the body is boxed: authenticated, user ID, expiry, session and token source (auth.py:
// 86-100); on "never" the last label says the token itself is never in it.

import { mount, CALLOUT_CSS } from "./_cw.mjs";

const CROP = { x: 92, y: 0, w: 1000, h: 560 };
const M = { x: 700, y: 226, w: 1100 };
const PAN = 380; // the scroll, in screenshot pixels

export default {
  id: "13",
  css: CALLOUT_CSS("#s13") + `
#s13 .callout-label.l { width: 500px; }
#s13 .callouts .ink { stroke: var(--link); }
#s13 .mem { position: absolute; left: 150px; top: 756px; width: 500px; text-align: right; }
#s13 .mem b { display: block; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .mem i { display: block; margin-top: 12px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); }
#s13 .mem code { font: 500 22px/1 "JetBrains Mono", monospace; color: var(--link); font-style: normal; }
`,
  html(ctx) {
    const inner = `<path pathLength="100" id="s13-u1" d="M186 31L322 31"/>
<path pathLength="100" id="s13-u2" d="M246 88L320 88"/>
<rect pathLength="100" id="s13-box" x="195" y="657" width="212" height="114" rx="7"/>`;
    const m = mount(ctx, "docs-state-a@2x.png", CROP, M, { id: "s13m", srcW: 1600, srcH: 1000, inner });
    const s = m.s;
    const yb = (y) => Math.round(M.y + (y - CROP.y) * s); // before the scroll
    const ya = (y) => Math.round(M.y + (y - PAN - CROP.y) * s); // after it
    const lead = (id, y) => `<path pathLength="100" id="${id}" d="M664 ${y}L692 ${y}"/>`;
    const lab = (id, y, text, small) => `<div class="callout-label l" id="${id}" style="left:150px;top:${y - 20}px">${text}<small>${small}</small></div>`;
    return `${ctx.fig(9, "GET /XO-AUTH/STATE · BEFORE ANY SIGN-IN, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${lead("s13-pa", yb(80))}
  ${lead("s13-pb", ya(690))}
  ${lead("s13-pc", ya(752) + 18)}
</svg>
${lab("s13-la", yb(80), "a safe view", "its docstring says so")}
${lab("s13-lb", ya(690), "whether it has one", "\"authenticated\": false")}
${lab("s13-lc", ya(752) + 18, "never the token", "no field carries it")}
<div class="mem" id="s13-mem"><b>THE TOKEN</b><i>kept in memory, in <code>auth_state</code></i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const s = 1100 / 1000, PAN = 380;
    tl.fromTo($("#s13m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);

    // that token stays in its memory
    k.rise($("#s13-mem"), W("memory") - 0.3, { y: 10, dur: 0.6 });

    // ask for its state: the route and its docstring
    const st = W("state");
    k.draw([$("#s13-u1")], W("Ask") + 0.1, 0.45, 0, "power2.out");
    k.draw([$("#s13-u2")], st - 0.05, 0.4, 0, "power2.out");
    k.draw([$("#s13-pa")], st + 0.15, 0.3, 0, "power2.out");
    k.rise($("#s13-la"), st + 0.2, { y: 8, dur: 0.45 });

    // and you learn whether it has one: down to the answer
    const wh = W("whether");
    const t0 = wh - 0.75;
    tl.fromTo([$("#s13-pa"), $("#s13-la")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t0 - 0.1);
    tl.fromTo($("#s13m-cam"), { y: 0 }, { y: -PAN * s, duration: 0.8, ease: "power3.inOut" }, t0);
    k.draw([$("#s13-box")], wh, 0.55, 0, "power2.inOut");
    k.draw([$("#s13-pb")], wh + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s13-lb"), wh + 0.35, { y: 8, dur: 0.45 });

    // never the token
    const nv = W("never");
    k.draw([$("#s13-pc")], nv - 0.05, 0.3, 0, "power2.out");
    k.rise($("#s13-lc"), nv, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("whether") - 0.75, vol: 0.1 },
      { name: "lock", at: ctx.word("never") - 0.05, vol: 0.12 },
    ];
  },
};
