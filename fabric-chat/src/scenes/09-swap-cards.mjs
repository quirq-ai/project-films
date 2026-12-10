// 09 · Swap cards. Two companies' own servers, set up apart, sharing one workspace: the
// project's screenshot docs/screens/companies-chat.png (Harbor Co's view of "Harbor and Dune",
// kept by both companies). Hana's "set up separately" is ringed on "apart", the workspace and
// its "Kept by both companies" on "workspace". Below, the swap the README describes
// (README.md:165-169): a card each, a company's public face (its name, its root certificate and
// where its nodes are), crossing on "swapping"; on "Nothing" Dana's "All that crossed was a
// card each and one block" is ringed and no private key crosses (docs/many-companies.md:35).

import { mount } from "./_mount.mjs";

const CROP = { x: 90, y: 0, w: 1440, h: 400 };
const M = { x: 240, y: 228, w: 1440 };

export default {
  id: "09",
  css: `
#s09 .swap { position: absolute; inset: 0; overflow: visible; }
#s09 .swap .ink { stroke: var(--ink); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s09 .swap .ink2 { stroke: var(--ink2); stroke-width: 1.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s09 .swap .acc { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s09 .swap text { stroke: none; }
#s09 .swap .co { font: 600 21px/1 "JetBrains Mono", monospace; letter-spacing: 4px; fill: var(--ink); }
#s09 .swap .fl { font: italic 400 23px/1 var(--serif); fill: var(--ink2); }
#s09 .lab { text-align: center; width: 420px; margin-left: -210px; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-companies-chat.png", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const ring = (id, x0, y0, x1, y1, pad = 6, rx = 10) => `<rect pathLength="100" id="${id}" x="${X(x0) - pad}" y="${Y(y0) - pad}" width="${X(x1) - X(x0) + 2 * pad}" height="${Y(y1) - Y(y0) + 2 * pad}" rx="${rx}"/>`;
    // the two cards, engraved, and the swap between them
    const card = (id, x, name) => `<g id="${id}">
  <rect class="ink" pathLength="100" x="${x}" y="684" width="380" height="164" rx="14"/>
  <circle class="ink2" pathLength="100" cx="${x + 340}" cy="720" r="15"/><circle class="ink2" pathLength="100" cx="${x + 340}" cy="720" r="7"/>
  <path class="ink2" pathLength="100" d="M${x + 28} 736L${x + 300} 736"/>
  <text class="co" x="${x + 28}" y="724">${name}</text>
  <text class="fl" x="${x + 28}" y="770">its name</text>
  <text class="fl" x="${x + 28}" y="800">its root certificate</text>
  <text class="fl" x="${x + 28}" y="830">where its nodes are</text>
</g>`;
    return `${ctx.fig(5, "TWO COMPANIES, SET UP APART")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s09-ra", 579, 201, 1083, 228)}
  ${ring("s09-rw", 111, 24, 315, 54)}
  ${ring("s09-rp", 1187, 20, 1502, 65, 3, 24)}
  ${ring("s09-rd", 579, 318, 1185, 345)}
</svg>
<svg class="swap" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${card("s09-ca", 420, "HARBOR CO")}
  ${card("s09-cb", 1120, "DUNE FREIGHT")}
  <path class="acc" pathLength="100" id="s09-a1" d="M818 742L1102 742M1088 733L1102 742L1088 751"/>
  <path class="acc" pathLength="100" id="s09-a2" d="M1102 790L818 790M832 781L818 790L832 799"/>
</svg>
<div class="callout-label lab" id="s09-l1" style="left:960px;top:682px">a public card each</div>
<div class="callout-label lab" id="s09-l2" style="left:960px;top:814px">no private key</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s09-m-cam"), { scale: 1.02, transformOrigin: "40% 40%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S);
    k.draw([$("#s09-ra")], k.word(seg, "apart") - 0.15, 0.6, 0, "power2.inOut");
    const ws = k.word(seg, "workspace");
    k.draw([$("#s09-rw"), $("#s09-rp")], ws - 0.15, 0.6, 0.25, "power2.inOut");
    const sw = k.word(seg, "swapping");
    for (const [id, t] of [["#s09-ca", sw - 0.15], ["#s09-cb", sw + 0.1]]) {
      const g = $(id);
      k.draw(Array.from(g.querySelectorAll("rect,circle,path")), t, 0.6, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    }
    const cards = k.word(seg, "cards");
    k.draw([$("#s09-a1"), $("#s09-a2")], k.word(seg, "public") - 0.05, 0.5, 0.2, "power2.inOut");
    k.rise($("#s09-l1"), cards - 0.1, { y: 8, dur: 0.5 });
    const no = k.word(seg, "Nothing");
    k.draw([$("#s09-rd")], no - 0.15, 0.6, 0, "power2.inOut");
    k.rise($("#s09-l2"), k.word(seg, "secret") - 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("swapping") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("secret") - 0.05, vol: 0.18 },
    ];
  },
};
