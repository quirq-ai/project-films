// The hook: the template's README on GitHub, live and signed out (11 Dec 2026,
// assets/captures/gh-repo-tall@2x.png), cropped to its heading, its first lines, the table of
// three files and the "Nothing secret" paragraph (README.md:1-15). The crop stays left of the
// page's side panel, which carries account names. 01 builds it and draws its callouts; 02 and
// the close (11) bring it back as a ghost with the callouts already drawn. p prefixes every id.

import { mount } from "./_mount.mjs";

// gh-repo-tall 1x pixels (1600 wide)
export const CROP = { x: 205, y: 742, w: 880, h: 506 };
export const M = { x: 150, y: 222, w: 1060 };
export const LABEL_X = 1250;

export function hook(ctx, p, { labels = true } = {}) {
  const m = mount(ctx, "gh-repo-tall@2x.png", CROP, M, { id: `${p}-m` });
  const { X, Y } = m;
  // the table's three rows (y 980 to 1090), bracketed at its right edge (x 782)
  const bx = X(782) + 14, by0 = Y(984), by1 = Y(1087), bym = Math.round((by0 + by1) / 2);
  // "three files, and Docker." (x 655 to 822, baseline about 856)
  const uy = Y(862);
  // the paragraph "Nothing secret is ever written into this folder ... Docker volumes."
  const r = [X(219), Y(1192), X(1024), Y(1246)];
  const rym = Math.round((r[1] + r[3]) / 2);
  const svg = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="${p}-br" d="M${bx - 10} ${by0}H${bx}V${by1}H${bx - 10}"/>
  <path pathLength="100" id="${p}-bl" d="M${bx + 4} ${bym}H${LABEL_X - 14}"/>
  <path pathLength="100" class="ul" id="${p}-ud" d="M${X(655)} ${uy}H${X(822)}"/>
  <rect pathLength="100" id="${p}-rs" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="10"/>
  <path pathLength="100" id="${p}-rl" d="M${r[2] + 4} ${rym}H${LABEL_X - 14}"/>
</svg>`;
  const lab = labels
    ? `<div class="callout-label" id="${p}-nb" style="left:${LABEL_X}px;top:${bym - 18}px">the three files</div>
<div class="callout-label" id="${p}-ns" style="left:${LABEL_X}px;top:${rym - 18}px">nothing secret in the folder</div>`
    : "";
  return `<div class="rig" id="${p}-rig">${m.html}${svg}${lab}</div>`;
}
