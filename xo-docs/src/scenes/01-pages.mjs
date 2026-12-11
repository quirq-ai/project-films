// 01 · 184 pages. The hook: a live guide page (Space UI Overview, docs.xo.builders, 11 Dec
// 2026, signed out) rises at once while the count runs to 184 on "pages" (the live sitemap).
// The four tabs of the top bar are underlined on "tabs". The page's own intro names both ways
// to run it: http://localhost:5002/space/ is underlined on "machine" and "your deployment's
// Space URL" on "Cloud". The camera settles in the first second and then holds, so the
// underlines stay on their words.

import { mount, OPEN } from "./_kit.mjs";

export default {
  id: "01",
  css: `
#s01 .cap { width: 470px; }
#s01 .cap-line { max-width: 460px; }
`,
  html(ctx) {
    const m = mount(ctx, OPEN.file, OPEN.CROP, OPEN.M, { id: "s01-m" });
    const { X, Y } = m;
    const u = (id, x0, x1, y) => `<path pathLength="100" id="${id}" d="M${X(x0)} ${Y(y)}L${X(x1)} ${Y(y)}"/>`;
    // the four tabs in the capture (1x): Guides, Launchpad, Space API Reference, Research
    const tabs = [[76, 121], [145, 218], [242, 378], [402, 462]].map(([a, b], i) => u(`s01-u${i}`, a, b, 44)).join("");
    // the intro line (1x, baseline 385): the local URL at 334 to 568, the deployment's at 835 to 1025
    const local = u("s01-c1", 334, 568, 393);
    const cloud = u("s01-c2", 835, 1025, 393);
    return `${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${tabs}${local}${cloud}</svg>
${ctx.cap("s01c", { big: "184", unit: "PAGES", title: "Four tabs", line: "the live sitemap, 11 Dec 2026" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.camera($("#s01-m-cam"), S, T, { from: { scale: 1.04, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1, x: 0, y: 0 }, settle: 1.2 });
    k.capBlock("s01c", S);
    k.countUp($("#s01c-big"), S + 0.1, Math.max(0.6, k.word(seg, "pages") - S - 0.1), 0, 184);
    const tabs = k.word(seg, "tabs") - 0.2;
    k.draw([0, 1, 2, 3].map((i) => $("#s01-u" + i)), tabs, 0.45, 0.45, "power2.out");
    k.draw([$("#s01-c1")], k.word(seg, "machine") - 0.15, 0.5, 0, "power2.out");
    k.draw([$("#s01-c2")], k.word(seg, "Cloud") - 0.2, 0.5, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("pages") - 0.05, vol: 0.22 }];
  },
};
