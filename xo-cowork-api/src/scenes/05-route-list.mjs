// 05 · The route list. The docs page's own list of routes (a local run, 10 Dec 2026), in the
// order the code mounts its routers (routers/cowork_agent/__init__.py:50-75). As each router is
// named the list scrolls to it and a bracket at the mount's edge spans its rows, with the name
// and prefix beside it: sessions (sessions.py also owns /api/messages), chat, agents, then, past
// config, channels and the agent's remote control, files, memory, secrets and search.
// Row positions were measured on the capture: row i spans y 53 + 55i to 97 + 55i.

import { mount } from "./_cw.mjs";

const CROP = { x: 60, y: 0, w: 760, h: 582 };
const M = { x: 200, y: 226, w: 836 };
// [word, name, prefix, first row, last row]
const GROUPS = [
  ["Sessions", "sessions", "/api/sessions, /api/messages", 0, 8],
  ["chat", "chat", "/api/chat", 9, 12],
  ["agents", "agents", "/api/agents", 13, 17],
  ["files", "files", "/api/files", 33, 38],
  ["memory", "memory", "/api/workspace-memory", 39, 44],
  ["secrets", "secrets", "/api/secrets", 45, 47],
  ["search", "search", "/api/fts", 48, 49],
];

export default {
  id: "05",
  css: `
#s05 .scam { will-change: transform; }
#s05 .trk { position: absolute; left: 1066px; top: 0; width: 760px; height: 0; }
#s05 .brk { position: absolute; left: 0; top: 0; width: 16px; border: 2.4px solid var(--link); border-left: 0; border-radius: 0 6px 6px 0; }
#s05 .lb { position: absolute; left: 52px; top: 0; white-space: nowrap; }
#s05 .lb .n { font: var(--display-w) 76px/1 var(--display); color: var(--ink); }
#s05 .lb .p { margin-top: 10px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--link); }
#s05 .stub { position: absolute; left: 16px; top: -1.2px; width: 26px; height: 2.4px; background: var(--link); transform-origin: 0 50%; }
#s05 .kick { position: absolute; left: 1118px; top: 232px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
`,
  html(ctx) {
    const e = ctx.esc;
    const m = mount(ctx, "docs-routes@2x.png", CROP, M, { id: "s05m", srcW: 1600, srcH: 2900 });
    return `${ctx.fig(2, "THE ROUTE LIST · LOCAL RUN, 10 DEC 2026")}
${m.html}
<div class="kick" id="s05-kick">ITS /API ROUTES, TOP TO BOTTOM</div>
<div class="trk" id="s05-trk"><div class="brk" id="s05-brk"></div><div class="stub" id="s05-stub"></div>${GROUPS.map(([, n, p], i) => `<div class="lb" id="s05-l${i}"><div class="n">${e(n)}</div><div class="p">${e(p)}</div></div>`).join("")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    // the same table as above (motion is serialised on its own)
    const G = [["Sessions", 0, 8], ["chat", 9, 12], ["agents", 13, 17], ["files", 33, 38], ["memory", 39, 44], ["secrets", 45, 47], ["search", 48, 49]];
    const s = 836 / 760, MY = 226, VIEW = 582, CMAX = 2900 - VIEW, R = 120;
    const top = (i) => 53 + 55 * i - 6, bot = (i) => 97 + 55 * i + 6;
    const P = G.map(([w, a, b]) => {
      const c = Math.max(0, Math.min(CMAX, top(a) + 6 - R));
      const y0 = MY + (top(a) - c) * s, y1 = MY + (bot(b) - c) * s;
      return { w, cam: -c * s, y0, h: y1 - y0, mid: (y0 + y1) / 2 };
    });

    tl.fromTo($("#s05m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("#s05-kick"), S + 0.25, { y: 8, dur: 0.5 });
    const cam = $("#s05m-cam"), trk = $("#s05-trk"), brk = $("#s05-brk");

    // the first router: the bracket draws, its name comes up
    const t0 = W(P[0].w);
    tl.fromTo(trk, { y: P[0].mid }, { y: P[0].mid, duration: 0.01 }, S);
    tl.fromTo(brk, { y: -P[0].h / 2, height: P[0].h, opacity: 0, scaleY: 0.2, transformOrigin: "0% 50%" }, { opacity: 1, scaleY: 1, duration: 0.45, ease: "power3.out" }, t0 - 0.2);
    tl.fromTo($("#s05-stub"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, t0 + 0.05);
    tl.fromTo($("#s05-l0"), { opacity: 0, x: -10, yPercent: -50 }, { opacity: 1, x: 0, yPercent: -50, duration: 0.4, ease: "power3.out" }, t0);

    // each next one: the list scrolls, the bracket and the label follow
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i];
      const t = W(b.w) - 0.42;
      const d = 0.42;
      if (a.cam !== b.cam) tl.fromTo(cam, { y: a.cam }, { y: b.cam, duration: d, ease: "power3.inOut", immediateRender: false }, t);
      tl.fromTo(trk, { y: a.mid }, { y: b.mid, duration: d, ease: "power3.inOut", immediateRender: false }, t);
      tl.fromTo(brk, { y: -a.h / 2, height: a.h }, { y: -b.h / 2, height: b.h, duration: d, ease: "power3.inOut", immediateRender: false }, t);
      tl.fromTo($("#s05-l" + (i - 1)), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
      tl.fromTo($("#s05-l" + i), { opacity: 0, x: -10, yPercent: -50 }, { opacity: 1, x: 0, yPercent: -50, duration: 0.3, ease: "power3.out" }, t + d - 0.08);
    }
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("files") - 0.45, vol: 0.1 }];
  },
};
