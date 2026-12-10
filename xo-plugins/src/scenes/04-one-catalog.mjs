// 04 · One catalog. The marketplace's whole catalog, .claude-plugin/marketplace.json, as GitHub
// shows it, captured live and signed out on 10 Dec 2026 at 22:12 UTC (FACTS.md "F04"); the
// crop is the file's own box, leaving out the latest-commit bar (a committer's login and
// avatar). The labels sit on the page's blank right side, beside the lines they name, never
// over text. Underlines and labels land on the words: GitHub's "17 lines" on "catalog"; the
// marketplace's name, xo (line 2), on "name"; each plugin's name (lines 7 and 12) on "plugin";
// each plugin's folder (lines 8 and 13) on "folder".

import { mount } from "./_mount.mjs";

// GitHub's code view: column c of a line starts at x = 430 + 7.22 c; line n is centred on
// y = 357 + 20 (n - 1) (the capture's 1x pixels).
const CROP = { x: 337, y: 294, w: 958, h: 408 };
const M = { x: 120, y: 214, w: 1533 };
const col = (c) => 430 + 7.22 * c;
const lineY = (n) => 357 + 20 * (n - 1);
// [id, x0, x1, y (the capture's 1x pixels, just under the text)]
const MARKS = [
  ["hd", 484, 694, 325],
  ["nm", col(10), col(14), lineY(2) + 9],
  ["p1", col(14), col(18), lineY(7) + 9],
  ["p2", col(14), col(22), lineY(12) + 9],
  ["f1", col(16), col(30), lineY(8) + 9],
  ["f2", col(16), col(34), lineY(13) + 9],
];
const LABELS = [
  ["hd", 318, "the whole catalog: 17 lines"],
  ["nm", lineY(2), "its name: xo, as in xo@xo"],
  ["p1", lineY(7), "a plugin: xo"],
  ["f1", lineY(8), "and its folder"],
  ["p2", lineY(12), "a plugin: xo-dev"],
  ["f2", lineY(13), "and its folder"],
];

export default {
  id: "04",
  css: `
#s04 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s04 .lab { left: 1180px; font-size: 26px; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-market@2x.png", CROP, M, { id: "s04-m", capW: 1600 });
    const { X, Y } = m;
    const ul = MARKS.map(([id, x0, x1, y]) => `<div class="ul" id="s04-u-${id}" style="left:${X(x0)}px;top:${Y(y)}px;width:${X(x1) - X(x0)}px"></div>`).join("");
    const end = Object.fromEntries(MARKS.map(([id, , x1]) => [id, X(x1) + 10]));
    const leaders = LABELS.map(([id, y]) => `<path pathLength="100" id="s04-k-${id}" d="M${end[id]} ${Y(y)}H1166"/>`).join("");
    const labels = LABELS.map(([id, y, t]) => `<div class="callout-label lab" id="s04-l-${id}" style="top:${Y(y) - 17}px">${ctx.esc(t)}</div>`).join("");
    return `${ctx.fig(1, "marketplace.json ON GITHUB · LIVE, 10 DEC 2026, 22:12 UTC")}
<div class="pg" id="s04-pg">
${m.html}
${ul}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${leaders}</svg>
</div>
${labels}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-m-cam"), { scale: 1.03, transformOrigin: "30% 40%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    const mark = (ids, at) => {
      k.strike(ids.map((id) => $("#s04-u-" + id)), at, 0.4, 0.12);
      k.draw(ids.map((id) => $("#s04-k-" + id)), at + 0.3, 0.45, 0.12, "power2.out");
      k.rise(ids.map((id) => $("#s04-l-" + id)), at + 0.5, { y: 8, dur: 0.5, stagger: 0.12 });
    };
    mark(["hd"], k.word(seg, "catalog") - 0.1);
    mark(["nm"], k.word(seg, "name") - 0.15);
    mark(["p1", "p2"], k.word(seg, "plugin") - 0.15);
    mark(["f1", "f2"], k.word(seg, "folder") - 0.15);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("name") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("plugin") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("folder") - 0.1, vol: 0.12 },
    ];
  },
};
