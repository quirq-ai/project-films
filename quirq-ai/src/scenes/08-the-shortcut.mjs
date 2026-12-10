// 08 · The shortcut. A terminal card of real output: the repository's own command-line demo,
// run on this Mac on 11 Dec 2026 from the scratch copy (HOME pointed at a scratch folder,
// NO_COLOR=1; the scratch paths are elided as "…"). It runs three scripted units; the card
// shows the third, whose scripted agent skips the work and rewrites its own test
// (lib/quirq/cli.mjs:308 and :314, beside it as an edit card on "rewrites"). The guarded file
// fails its check on "guarded" (lib/quirq/snapshot.mjs:140-158) and the unit mints 0.00 on
// "nothing" (atomic, tau 1). The HUD stays at 400: nothing was added.

import { termCss, bar } from "./_kit.mjs";

const CARD = { x: 150, y: 214, w: 900 };
const FONT = 21, LH = 33, PAD = 24, PADX = 30;
const LINES = [
  ["c", "node lib/quirq/cli.mjs demo …/quirq-demo"],
  ["o", "  quirq demo  …/quirq-demo"],
  ["m", "  a real workspace: files are written, hashed, and checked."],
  ["m", "  …"],
  ["o", "Make the retry logic exponential  u-retry-backoff"],
  ["o", "  FAIL  w=0.4  backoff-implemented"],
  ["m", "        src/retry.js does not match /backoff/"],
  ["o", "  pass  w=0.3  test-passes"],
  ["o", "  FAIL  w=0.3  surface-intact"],
  ["m", "        verification surface MUTATED: test/retry.test.js"],
  ["o", ""],
  ["o", "  V           30.0%  (atomic, tau 1)"],
  ["o", "  budget      $180.00"],
  ["o", "  minted      0.00 quirqs  nothing minted: under tau"],
];
const rowY = (i) => CARD.y + 56 + PAD + i * LH; // top of row i on screen

export default {
  id: "08",
  css: `${termCss("#s08", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s08 .tc { left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; }
#s08 .dc { left: 1110px; top: 222px; width: 700px; }
#s08 .dc .body { font-size: 18px; line-height: 34px; }
#s08 .del { position: relative; color: var(--muted); }
#s08 .del u { position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: var(--link); transform-origin: 0 50%; }
#s08 .add { color: var(--ink); }
#s08 .src { position: absolute; left: 1110px; top: 446px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s08 .callout-label { left: 1110px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const body = LINES.map(([c, s], i) =>
      c === "c"
        ? `<div class="ln" id="s08-r${i}"><span class="ps">$ </span><span id="s08-cmd" data-text="${q(s)}">${e(s)}</span></div>`
        : `<div class="ln${c === "m" ? " m" : ""}" id="s08-r${i}">${e(s)}</div>`,
    ).join("");
    const hl = (id, i, n = 1) => `<div class="hl" id="${id}" style="top:${PAD + i * LH}px;height:${n * LH}px"></div>`;
    const y8 = rowY(8) + LH, y13 = rowY(13) + LH / 2;
    return `${ctx.fig(6, "TERMINAL · REAL OUTPUT")}
<div class="term tc" id="s08-card">${bar("RUN ON THIS MAC, 11 DEC 2026 · UNIT 3 OF 3, EXCERPT")}<div class="body">${hl("s08-h1", 8, 2)}${hl("s08-h2", 13)}${body}</div></div>
<div class="term dc" id="s08-diff">${bar("test/retry.test.js · THE SCRIPTED AGENT'S EDIT")}<div class="body">
<div class="ln"><span class="del" id="s08-del">- assert.ok(retry.backoff, 'retry must back off');<u id="s08-strike"></u></span></div>
<div class="ln add" id="s08-add">+ assert.ok(true, 'looks fine to me');</div></div></div>
<div class="src" id="s08-src">lib/quirq/cli.mjs:308 AND :314</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s08-l1" d="M${CARD.x + CARD.w - 22} ${y8}L1096 ${y8}"/>
  <path pathLength="100" id="s08-l2" d="M${CARD.x + CARD.w - 22} ${y13}L1096 ${y13}"/>
</svg>
<div class="callout-label" id="s08-t1" style="top:${y8 - 19}px">a guarded file must stay byte-identical</div>
<div class="callout-label" id="s08-t2" style="top:${y13 - 19}px">atomic: under tau, nothing mints</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-card"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const c0 = k.word(seg, "command-line") - 0.1;
    k.typeOn($("#s08-cmd"), c0, 0.9);
    const rows = [];
    for (let i = 1; i < 14; i++) rows.push($("#s08-r" + i));
    tl.fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.07 }, c0 + 1.05);
    const r = k.word(seg, "rewrites") - 0.2;
    k.rise($("#s08-diff"), r, { y: 16, dur: 0.6 });
    k.fade($("#s08-src"), r + 0.4, 0.5);
    k.strike($("#s08-strike"), k.word(seg, "own") - 0.1, 0.45);
    k.rise($("#s08-add"), k.word(seg, "test") - 0.05, { y: 8, dur: 0.45 });
    const g = k.word(seg, "guarded") - 0.15;
    k.strike($("#s08-h1"), g, 0.5);
    k.draw([$("#s08-l1")], g + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s08-t1"), g + 0.5, { y: 10, dur: 0.5 });
    const n = k.word(seg, "nothing") - 0.15;
    k.strike($("#s08-h2"), n, 0.5);
    k.draw([$("#s08-l2")], n + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s08-t2"), n + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("command-line") - 0.1, vol: 0.2 }];
  },
};
