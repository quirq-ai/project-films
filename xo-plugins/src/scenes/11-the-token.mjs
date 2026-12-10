// 11 · The token. The README's Agents Hub notes as GitHub renders them (README.md:55-58),
// captured live and signed out on 10 Dec 2026 at 22:11 UTC (FACTS.md "F11"); the crop leaves out
// the sidebar. Under it, typeset from the repo, the script's save() (connect-hub.mjs:42-48),
// character for character. The HUD reads TOKENS 1 on "token", with the reason beside the
// README's second note: a new login revokes the old token (connect-hub.mjs:116-122). "readable
// only by you" and the modes 0o700 and 0o600 underlined on "only you"; "The token sees only the
// tasks it starts." on "sees"; beside the card, on "read", what the two modes mean. The
// README's own "→" is product text (not a dash).

import { mount } from "./_mount.mjs";
import { termCss, termCard } from "./_term.mjs";

const CROP = { x: 225, y: 1832, w: 838, h: 106 };
const M = { x: 120, y: 236, w: 1300 };
// [id, x0, x1, y] in the capture's 1x pixels, just under the text
const MARKS = [
  ["only", 404, 558, 1876],
  ["sees", 257, 534, 1904],
];
const CODE = [
  ["o", "function save(file, text) {"],
  ["o", "  mkdirSync(DIR(), { recursive: true, mode: 0o700 });"],
  ["o", "  const temp = `${file}.${process.pid}`;"],
  ["o", "  writeFileSync(temp, text, { mode: 0o600 });"],
  ["o", "  renameSync(temp, file);"],
  ["o", "  try { chmodSync(file, 0o600); } catch {}"],
  ["o", "}"],
];

export default {
  id: "11",
  css: `
${termCss("#s11", { font: 25, lh: 40, pad: 22, padX: 34 })}
#s11 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s11 .lab { left: 1456px; font-size: 27px; }
#s11 .term { left: 120px; top: 470px; width: 1080px; }
#s11 .lab2 { left: 1262px; font-size: 27px; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-home@2x.png", CROP, M, { id: "s11-m", capW: 1600 });
    const { X, Y } = m;
    const ul = ([id, x0, x1, y]) => `<div class="ul" id="s11-u-${id}" style="left:${X(x0)}px;top:${Y(y)}px;width:${X(x1) - X(x0)}px"></div>`;
    const card = termCard(ctx, "s11-c", { label: "connect-hub.mjs · LINES 42 TO 48 · FROM THE REPO", lines: CODE, under: { 1: "mode: 0o700", 3: "mode: 0o600", 5: "0o600" } });
    const ky = Y(1896);
    // the card's line 3 (writeFileSync), centred: card top + bar 56 + padding 22 + 3.5 lines
    const ly = 470 + 56 + 22 + 40 * 3.5;
    return `${ctx.fig(7, "README.md ON GITHUB · LIVE, 10 DEC 2026, 22:11 UTC")}
<div class="pg" id="s11-pg">${m.html}${MARKS.map(ul).join("")}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s11-k" d="M${X(881) + 14} ${ky}H1444"/></svg>
<div class="callout-label lab" id="s11-l" style="top:${ky - 34}px">one token per plugin:<br>a new login revokes the old</div>
<div class="term" id="s11-card">${card}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s11-k2" d="M1214 ${ly}H1248"/></svg>
<div class="callout-label lab2" id="s11-l2" style="top:${ly - 34}px">0o700 and 0o600:<br>only you can open them</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s11-m-cam"), { scale: 1.03, transformOrigin: "30% 50%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    k.rise($("#s11-card"), S + 0.35, { y: 26, dur: 0.8 });
    const tok = k.word(seg, "token") - 0.05;
    k.counter(tok + 0.05, "TOKENS", 1, 0.3);
    k.draw([$("#s11-k")], tok + 0.2, 0.4, 0, "power2.out");
    k.rise($("#s11-l"), tok + 0.4, { y: 8, dur: 0.5 });
    const only = k.word(seg, "only") - 0.1;
    k.strike($("#s11-u-only"), only, 0.45, 0);
    k.strike([$("#s11-c-u1"), $("#s11-c-u3"), $("#s11-c-u5")], only + 0.25, 0.35, 0.18);
    const rd = k.word(seg, "read") - 0.1;
    k.draw([$("#s11-k2")], rd, 0.3, 0, "power2.out");
    k.rise($("#s11-l2"), rd + 0.15, { y: 8, dur: 0.5 });
    k.strike($("#s11-u-sees"), k.word(seg, "sees") - 0.1, 0.6, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("token"), vol: 0.12 },
      { name: "lock", at: ctx.word("only") + 0.2, vol: 0.2 },
    ];
  },
};
