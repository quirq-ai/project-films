// 12 · Pull requests (night). What the repository shows about who wrote it. The app's header
// (live, 10 Dec 2026) is mounted and its claim boxed on "credits"; below it, an engraved
// terminal with the real listing of every merged pull request (gh, 10 Dec 2026; the output
// lines are the real ones, two spaces between the columns). The branch prefixes light up on
// "Codex" (six codex/ branches) and "Cursor" (one cursor/ branch), the quirq-dev author on
// "quirqy" (four). The note says what the repo cannot show: three commits went straight to
// main without a pull request. FACTS.md, "Who wrote it".

import { mount } from "./_mount.mjs";

const CROP = { x: 600, y: 48, w: 320, h: 44 };
const M = { x: 120, y: 236, w: 1000 };
const CMD1 = "$ gh pr list -R sharmasuraj0123/space-drift -s merged \\";
const CMD2 = "    --json headRefName,author -q '.[]|.headRefName+\"  \"+.author.login'";
const OUT = [
  ["fix/issue-40", "quirq-dev"],
  ["codex/file-preview-renderers", "sharmasuraj0123"],
  ["codex/sample-folder-tutorial", "sharmasuraj0123"],
  ["codex/fix-vercel-assets", "sharmasuraj0123"],
  ["codex/asset-refresh", "sharmasuraj0123"],
  ["codex/quirq-attribution", "sharmasuraj0123"],
  ["cursor/quirq-logo-swap-6073", "sharmasuraj0123"],
  ["codex/spacetime-two-layer", "sharmasuraj0123"],
  ["fix/issue-24", "quirq-dev"],
  ["fix/issue-3", "quirq-dev"],
  ["fix/issue-1", "quirq-dev"],
];

export default {
  id: "12",
  css: `
#s12 .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s12 .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s12 .term { position: absolute; left: 120px; top: 432px; width: 1000px; height: 442px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s12 .bar { height: 44px; display: flex; align-items: center; gap: 11px; padding: 0 20px; border-bottom: 1.5px solid var(--line); }
#s12 .bar i { width: 12px; height: 12px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s12 .bar span { margin-left: 16px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s12 .body { padding: 16px 28px; font: 400 19px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s12 .ln { height: 27px; line-height: 27px; white-space: pre; }
#s12 .ln.cmd { color: var(--ink); }
#s12 .gap { height: 8px; }
#s12 .pf, #s12 .au { position: relative; }
#s12 .pf u, #s12 .au u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s12 .tal { position: absolute; left: 1180px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; }
#s12 .tal b { font: var(--display-w) 76px/1 var(--display); color: var(--link); font-weight: var(--display-w); width: 44px; text-align: right; }
#s12 .tal span { font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink); }
#s12 .tal em { font: 400 17px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 2px; color: var(--muted); }
#s12 .note { position: absolute; left: 1182px; top: 792px; width: 600px; font: italic var(--serif-w) 27px/1.3 var(--serif); color: var(--ink2); }
#s12 .callout-label { color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    const m = mount(ctx, "welcome@2x.png", CROP, M, { id: "s12-m" });
    const { X, Y } = m;
    const hc = { x: X(636) - 8, y: Y(62) - 10, w: X(886) - X(636) + 16, h: Y(78) - Y(62) + 20 };
    const hy = Math.round(hc.y + hc.h / 2);
    const R = M.x + M.w;
    const kind = (b) => (b.startsWith("codex/") ? "codex" : b.startsWith("cursor/") ? "cursor" : "fix");
    const out = OUT.map(([b, a], i) => {
      const k = kind(b);
      const slash = b.indexOf("/") + 1;
      const pf = k === "fix" ? e(b) : `<span class="pf pf-${k}">${e(b.slice(0, slash))}<u></u></span>${e(b.slice(slash))}`;
      const au = a === "quirq-dev" ? `<span class="au au-q">${e(a)}<u></u></span>` : e(a);
      return `<div class="ln" id="s12-o${i}">${pf}  ${au}</div>`;
    }).join("");
    return `${ctx.fig(8, "WHO WROTE IT · LIVE AND GH, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s12-c1" x="${hc.x}" y="${hc.y}" width="${hc.w}" height="${hc.h}" rx="10"/>
  <path pathLength="100" class="cl" id="s12-l1a" d="M${hc.x + hc.w + 4} ${hy}H${R}"/>
  <path pathLength="100" class="cp" id="s12-l1b" d="M${R + 6} ${hy}H${R + 34}"/>
</svg>
<div class="callout-label" id="s12-t1" style="left:${R + 44}px;top:${hy - 20}px">the app's own header</div>
<div class="term" id="s12-term">
  <div class="bar"><i></i><i></i><i></i><span>EVERY MERGED PULL REQUEST</span></div>
  <div class="body"><div class="ln cmd" id="s12-c">${e(CMD1)}</div><div class="ln cmd">${e(CMD2)}</div><div class="gap"></div>${out}</div>
</div>
<div class="tal" id="s12-n1" style="top:480px"><b>6</b><span>from codex/ branches</span></div>
<div class="tal" id="s12-n2" style="top:576px"><b>1</b><span>from a cursor/ branch</span></div>
<div class="tal" id="s12-n3" style="top:672px"><b>4</b><span>by quirq-dev, “quirqy”</span></div>
<div class="note" id="s12-note">Three early commits went straight to main, with no pull request.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s12-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    // "credits": the header's claim
    const c = k.word(seg, "credits") - 0.15;
    k.draw([$("#s12-c1")], c, 0.5, 0, "power2.inOut");
    k.draw([$("#s12-l1a")], c + 0.3, 0.2, 0, "power2.out");
    k.draw([$("#s12-l1b")], c + 0.45, 0.15, 0, "power2.out");
    k.rise($("#s12-t1"), c + 0.5, { y: 10, dur: 0.5 });
    // the listing: the terminal rises with its command, the eleven lines print on "eleven"
    k.rise($("#s12-term"), k.word(seg, "and") - 0.2, { y: 20, dur: 0.7 });
    const ev = k.word(seg, "eleven") - 0.2;
    tl.fromTo($$("#s12-term .ln:not(.cmd)"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.07 }, ev);
    // the three sources, each on its word
    const hl = (sel, tally, t) => {
      k.strike($$(sel), t, 0.4, 0.06);
      k.rise($(tally), t + 0.1, { y: 14, dur: 0.55 });
    };
    hl("#s12-term .pf-codex u", "#s12-n1", k.word(seg, "Codex") - 0.15);
    hl("#s12-term .pf-cursor u", "#s12-n2", k.word(seg, "Cursor") - 0.15);
    hl("#s12-term .au-q u", "#s12-n3", k.word(seg, "quirqy") - 0.15);
    k.rise($("#s12-note"), k.word(seg, "quirqy") + 0.7, { y: 10, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("eleven") - 0.2, vol: 0.14 }];
  },
};
