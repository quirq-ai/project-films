// 04 · The directory. The live /repositories/ page (10 Dec 2026): its intro ("57 public
// repositories"), its stats bar and the head of the directory table. Beside it, the 57 names
// as the directory lists them, A to Z, ticking on at "all fifty-seven". The columns light up
// on their words: language, articles, files, and the source link. At the end galileo, the
// next frame's repository, is picked out in the list.

import { mount } from "./_mount.mjs";

const CROP = { x: 280, y: 112, w: 1036, h: 538 };
const M = { x: 110, y: 214, w: 1180 };
// the 57, in the directory's own order (live /repositories/, 10 Dec 2026)
const NAMES = [".github", "agent-skills", "argus-code", "book", "claude-code", "cli-console", "control", "docs", "environment", "euler", "executor", "experiments", "fabric-chat", "fabric-chat-node", "galileo", "gardener", "gate", "github-activity", "heartwood", "hub", "infra-config", "innernet", "installer", "instants", "lan", "launchpad", "library", "liftoff", "llm-benchmark-dashboard", "marketing", "monitoring", "perf", "qq", "quirq", "quirq-orbit", "quirq_ai", "quirqy", "quitter", "recipes", "release", "remote-build", "research", "rollers", "setup", "space-hub", "sync", "test-pipelines", "toolchains", "ui", "vangogh", "vercel-activity", "website", "xo", "xo-claude-plugin", "xo-cowork-api", "xo-plugins", "xo-space"];
if (NAMES.length !== 57) throw new Error(`04: ${NAMES.length} names`);

export default {
  id: "04",
  css: `
#s04 .ledger { position: absolute; left: 1352px; top: 206px; width: 460px; }
#s04 .ledger .hd { font: 600 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); margin-bottom: 18px; }
#s04 .ledger .cols { display: grid; grid-template-columns: 228px 228px; grid-auto-flow: column; grid-template-rows: repeat(29, 21px); }
#s04 .ledger .nm { font: 400 14px/21px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s04 .ledger .gl { position: relative; }
#s04 .ledger .gl .b { position: absolute; left: 0; top: 0; color: var(--link); font-weight: 600; }
#s04 .ledger .gl i { position: absolute; left: -20px; top: 10px; width: 13px; height: 2px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "repos-tall@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y, s } = m;
    const col = (x0, x1, i) => `<rect pathLength="100" id="s04-c${i}" x="${X(x0)}" y="${Y(539)}" width="${X(x1) - X(x0)}" height="${Y(641) - Y(539)}" rx="8"/>`;
    const e = { cx: X(491), cy: Y(270), rx: Math.round(92 * s), ry: Math.round(19 * s) };
    const names = NAMES.map((n) => (n === "galileo" ? `<div class="nm gl"><i></i><span class="a">${n}</span><span class="b">${n}</span></div>` : `<div class="nm">${ctx.esc(n)}</div>`)).join("");
    return `${ctx.fig(1, "THE DIRECTORY · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s04-e" cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}"/>
  ${col(874, 1014, 1)}${col(1022, 1121, 2)}${col(1129, 1203, 3)}${col(1211, 1303, 4)}
</svg>
</div>
<div class="ledger" id="s04-ledger"><div class="hd">ALL 57, A TO Z</div><div class="cols">${names}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "40% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    // the 57 names tick on, A to Z
    const all = w("all") - 0.05;
    tl.fromTo($("#s04-ledger .hd"), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, S + 0.3);
    tl.fromTo(el.querySelectorAll("#s04-ledger .nm"), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.25, ease: "power1.out", stagger: 0.024 }, all);
    k.draw([$("#s04-e")], w("fifty-seven") - 0.05, 0.6, 0, "power2.inOut");
    // the columns on their words
    [["language", 1], ["articles", 2], ["files", 3], ["link", 4]].forEach(([x, i]) => k.draw([$(`#s04-c${i}`)], w(x) - 0.12, 0.55, 0, "power2.inOut"));
    // galileo, the next frame's repository
    const at = w("source") + 0.15;
    tl.fromTo($("#s04-ledger .gl .a"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at);
    tl.fromTo($("#s04-ledger .gl .b"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at);
    k.strike([$("#s04-ledger .gl i")], at, 0.35, 0);
  },
  sfx(ctx) {
    const t = ctx.word("all");
    return [
      { name: "tick", at: t + 0.1, vol: 0.12 },
      { name: "tick", at: t + 0.5, vol: 0.12 },
      { name: "tick", at: t + 0.9, vol: 0.12 },
      { name: "tick", at: t + 1.3, vol: 0.14 },
    ];
  },
};
