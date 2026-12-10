// 10 · Eight fields (night). The second list is a type: PublicDeployment, lines 10 to 19 of
// src/lib/activity.ts at 89336e0. Its eight fields are numbered on "eight fields" and the HUD
// turns to "FIELDS PER DEPLOY 8". Beside it, the README's "Never shown" list (README.md:34-35,
// in its own order); each item the narrator names is struck on its word, the three left
// unnamed (env vars, creator usernames, private repo names) strike together after "logs".

const CODE = [
  ["10", "export type PublicDeployment = {"],
  ["11", "  project: string;"],
  ["12", "  state: DeployState;"],
  ["13", "  production: boolean;"],
  ["14", "  createdAt: number;"],
  ["15", "  durationMs: number | null;"],
  ["16", "  branch: string | null;"],
  ["17", "  sha: string | null;"],
  ["18", "  message: string | null;"],
  ["19", "};"],
];
// [text, word it strikes on, nth]; null strikes after "logs"
const NEVER = [
  ["ENV VARS", null],
  ["PREVIEW AND *.VERCEL.APP URLS", "preview"],
  ["INSPECTOR LINKS", "links"],
  ["TEAM OR USER IDS", "IDs"],
  ["CREATOR USERNAMES", null],
  ["COMMIT AUTHORS AND EMAILS", "authors"],
  ["PRIVATE REPO NAMES", null],
  ["LOGS", "logs"],
];
const A = { x: 120, y: 250, w: 760 };
const LH = 40;
const R = { x: 1000, y: 260 };

export default {
  id: "10",
  css: `
#s10 .card { position: absolute; left: ${A.x}px; top: ${A.y}px; width: ${A.w}px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(0,0,0,.45); overflow: hidden; }
#s10 .bar { height: 50px; display: flex; align-items: center; gap: 14px; padding: 0 22px; border-bottom: 1.5px solid var(--line); font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s10 .bar b { font-weight: 500; letter-spacing: 1px; color: var(--ink); }
#s10 .body { padding: 18px 0; font: 400 22px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s10 .ln { position: relative; display: flex; height: ${LH}px; white-space: pre; }
#s10 .ln i { flex: none; width: 70px; padding-right: 18px; text-align: right; font-style: normal; color: var(--muted); }
#s10 .ln.edge { color: var(--ink2); }
#s10 .nb { position: absolute; right: 26px; top: 6px; width: 28px; height: 28px; border: 1.8px solid var(--link); border-radius: 50%; font: 500 14px/25px "JetBrains Mono", monospace; text-align: center; color: var(--link); }
#s10 .ref { position: absolute; left: ${A.x + 6}px; top: ${A.y + 50 + 36 + CODE.length * LH + 30}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s10 .hd { position: absolute; left: ${R.x}px; top: ${R.y}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s10 .hd b { font-weight: 500; color: var(--ink); }
#s10 .rule { position: absolute; left: ${R.x}px; top: ${R.y + 32}px; width: 780px; height: 1.5px; background: var(--line); transform-origin: 0 50%; }
#s10 .nv { position: absolute; left: ${R.x}px; font: 400 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s10 .nv span { position: relative; }
#s10 .nv b { position: absolute; left: -6px; right: -6px; top: 10px; height: 2.4px; background: var(--link); transform-origin: 0 50%; }
#s10 .nv em { margin-left: 16px; font: italic var(--serif-w) 20px/1 var(--serif); letter-spacing: 0; color: var(--muted); }
`,
  html(ctx) {
    const e = ctx.esc;
    const code = CODE.map(([n, t], i) => {
      const nb = i >= 1 && i <= 8 ? `<span class="nb" id="s10-n${i}">${i}</span>` : "";
      return `<div class="ln${i === 0 || i === 9 ? " edge" : ""}"><i>${n}</i>${e(t)}${nb}</div>`;
    }).join("");
    const never = NEVER.map(([t, w], i) => `<div class="nv" id="s10-v${i}" data-w="${w ?? ""}" style="top:${R.y + 66 + i * 56}px"><span>${e(t)}<b></b></span></div>`).join("");
    return `${ctx.fig(6, "THE SECOND LIST · src/lib/activity.ts")}
<div class="card" id="s10-a"><div class="bar"><b>src/lib/activity.ts</b> · 10 TO 19 · WHAT A PAGE GETS PER DEPLOY</div><div class="body">${code}</div></div>
<div class="ref" id="s10-ref">toPublic() fills each row from these eight · activity.ts:250-265</div>
<div class="hd" id="s10-hd"><b>NEVER SHOWN</b> · README.md:34-35</div>
<div class="rule" id="s10-rule"></div>
${never}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    const eight = k.word(seg, "eight") - 0.1;
    k.pop([1, 2, 3, 4, 5, 6, 7, 8].map((i) => $("#s10-n" + i)), eight, { stagger: 0.07, dur: 0.4 });
    k.rise($("#s10-ref"), eight + 0.8, { y: 6, dur: 0.5 });
    k.counter(eight + 0.05, "FIELDS PER DEPLOY", 8, 0.6);
    const d = k.word(seg, "deploy") + 0.1;
    k.rise($("#s10-hd"), d, { y: 8, dur: 0.5 });
    k.strike($("#s10-rule"), d + 0.1, 0.7, 0);
    k.rise(Array.from(el.querySelectorAll(".nv")), d + 0.2, { y: 8, dur: 0.45, stagger: 0.05 });
    const rest = [];
    Array.from(el.querySelectorAll(".nv")).forEach((nv) => {
      const b = nv.querySelector("b");
      const w = nv.dataset.w;
      if (w) k.strike(b, k.word(seg, w) - 0.08, 0.4, 0);
      else rest.push(b);
    });
    k.strike(rest, k.word(seg, "logs") + 0.45, 0.4, 0.1);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("eight") - 0.05, vol: 0.2 }];
  },
};
