// 11 · The script (night). The entry script as a code card, its own lines with their numbers
// (server.mjs:24, 38, 111-113, 189; "…" marks lines left out), and under it the LOCAL
// RUN's logs (FACTS.md, runs A and B, verbatim; the scratch path shortened to …/work, the token
// cut, and "shutting down" between the runs left out as "…"). On "restarting" the backoff
// lines are underlined (3 s, then 6, 12, 24, 48: server.mjs:111) and the logs show
// remote-control exiting and starting again 3 s later; on "volume" the credentials file under
// HOME (HOME is /data/home, Dockerfile:24); on "skips" the start-up test (server.mjs:189) and the
// second run, which goes straight to Remote Control. SIGN-INS stays at 1.

const FONT = 18, LH = 29, CW = FONT * 0.6, GUT = 5;
const CODE = [
  [24, 'const CREDENTIALS = join(HOME, ".claude", ".credentials.json");', 'join(HOME, ".claude", ".credentials.json")'],
  [null, "…"],
  [38, "const signedIn = () => existsSync(CREDENTIALS);"],
  [null, "…"],
  [111, "    const delay = Math.min(60000, 3000 * 2 ** Math.min(restarts, 4));", "Math.min(60000, 3000 * 2 ** Math.min(restarts, 4))"],
  [112, "    restarts += 1;"],
  [113, "    setTimeout(() => { if (!shuttingDown) startRemoteControl(); }, delay);", "startRemoteControl()"],
  [null, "…"],
  [189, "  if (signedIn()) startRemoteControl(); else startLogin();", "if (signedIn()) startRemoteControl();"],
];
const LOGS = [
  ["o2", "22:54:20 remote-control exited (SIGTERM)"],
  ["o", "22:54:23 Starting `claude remote-control --name film-demo` in …/work"],
  ["m", "…"],
  ["o2", "22:54:25 claude-code container on :8080"],
  ["o", "22:54:25 Starting `claude remote-control --name film-demo` in …/work"],
];
const A = { x: 120, y: 212, w: 980 };
const B = { x: 700, y: 610, w: 830 };
const rowTop = (card, i) => card.y + 2 + 57.5 + 18 + i * LH;
const codeEnd = (i) => A.x + 2 + 26 + (GUT + CODE[i][1].length) * CW;
const CX = A.x + A.w + 50, LX = B.x + B.w + 24;
const LABELS = [
  { x: CX, y: rowTop(A, 4), text: "waits 3 s, then 6, 12, 24, 48", lead: [codeEnd(4) + 10, CX - 12] },
  { x: CX, y: rowTop(A, 0), text: "kept on the volume", lead: [codeEnd(0) + 10, CX - 12] },
  { x: LX, y: rowTop(B, 1), text: "3 s later" },
  { x: LX, y: rowTop(B, 4), text: "no sign-in" },
];

export default {
  id: "11",
  css: `
#s11 .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s11 .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s11 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
#s11 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s11 .body { padding: 18px 26px; font: 400 ${FONT}px/${LH}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
#s11 .ln { height: ${LH}px; white-space: pre; }
#s11 .no { display: inline-block; width: ${GUT}ch; color: var(--muted); }
#s11 .m { color: var(--muted); }
#s11 .o2 { color: var(--ink2); }
#s11 .hl { position: relative; }
#s11 .hl u { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s11 .a-term { left: ${A.x}px; top: ${A.y}px; width: ${A.w}px; }
#s11 .b-term { left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; }
#s11 .callout-label { font-size: 26px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const under = (s, u, id) => {
      const at = s.indexOf(u);
      return `${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${id}"></u></span>${e(s.slice(at + u.length))}`;
    };
    const code = CODE.map(([n, s, u], i) =>
      n == null ? `<div class="ln m" id="s11-r${i}"><span class="no"></span>${e(s)}</div>` : `<div class="ln" id="s11-r${i}"><span class="no">${n}</span>${u ? under(s, u, "s11-u" + i) : e(s)}</div>`,
    ).join("");
    const logs = LOGS.map(([c, s], i) => `<div class="ln${c === "m" ? " m" : c === "o2" ? " o2" : ""}" id="s11-g${i}">${e(s)}</div>`).join("");
    const labels = LABELS.map((l, j) => `<div class="callout-label" id="s11-l${j}" style="left:${Math.round(l.x)}px;top:${Math.round(l.y + LH / 2 - 16)}px">${e(l.text)}</div>`).join("");
    const leads = LABELS.filter((l) => l.lead).map((l, j) => `<path pathLength="100" id="s11-k${j}" d="M${Math.round(l.lead[0])} ${Math.round(l.y + LH / 2)}H${Math.round(l.lead[1])}"/>`).join("");
    return `${ctx.fig(7, "THE ENTRY SCRIPT · server.mjs, 200 LINES")}
<div class="term a-term" id="s11-a"><div class="bar"><i></i><i></i><i></i><span>server.mjs · quirq-ai/claude-code</span></div><div class="body">${code}</div></div>
<div class="term b-term" id="s11-b"><div class="bar"><i></i><i></i><i></i><span>LOCAL RUN · STOPPED, THEN STARTED AGAIN</span></div><div class="body">${logs}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${leads}</svg>
${labels}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s11-a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.05);
    const all = k.word(seg, "all");
    const rows = $$("#s11-a .ln");
    tl.fromTo(rows, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: (all - (S + 0.25)) / rows.length }, S + 0.25);
    // restarting: the backoff, and the logs of one restart
    const rs = k.word(seg, "restarting") - 0.1;
    k.strike([$("#s11-u4"), $("#s11-u6")], rs, 0.45, 0.2);
    k.draw([$("#s11-k0")], rs + 0.5, 0.3, 0, "power2.out");
    k.rise($("#s11-l0"), rs + 0.6, { y: 8, dur: 0.5 });
    const stops = k.word(seg, "stops") - 0.3;
    tl.fromTo($("#s11-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, stops - 0.4);
    tl.fromTo([$("#s11-g0"), $("#s11-g1")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.35 }, stops - 0.1);
    k.rise($("#s11-l2"), stops + 0.4, { y: 8, dur: 0.5 });
    // the sign-in stays on the volume: the credentials file
    const vol = k.word(seg, "volume") - 0.15;
    k.strike($("#s11-u0"), vol, 0.45, 0);
    k.draw([$("#s11-k1")], vol + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s11-l1"), vol + 0.45, { y: 8, dur: 0.5 });
    // a restart skips it: the start-up test, and run B
    const rst = k.word(seg, "restart") - 0.15;
    k.strike($("#s11-u8"), rst, 0.45, 0);
    tl.fromTo([$("#s11-g2"), $("#s11-g3"), $("#s11-g4")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.2 }, rst + 0.1);
    k.rise($("#s11-l3"), k.word(seg, "skips") + 0.05, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.3, vol: 0.18 }, { name: "tick", at: ctx.word("stops"), vol: 0.14 }, { name: "tick", at: ctx.word("skips"), vol: 0.14 }];
  },
};
