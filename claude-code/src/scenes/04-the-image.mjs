// 04 · The image. The Dockerfile as a code card, its own text character for character with
// its line numbers (Dockerfile:5-28; "…" marks lines left out: 11-12, 14-18 and 27; blank
// lines are not shown). Beside it the count, 28 LINES (wc -l). The pinned version is
// underlined on "pinned", USER node on "ordinary", the volume on "volume", and the comment that
// says what lives there on "sign-in".

const ROWS = [
  [5, "FROM node:22-bookworm-slim"],
  [7, "# Pinned so a rebuild never changes behaviour silently; bump deliberately."],
  [8, "ARG CLAUDE_CODE_VERSION=2.1.314", "2.1.314"],
  [10, "RUN apt-get update \\"],
  [null, "…"],
  [13, " && npm install -g @anthropic-ai/claude-code@${CLAUDE_CODE_VERSION} \\", "@anthropic-ai/claude-code@${CLAUDE_CODE_VERSION}"],
  [null, "…"],
  [19, "COPY server.mjs ./"],
  [21, "# Everything that must survive a restart (the Claude sign-in, the work) is under /data.", "the Claude sign-in, the work"],
  [22, "# No secrets in the image or its env: you sign in with your own Claude subscription at runtime."],
  [23, "USER node", "USER node"],
  [24, "ENV HOME=/data/home WORKDIR=/data/work PORT=8080 NODE_ENV=production"],
  [25, 'VOLUME ["/data"]', 'VOLUME ["/data"]'],
  [26, "EXPOSE 8080"],
  [null, "…"],
  [28, 'CMD ["node", "/app/server.mjs"]'],
];
const FONT = 19, LH = 31, CW = FONT * 0.6, GUT = 4;
const CARD = { x: 130, y: 222, w: 1200 };
const top = (i) => CARD.y + 2 + 57.5 + 22 + i * LH;
const textX = CARD.x + 2 + 26;
const endX = (i) => textX + (GUT + ROWS[i][1].length) * CW;
const LABELS = [
  { row: 2, text: "one version", id: "v" },
  { row: 10, text: "an ordinary user", id: "u" },
  { row: 12, text: "one volume", id: "o" },
];

export default {
  id: "04",
  css: `
#s04 .term { position: absolute; left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s04 .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s04 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
#s04 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s04 .body { padding: 22px 26px; font: 400 ${FONT}px/${LH}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
#s04 .ln { height: ${LH}px; white-space: pre; }
#s04 .no { display: inline-block; width: ${GUT}ch; color: var(--muted); }
#s04 .m { color: var(--muted); }
#s04 .cm { color: var(--ink2); }
#s04 .hl { position: relative; }
#s04 .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s04 .cap { left: 1390px; top: 300px; bottom: auto; width: 400px; }
#s04 .cap-line { max-width: 400px; }
#s04 .callout-label { font-size: 27px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const rows = ROWS.map(([n, s, u], i) => {
      if (n == null) return `<div class="ln m" id="s04-r${i}"><span class="no"></span>${e(s)}</div>`;
      let body = e(s);
      if (u) {
        const at = s.indexOf(u);
        body = `${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="s04-u${i}"></u></span>${e(s.slice(at + u.length))}`;
      }
      const cls = s.startsWith("#") ? " cm" : "";
      return `<div class="ln${cls}" id="s04-r${i}"><span class="no">${n}</span>${body}</div>`;
    }).join("");
    const lines = LABELS.map((l, j) => {
      const y = Math.round(top(l.row) + LH / 2);
      const x0 = Math.round(endX(l.row) + 14), x1 = x0 + 46;
      return `<path pathLength="100" id="s04-k${j}" d="M${x0} ${y}H${x1}"/>`;
    }).join("");
    const labels = LABELS.map((l, j) => `<div class="callout-label" id="s04-l${j}" style="left:${Math.round(endX(l.row) + 74)}px;top:${Math.round(top(l.row) + LH / 2 - 17)}px">${e(l.text)}</div>`).join("");
    return `${ctx.fig(1, "THE DOCKERFILE")}
<div class="term" id="s04-card"><div class="bar"><i></i><i></i><i></i><span>Dockerfile · quirq-ai/claude-code</span></div><div class="body">${rows}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${lines}</svg>
${labels}
${ctx.cap("s04c", { big: "28", unit: "LINES", title: "The image", line: "and one script in it" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s04-card"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.05);
    const doc = k.word(seg, "Dockerfile");
    const rows = $$("#s04-card .ln");
    tl.fromTo(rows, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: (doc + 0.5 - (S + 0.25)) / rows.length }, S + 0.25);
    k.capBlock("s04c", S + 0.4);
    const say = (w, u, j, d = -0.1) => {
      const t = k.word(seg, w) + d;
      k.strike(u.map((x) => $("#s04-u" + x)).filter(Boolean), t, 0.45, 0.15);
      if (j != null) {
        k.draw([$("#s04-k" + j)], t + 0.3, 0.35, 0, "power2.out");
        k.rise($("#s04-l" + j), t + 0.45, { y: 8, dur: 0.5 });
      }
    };
    say("pinned", [2, 5], 0);
    say("ordinary", [10], 1);
    say("volume", [12], 2);
    say("sign-in", [8], null);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.3, vol: 0.2 }, { name: "tick", at: ctx.word("pinned"), vol: 0.14 }];
  },
};
