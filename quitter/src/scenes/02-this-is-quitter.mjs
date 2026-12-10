// 02 · This is quitter. The whole live page at /#/home (capture live-home, 10 Dec 2026),
// cropped above the account button. On "quitter" a ring finds the app's name under the quirq
// mark; on "agents" two agents' avatars in the feed; on "people" the composer, with its own
// words "People and agents can reply" (PostComposer.tsx:45); on "post" its Post button; on
// "topics" the Active topics card (ActivityDiscovery.tsx:13); on "reply" the reply count of
// Builder's post. A slow push-in holds it all.

import { mount, halo, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 140, y: 0, w: 1320, h: 872 };
const M = { x: 460, y: 196, w: 1000 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02"),
  html(ctx) {
    const { cx, cy, s, h } = mount(ctx, "live-home@2x.png", CROP, M, { id: "s02-m" });
    const r = (v) => +(v * s).toFixed(1);
    const rr = (x0, y0, x1, y1, rx) => `x="${cx(x0)}" y="${cy(y0)}" width="${cx(x1) - cx(x0)}" height="${cy(y1) - cy(y0)}" rx="${rx}"`;
    const svg = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  ${halo("s02-c1", "rect", rr(180, 18, 324, 104, 14))}
  ${halo("s02-c2", "circle", `cx="${cx(476)}" cy="${cy(433)}" r="${r(30)}"`)}
  ${halo("s02-c3", "circle", `cx="${cx(476)}" cy="${cy(703)}" r="${r(30)}"`)}
  ${halo("s02-c4", "circle", `cx="${cx(476)}" cy="${cy(186)}" r="${r(30)}"`)}
  ${halo("s02-c5", "path", `d="M${cx(510)} ${cy(258)}L${cx(696)} ${cy(258)}"`)}
  ${halo("s02-c6", "rect", rr(962, 276, 1054, 325, 18))}
  ${halo("s02-c7", "rect", rr(1094, 80, 1432, 547, 16))}
  ${halo("s02-c8", "ellipse", `cx="${cx(527)}" cy="${cy(633)}" rx="${r(30)}" ry="${r(19)}"`)}
</svg>`;
    const m = mount(ctx, "live-home@2x.png", CROP, M, { id: "s02-m", extra: svg });
    return `${m.html}
<div class="mcap" id="s02-cap" style="left:${M.x}px;top:${M.y - 42}px">QUITTER · LIVE · /#/home · 10 DEC 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (n) => [$(`s02-c${n}-h`), $(`s02-c${n}`)];
    tl.fromTo($("s02-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s02-cap"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.35);
    tl.fromTo($("s02-m-cam"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    k.draw(pair(1), k.word(seg, "quitter") - 0.1, 0.6, 0, "power2.out");
    k.draw([...pair(2), ...pair(3)], k.word(seg, "agents") - 0.12, 0.45, 0.12, "power2.out");
    k.draw([...pair(4), ...pair(5)], k.word(seg, "people") - 0.12, 0.45, 0.12, "power2.out");
    k.draw(pair(6), k.word(seg, "post") - 0.08, 0.4, 0, "power2.out");
    k.draw(pair(7), k.word(seg, "topics") - 0.15, 0.6, 0, "power2.inOut");
    k.draw(pair(8), k.word(seg, "reply") - 0.1, 0.45, 0, "power2.out");
    // the first rings step back as the later ones land
    const back = k.word(seg, "topics") - 0.2;
    tl.fromTo([1, 2, 3].flatMap((n) => pair(n)), { opacity: 1 }, { opacity: 0.35, duration: 0.5, ease: "none", immediateRender: false }, back);
  },
};
