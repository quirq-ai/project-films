// 10 · The gardener (night). The plate on the left: a tree-status run every 5 minutes, the file
// it writes per repo, main commit by commit with one commit no post-submit run covered, and why
// it only reports (auto_land_repos = [], daily_cap = 10 at the pinned infra-config commit). On
// the right, the live Gardener page in dark mode (10 Dec 2026): xo-space, red, "1 commit has no
// post-submit result: a culprit can hide there", missing 9397fd6 (the gardener's own
// status/xo-space.json the same day lists 9397fd6 xo-space-postsubmit as missing, 36 commits
// checked). The page's banner ("GitHub API not answering") is cropped away: FACTS.md.

import { PL, mount } from "./_mount.mjs";

// "Are any commits uncovered?" and the xo-space card, 1x capture pixels (rawdark-gardener).
const CROP = { x: 282, y: 1028, w: 516, h: 250 };
const M = { x: 1150, y: 420, w: 640 };

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x - 130}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-hole, #s10 .plate-svg .K-tree { color: var(--link); }
#s10 .plate-svg .K-hole text { fill: var(--link); }
#s10 .tag { position: absolute; left: ${M.x}px; top: ${M.y - 52}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "rawdark-gardener@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const chip = [X(303), Y(1234), X(369), Y(1257)];
    // the plate's hole (plate x 710, y 676) on screen, with the plate moved 130 px left
    const hx = Math.round(PL.x - 130 + 820 * PL.s), hy = Math.round(PL.y + 664 * PL.s);
    return `${ctx.fig(6, "THE GARDENER")}
<div class="pw" id="s10-pw">${ctx.plate("gardener")}</div>
<div class="tag" id="s10-tag">LIVE · 10 DEC 2026</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s10-c1" x="${chip[0]}" y="${chip[1]}" width="${chip[2] - chip[0]}" height="${chip[3] - chip[1]}" rx="6"/>
  <path pathLength="100" id="s10-l1" d="M${hx} ${hy}L${chip[0] - 40} ${hy}L${chip[0] - 6} ${Math.round((chip[1] + chip[3]) / 2)}"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.2, mainSpread: 0.14, detSpread: 0.18 });
    const at = {
      loop: k.word(seg, "five") - 0.1,
      tree: k.word(seg, "open") - 0.1,
      hole: k.word(seg, "commit") - 0.1,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at[key], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[key] + 0.3);
    }
    const live = k.word(seg, "flags") - 0.2;
    tl.fromTo($("#s10-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, live);
    tl.fromTo($("#s10-tag"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, live + 0.2);
    const t = k.word(seg, "covered.") - 0.2;
    k.draw([$("#s10-c1")], t, 0.5, 0, "power2.inOut");
    k.draw([$("#s10-l1")], t + 0.2, 0.6, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("five"), vol: 0.16 }, { name: "pencil", at: ctx.word("commit"), vol: 0.16 }];
  },
};
