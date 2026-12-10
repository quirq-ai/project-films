// 09 · The first list (night). Two code cards from the clone at 89336e0. Left, the real
// workspace.json: seven GitHub repos, bracketed on "GitHub repos". Right, the lines of
// src/lib/activity.ts that use it: the set (69), the check (134-138) and where the check
// runs, before any deploy is asked for (226). "type !== github" is underlined on "linked",
// the set lookup on "one of them". A LOCAL RUN note: the stand-in was asked for the deploys
// of the three listed projects only (FACTS.md, stand-in log).

const FILE = [
  ["1", "{"],
  ["2", '  "$comment": "GitHub repos deployed from this …",'],
  ["3", '  "repos": ['],
  ["4", '    "quirq-ai/quirqy",'],
  ["5", '    "quirq-ai/xo",'],
  ["6", '    "quirq-ai/space-hub",'],
  ["7", '    "quirq-ai/qq",'],
  ["8", '    "sharmasuraj0123/xo-coworker",'],
  ["9", '    "quirq-ai/vercel-activity",'],
  ["10", '    "quirq-ai/github-activity"'],
  ["11", "  ]"],
  ["12", "}"],
];
const CODE = [
  ["69", "const WORKSPACE_REPOS = new Set(workspace.repos.map((r) => r.toLowerCase()));"],
  ["", "…"],
  ["134", "// Only projects linked to a repo listed in workspace.json are ever shown."],
  ["135", "function inWorkspace(p: RawProject): boolean {"],
  ["136", '  if (§p.link?.type !== "github"§ || !p.link.org || !p.link.repo) return false;'],
  ["137", "  return §WORKSPACE_REPOS.has(`${p.link.org}/${p.link.repo}`.toLowerCase())§;"],
  ["138", "}"],
  ["", "…"],
  ["226", "    rawProjects = (await allProjects()).filter(inWorkspace);"],
];
const A = { x: 120, y: 250, w: 670 };
const B = { x: 826, y: 250, w: 980 };
const LH = 29;

export default {
  id: "09",
  css: `
#s09 .card { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(0,0,0,.45); overflow: hidden; }
#s09 .bar { height: 50px; display: flex; align-items: center; gap: 14px; padding: 0 22px; border-bottom: 1.5px solid var(--line); font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s09 .bar b { font-weight: 500; letter-spacing: 1px; color: var(--ink); }
#s09 .body { padding: 18px 0; font: 400 18px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
#s09 .ln { display: flex; height: ${LH}px; white-space: pre; }
#s09 .ln i { flex: none; width: 62px; padding-right: 16px; text-align: right; font-style: normal; color: var(--muted); }
#s09 .ln.cm { color: var(--muted); }
#s09 .ln.gap { color: var(--muted); }
#s09 .ln.repo { color: var(--ink); }
#s09 .hl { position: relative; color: var(--ink); }
#s09 .hl u { position: absolute; left: 0; right: 0; bottom: 0; height: 2.5px; background: var(--link); transform-origin: 0 50%; }
#s09 .br { position: absolute; overflow: visible; }
#s09 .br path { fill: none; stroke: var(--link); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s09 .n7 { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); white-space: nowrap; }
#s09 .note { position: absolute; left: ${B.x}px; top: 660px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s09 .note b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const e = ctx.esc;
    const file = FILE.map(([n, t]) => `<div class="ln${+n >= 4 && +n <= 10 ? " repo" : ""}"><i>${n}</i>${e(t)}</div>`).join("");
    const code = CODE.map(([n, t], i) => {
      const cls = t.trim().startsWith("//") ? " cm" : t === "…" ? " gap" : "";
      const parts = t.split("§");
      const body = parts.length === 3 ? `${e(parts[0])}<span class="hl" id="s09-h${i}">${e(parts[1])}<u></u></span>${e(parts[2])}` : e(t);
      return `<div class="ln${cls}"><i>${n}</i>${body}</div>`;
    }).join("");
    // a bracket beside the seven repo lines (4 to 10)
    const y4 = A.y + 50 + 18 + 3 * LH, y10 = A.y + 50 + 18 + 10 * LH;
    const bx = A.x + 470;
    return `${ctx.fig(5, "THE FIRST LIST · workspace.json")}
<div class="card" id="s09-a" style="left:${A.x}px;top:${A.y}px;width:${A.w}px"><div class="bar"><b>workspace.json</b> · THE REAL FILE, AT 89336e0</div><div class="body">${file}</div></div>
<div class="card" id="s09-b" style="left:${B.x}px;top:${B.y}px;width:${B.w}px"><div class="bar"><b>src/lib/activity.ts</b> · 69, 134 TO 138, 226</div><div class="body">${code}</div></div>
<svg class="br" id="s09-br" viewBox="0 0 1920 1080" width="1920" height="1080" style="left:0;top:0"><path pathLength="100" d="M${bx - 10} ${y4 + 4}L${bx} ${y4 + 4}L${bx} ${y10 - 4}L${bx - 10} ${y10 - 4}M${bx} ${Math.round((y4 + y10) / 2)}L${bx + 12} ${Math.round((y4 + y10) / 2)}"/></svg>
<div class="n7" id="s09-n7" style="left:${bx + 24}px;top:${Math.round((y4 + y10) / 2) - 9}px">7 REPOS</div>
<div class="note" id="s09-note"><b>LOCAL RUN</b> · the stand-in was asked for the deploys of 3 project IDs, not 5</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s09-b"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, k.word(seg, "Vercel") - 0.6);
    const g = k.word(seg, "GitHub") - 0.1;
    k.draw(Array.from($("#s09-br").querySelectorAll("path")), g, 0.7, 0, "power2.inOut");
    k.rise($("#s09-n7"), g + 0.4, { y: 6, dur: 0.45 });
    k.strike($("#s09-h4 u"), k.word(seg, "linked") - 0.1, 0.5, 0);
    k.strike($("#s09-h5 u"), k.word(seg, "one") - 0.1, 0.6, 0);
    k.rise($("#s09-note"), k.word(seg, "appears") - 0.1, { y: 8, dur: 0.5 });
  },
};
