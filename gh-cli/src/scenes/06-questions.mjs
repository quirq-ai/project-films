// 06 · Eleven questions for Git. Only your station is lit. Eleven empty slips wait from the first
// second: what gh doesn't know. The two that the voice asks are large and get their answers on
// their words; the other nine fill in, each with its number in the order gh really asked
// (lab/out.txt, part 4). The counter follows gh's five messages to GitHub in the same order.

import { worldCss, world, heronArt, wagon, small, EASEL } from "./_world.mjs";

const BIG = [
  { n: 4, x: 120, w: 770, q: "Which branch is this?", c: "git symbolic-ref --quiet HEAD", a: "refs/heads/heron" },
  { n: 1, x: 908, w: 892, q: "Where's the shared copy?", c: "git remote -v", a: "origin  https://github.com/heron-club/birds.git (fetch)" },
];
const SMALL = [
  [2, "git config --get-regexp", "^remote\\..*\\.gh-resolved$"], [3, "git status", "--porcelain"], [5, "git config --get-regexp", "^branch\\.heron\\.(...)$"],
  [6, "git rev-parse ...", "heron@{push}"], [7, "git config", "push.default"], [8, "git config", "remote.pushDefault"],
  [9, "git show-ref --verify ...", "refs/remotes/origin/heron"], [10, "git ... log ... --cherry", "origin/main...heron"], [11, "git rev-parse", "--show-toplevel"],
];
const at = (i) => ({ x: 700 + (i % 3) * 284, y: 440 + Math.floor(i / 3) * 110, w: 272, h: 98 });
const sign = (id, x, y, w, s) => `<g id="${id}"><rect class="s" x="${x}" y="${y}" width="${w}" height="40" rx="4" stroke-width="2.2"/><text x="${x + w / 2}" y="${y + 30}" text-anchor="middle" font-family="Instrument Serif, serif" font-size="34">${s}</text></g>`;

export default {
  id: "06",
  css: `${worldCss("#s06", { hide: ["hall", "hallsign", "github", "board", "sounder", "truck", "book", "wren", "gap", "mainsign", "poles", "wire0", "wire1", "wire2"] })}
#s06 .q { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 4px; box-shadow: 0 24px 44px -26px rgba(28,27,24,.45); color: var(--ink); white-space: pre; }
#s06 .q .n { position: absolute; right: 12px; top: 10px; min-width: 26px; text-align: right; font: 500 16px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 .big { height: 174px; padding: 20px 28px; }
#s06 .big .n { font-size: 20px; right: 20px; top: 20px; }
#s06 .big p { font: italic var(--serif-w) 38px/1 var(--serif); }
#s06 .big code, #s06 .little code { display: block; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; }
#s06 .big code { margin-top: 20px; font-size: 24px; line-height: 1; }
#s06 .big .a { margin-top: 17px; color: var(--link); }
#s06 .little { padding: 25px 12px 0 16px; }
#s06 .little code { font-size: 15.8px; line-height: 26px; }
#s06 .blank { position: absolute; border: 2px dashed var(--link); border-radius: 4px; display: grid; place-items: center; font: var(--display-w) 52px/1 var(--display); color: var(--link); }
#s06 .blank b { font: inherit; }
#s06 .sum { position: absolute; left: 1560px; top: 424px; width: 250px; }
#s06 .sum .v { font: 300 236px/1 var(--serif); color: var(--link); letter-spacing: -10px; font-feature-settings: "lnum"; }
#s06 .sum .u, #s06 .sum .s { text-shadow: 0 0 4px var(--bg), 0 0 4px var(--bg), 0 0 7px var(--bg), 0 0 7px var(--bg), 0 0 11px var(--bg), 0 0 11px var(--bg); }
#s06 .sum .u { margin-top: 2px; font: 500 20px/1.4 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s06 .sum .s { margin-top: 10px; font: italic var(--serif-w) 27px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const box = (o, h = o.h ?? 174) => `left:${o.x}px;top:${o.y ?? 232}px;width:${o.w}px;height:${h}px`;
    const over = `${heronArt({ ...EASEL, id: "s06-art", bold: 1.45 })}<g transform="translate(545 815)">${wagon("s06-wg")}</g>
${sign("s06-gh", 296, 634, 56, "gh")}${sign("s06-git", 470, 540, 62, "Git")}
<path class="a pen" pathLength="100" id="s06-ask" stroke-width="3" d="M362 648C398 636 428 606 462 573M443 575L463 572L461 592"/>`;
    return `${ctx.fig(4, "WHAT gh HAS TO ASK FIRST")}
${small("s06-n1", "OUR RUN, A MADE-UP GITHUB ON THIS MAC")}${small("s06-n2", "GH 2.102.0. IN 2.107.0, THE NEWEST, THE STEPS ARE THE SAME.")}
${world(ctx, "s06", over)}
${BIG.map((b) => `<div class="blank" style="${box(b)}" data-layout-allow-overlap><b data-layout-allow-overlap>?</b></div>`).join("")}${SMALL.map((_, i) => `<div class="blank" style="${box(at(i))}" data-layout-allow-overlap><b data-layout-allow-overlap>?</b></div>`).join("")}
${BIG.map((b, i) => `<div class="q big" id="s06-b${i}" style="${box(b)}" data-layout-allow-overlap><span class="n">${b.n}</span><p data-layout-allow-overlap>${b.q}</p><code data-layout-allow-overlap>${ctx.esc(b.c)}</code><code class="a" id="s06-a${i}" data-layout-allow-overlap>${ctx.esc(b.a)}</code></div>`).join("")}
${SMALL.map(([n, a, b], i) => `<div class="q little" id="s06-s${i}" style="${box(at(i))}" data-layout-allow-overlap><span class="n" data-layout-allow-overlap>${n}</span><code data-layout-allow-overlap>${ctx.esc(a)}</code><code data-layout-allow-overlap>${ctx.esc(b)}</code></div>`).join("")}
<div class="sum"><div class="v" id="s06-v">11</div><div class="u" id="s06-u">QUESTIONS<br>FOR GIT</div><div class="s" id="s06-s">and 5 for GitHub</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    const blanks = $$(".blank");
    tl.fromTo(blanks, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, S + 0.1);
    tl.fromTo($("#s06-cam"), { opacity: 0.25 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    k.rise($("#s06-gh"), w("gh") - 0.15, { y: 12, dur: 0.45 });
    // it knows nothing: every question mark lifts once
    tl.fromTo($$(".blank b"), { y: 0 }, { y: -10, duration: 0.22, ease: "power2.out", stagger: 0.045, yoyo: true, repeat: 1 }, w("nothing") - 0.1);
    // so it asks Git
    k.rise($("#s06-git"), w("asks") - 0.05, { y: 12, dur: 0.45 });
    k.draw([$("#s06-ask")], w("asks") + 0.1, 0.5, 0);
    const land = (id, t, i) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, t);
      tl.fromTo($(id), { y: -16 }, { y: 0, duration: 0.4, ease: "power3.out" }, t);
      tl.fromTo(blanks[i], { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none", immediateRender: false }, t);
    };
    land("#s06-b0", w("which") - 0.1, 0);
    k.fade($("#s06-a0"), w("this") + 0.05, 0.2);
    land("#s06-b1", w("where's") - 0.1, 1);
    k.fade($("#s06-a1"), w("copy") + 0.05, 0.2);
    // the other nine, in order
    const t0 = w("In") - 0.05, t1 = w("questions") - 0.1;
    for (let i = 0; i < 9; i++) land("#s06-s" + i, t0 + ((t1 - t0) * i) / 8, i + 2);
    k.rise($("#s06-v"), w("eleven") - 0.15, { y: 26, dur: 0.55 });
    k.rise($("#s06-u"), w("questions") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s06-s"), w("questions") + 0.25, { y: 10, dur: 0.4 });
    // its messages to GitHub: one after question 2, one after 9, three after 10
    k.counter(S + 0.01, "gh MESSAGES", 0, 0.1);
    k.counter(t0 + 0.1, "gh MESSAGES", 1, 0.1);
    k.counter(t0 + ((t1 - t0) * 6) / 8 + 0.1, "gh MESSAGES", 2, 0.1);
    k.counter(t0 + ((t1 - t0) * 7) / 8 + 0.1, "gh MESSAGES", 5, 0.4);
    // two labels, four seconds each
    k.fade($("#s06-n1"), S + 0.35, 0.25);
    tl.fromTo($("#s06-n1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, S + 4.65);
    k.fade($("#s06-n2"), S + 5.0, 0.25);
    tl.fromTo($("#s06-n2"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, S + 9.4);
  },
  sfx(ctx) {
    const t0 = ctx.word("In") - 0.05, t1 = ctx.word("questions") - 0.1;
    return [
      { name: "page", at: ctx.word("which"), vol: 0.18 },
      { name: "page", at: ctx.word("where's"), vol: 0.16 },
      ...[0, 2, 4, 6, 8].map((i) => ({ name: "tick", at: t0 + ((t1 - t0) * i) / 8, vol: 0.1 })),
    ];
  },
};
