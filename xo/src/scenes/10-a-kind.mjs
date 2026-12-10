// 10 · A kind. The real dry run from the LOCAL RUN, in a real terminal's order (stdout, then the
// two stderr lines): `xo create space my-first-space codex --volume-size 20 --dry-run`. Nothing
// is sent (cli.py:96-99). The command types on; the request arrives dim. On "kind" the HUD
// turns to SPACE · KINDS 7 (names.py:23); "kind": "codex" lights on "codex" with the seven
// kinds; the method and url light on "made" (the server makes it on XO with your key,
// server.py:2038-2090); the copy of the key is underlined on "copy" (commands.py:106);
// "dry run, nothing sent" lights after "key".

import { termCard, termCss } from "./_term.mjs";

const LINES = [
  ["c", "xo create space my-first-space codex --volume-size 20 --dry-run"],
  ["g", ""],
  ["o", "{"],
  ["o", '  "method": "POST",'],
  ["o", '  "url": "https://xo.quirq.dev/me/spaces",'],
  ["o", '  "headers": {},'],
  ["o", '  "body": {'],
  ["o", '    "kind": "codex",'],
  ["o", '    "name": "my-first-space",'],
  ["o", '    "body": {'],
  ["o", '      "volumeSize": 20,'],
  ["o", '      "name": "my-first-space"'],
  ["o", "    }"],
  ["o", "  }"],
  ["o", "}"],
  ["o", "xo: the new space gets a copy of this API key (as xo_api_key)"],
  ["o", "xo: dry run, nothing sent"],
];
const TM = { x: 150, y: 214, w: 1010, lh: 32, pad: 22, gap: 10 };
const top = (i) => TM.y + 2 + 56 + TM.pad + LINES.slice(0, i).reduce((a, [c]) => a + (c === "g" ? TM.gap : TM.lh), 0);
const mid = (i) => top(i) + TM.lh / 2;
const H = top(LINES.length) + TM.pad + 2 - TM.y;
const BX = TM.x + TM.w + 16; // brackets just right of the card
const KINDS = [["claude-code", "codex", "antigravity"], ["hermes", "openclaw", "xo-cowork"], ["nebius-openclaw"]];

export default {
  id: "10",
  css: `${termCss("#s10", { font: 20, lh: TM.lh, pad: TM.pad })}
#s10 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s10 .gap { height: ${TM.gap}px; }
#s10 .lab { left: ${BX + 54}px; }
#s10 .kinds { position: absolute; left: ${BX + 54}px; font: 400 18px/28px "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; }
#s10 .kinds b { font-weight: 600; color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    const br = (id, i0, i1) => `<path pathLength="100" id="${id}" d="M${BX - 8} ${top(i0) + 5}H${BX}V${top(i1) + TM.lh - 5}H${BX - 8}"/>`;
    const ld = (id, y) => `<path pathLength="100" id="${id}" d="M${BX + 4} ${y}H${BX + 42}"/>`;
    const yA = mid(7), yB = Math.round((mid(3) + mid(4)) / 2);
    const kinds = KINDS.map((row) => row.map((s) => (s === "codex" ? `<b>${s}</b>` : e(s))).join(" · ")).join("\n");
    return `${ctx.fig(5, "A KIND · LOCAL RUN, A DRY RUN")}
<div class="term" id="s10-term">${termCard(ctx, "s10", { label: "LOCAL RUN · xo 0.1.0 · NOTHING SENT", lines: LINES, under: { 15: "a copy of this API key" } })}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${br("s10-bA", 7, 7)}${ld("s10-kA", yA)}
  ${br("s10-bB", 3, 4)}${ld("s10-kB", yB)}
</svg>
<div class="callout-label lab" id="s10-lA" style="top:${yA - 18}px">the kind: one of seven</div>
<div class="kinds" id="s10-ks" style="top:${yA + 24}px">${kinds}</div>
<div class="callout-label lab" id="s10-lB" style="top:${yB - 36}px">to the xo server, which makes it<br>on XO with your own key</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s10-l" + i);
    tl.fromTo($("#s10-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s10-c0"), S + 0.15, 1.15);
    const out = [];
    for (let i = 2; i <= 16; i++) out.push(L(i));
    tl.fromTo(out, { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.03 }, S + 1.35);
    const lit = (idx, at, stagger = 0.06) => tl.fromTo(idx.map(L), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", stagger, immediateRender: false }, at);
    k.counter(k.word(seg, "kind"), "SPACE · KINDS", 7, 0.8);
    const codex = k.word(seg, "codex");
    lit([7], codex - 0.1);
    k.draw([$("#s10-bA"), $("#s10-kA")], codex, 0.4, 0.2, "power2.inOut");
    k.rise($("#s10-lA"), codex + 0.25, { y: 8, dur: 0.5 });
    k.rise($("#s10-ks"), codex + 0.5, { y: 8, dur: 0.5 });
    const made = k.word(seg, "made");
    lit([3, 4], made - 0.15, 0.1);
    k.draw([$("#s10-bB"), $("#s10-kB")], made, 0.4, 0.2, "power2.inOut");
    k.rise($("#s10-lB"), made + 0.3, { y: 8, dur: 0.5 });
    const copy = k.word(seg, "copy");
    lit([15], copy - 0.2);
    k.strike($("#s10-u15"), copy - 0.05, 0.5, 0);
    lit([16], k.word(seg, "key") + 0.3);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.3 },
      { name: "tick", at: ctx.word("key") + 0.3, vol: 0.22 },
    ];
  },
};
