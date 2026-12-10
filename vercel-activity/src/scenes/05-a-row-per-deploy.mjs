// 05 · A row per deploy (LOCAL RUN). The page's real deploy feed, rows 1 to 7. Row 1 is
// outlined on "row"; its state is ringed on "work", its commit (message, branch and short
// sha) on "commit", its build time on "built". Row 2 is a deploy of example-app, whose
// made-up repo is private: the page shows "commit b58fcee" where a message would be,
// ringed on "hash", with a paper tag pinned in the row's empty middle.

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 812, w: 1128, h: 372 };
const M = { x: 260, y: 300, w: 1400 };

export default {
  id: "05",
  css: `
#s05 .callout-label { top: 232px; }
#s05 .tag { position: absolute; padding: 10px 18px 12px; background: var(--surface); border: 1.5px solid var(--link); border-radius: 10px; box-shadow: 0 14px 30px -18px rgba(28,27,24,.55); font: italic var(--serif-w) 25px/1.25 var(--serif); color: var(--link); white-space: nowrap; }
#s05 .callouts .thin { stroke-width: 1.6; }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y } = m;
    const rowR = { x: X(247), y: Y(818), w: X(1353) - X(247), h: Y(868) - Y(818) };
    const c1 = { cx: X(286), cy: Y(836) };
    const c2 = { x: X(708), y: Y(824), w: X(842) - X(708), h: Y(860) - Y(824) };
    const c3 = { cx: X(1200), cy: Y(836) };
    const c4 = { x: X(708), y: Y(876), w: X(825) - X(708), h: Y(912) - Y(876) };
    const tag = { x: 1090, y: c4.y + 2 };
    const top = 272;
    return `${ctx.fig(2, "THE DEPLOY FEED · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect class="thin" pathLength="100" id="s05-row" x="${rowR.x}" y="${rowR.y}" width="${rowR.w}" height="${rowR.h}" rx="8"/>
  <ellipse pathLength="100" id="s05-c1" cx="${c1.cx}" cy="${c1.cy}" rx="44" ry="18"/>
  <path pathLength="100" id="s05-l1" d="M${c1.cx} ${top}L${c1.cx} ${c1.cy - 20}"/>
  <rect pathLength="100" id="s05-c2" x="${c2.x}" y="${c2.y}" width="${c2.w}" height="${c2.h}" rx="8"/>
  <path pathLength="100" id="s05-l2" d="M${Math.round(c2.x + c2.w / 2)} ${top}L${Math.round(c2.x + c2.w / 2)} ${c2.y - 2}"/>
  <ellipse pathLength="100" id="s05-c3" cx="${c3.cx}" cy="${c3.cy}" rx="44" ry="18"/>
  <path pathLength="100" id="s05-l3" d="M${c3.cx} ${top}L${c3.cx} ${c3.cy - 20}"/>
  <rect pathLength="100" id="s05-c4" x="${c4.x}" y="${c4.y}" width="${c4.w}" height="${c4.h}" rx="8"/>
  <path pathLength="100" id="s05-l4" d="M${c4.x + c4.w + 3} ${Math.round(c4.y + c4.h / 2)}L${tag.x - 3} ${Math.round(c4.y + c4.h / 2)}"/>
</svg>
<div class="callout-label" id="s05-t1" style="left:${c1.cx - 70}px">did it work</div>
<div class="callout-label" id="s05-t2" style="left:${Math.round(c2.x + c2.w / 2) - 80}px">which commit</div>
<div class="callout-label" id="s05-t3" style="left:${c3.cx - 190}px">how long it built</div>
<div class="tag" id="s05-tag" style="left:${tag.x}px;top:${tag.y}px">a private repo:<br>the hash, no message</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-m-cam"), { scale: 1.025, transformOrigin: "50% 10%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.draw([$("#s05-row")], k.word(seg, "row") - 0.2, 0.7, 0, "power2.inOut");
    const beats = [["work", 1], ["commit", 2], ["built", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.2;
      k.draw([$(`#s05-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s05-l${i}`)], t + 0.25, 0.3, 0, "power2.out");
      k.rise($(`#s05-t${i}`), t + 0.35, { y: 8, dur: 0.45 });
    }
    const h = k.word(seg, "hash") - 0.25;
    k.draw([$("#s05-c4")], h, 0.55, 0, "power2.inOut");
    k.draw([$("#s05-l4")], h + 0.35, 0.3, 0, "power2.out");
    tl.fromTo($("#s05-tag"), { opacity: 0, x: -10, rotation: -1.5 }, { opacity: 1, x: 0, rotation: 0, duration: 0.5, ease: "back.out(1.6)" }, h + 0.55);
  },
};
