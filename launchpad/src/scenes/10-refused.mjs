// 10 · Refused. Two real refusals from the LOCAL RUN, made with a plainly made-up xo login so
// the CLI had a shared key to protect, and the network denied (FACTS.md, F10). The long error
// wraps at 80 columns, as the terminal did. The first command types at once; its error arrives
// on "address" (client.py:154-160: refused before any request); the second command types on
// "route" and its error arrives on "thirty-seven" (cli.py:572-574; the HUD turns to USER
// ROUTES 37, operations.json); on "stops" a note under the card: both exit 1, before any request.

import { termBody, termCss, bar, geometry } from "./_term.mjs";

const LINES = [
  ["c", "xo-launchpad --url https://another-launchpad.example app list"],
  ["o", "Error: The shared XO key is not approved for this Launchpad URL; run auth login"],
  ["o", "--url URL to verify and approve it, or explicitly set XO_API_KEY"],
  ["g", ""],
  ["c", "xo-launchpad api GET /launchpad/admin/templates"],
  ["o", "Error: Raw requests are limited to supported user deployment endpoints"],
];
const TM = { x: 130, y: 336, w: 1168, lh: 40, pad: 26, gap: 20 };
const { top, mid, H } = geometry(TM, LINES);
const BX = TM.x + TM.w + 16;
const NOTES = [
  ["A", 1, 2, "a new address: not approved"],
  ["B", 5, 5, "not one of the 37 user routes"],
];

export default {
  id: "10",
  css: `${termCss("#s10", { font: 23, lh: TM.lh, pad: TM.pad, padX: 32 })}
#s10 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s10 .gap { height: ${TM.gap}px; }
#s10 .lab { left: ${BX + 54}px; }
#s10 .after { position: absolute; left: ${TM.x + 4}px; top: ${TM.y + H + 32}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const paths = NOTES.map(([n, i0, i1]) => {
      const y = Math.round((mid(i0) + mid(i1)) / 2);
      return `<path pathLength="100" id="s10-b${n}" d="M${BX - 8} ${top(i0) + 5}H${BX}V${top(i1) + TM.lh - 5}H${BX - 8}"/><path pathLength="100" id="s10-k${n}" d="M${BX + 4} ${y}H${BX + 42}"/>`;
    }).join("");
    const labels = NOTES.map(([n, i0, i1, s]) => `<div class="callout-label lab" id="s10-n${n}" style="top:${Math.round((mid(i0) + mid(i1)) / 2) - 18}px">${e(s)}</div>`).join("");
    return `${ctx.fig(6, "REFUSED · LOCAL RUN")}
<div class="term" id="s10-term">${bar("LOCAL RUN · A MADE-UP XO LOGIN · NOTHING SENT")}<div class="body">${termBody(ctx, "s10", LINES)}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${paths}</svg>
${labels}
<div class="callout-label after" id="s10-after">both stop with exit 1, before any request is made</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s10-l" + i);
    tl.fromTo($("#s10-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s10-c0"), S + 0.15, 0.9);
    const note = (n, at) => {
      k.draw([$("#s10-b" + n), $("#s10-k" + n)], at, 0.4, 0.2, "power2.inOut");
      k.rise($("#s10-n" + n), at + 0.25, { y: 8, dur: 0.5 });
    };
    const ad = k.word(seg, "address");
    tl.fromTo([L(1), L(2)], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.05 }, Math.max(S + 1.15, ad - 0.25));
    note("A", Math.max(S + 1.3, ad));
    const route = k.word(seg, "route");
    tl.fromTo(L(4), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, route - 0.3);
    k.typeOn($("#s10-c4"), route - 0.2, 0.7);
    const ts = k.word(seg, "thirty-seven");
    tl.fromTo(L(5), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, ts - 0.1);
    note("B", ts + 0.05);
    k.counter(ts, "USER ROUTES", 37, 0.8);
    k.rise($("#s10-after"), k.word(seg, "stops") - 0.1, { y: 10, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.28 },
      { name: "keys", at: ctx.word("route") - 0.2, vol: 0.26 },
      { name: "tick", at: ctx.word("thirty-seven"), vol: 0.2 },
    ];
  },
};
