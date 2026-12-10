// 02 · This is XO Labs. A still of the live home page (10 Dec 2026, 1600x1000 at 2x, no
// sign-in): the hero, its line under it and the orbit beside them. On "XO" a box finds the
// intro card's "XO Labs"; on "builds" the camera pushes in on the hero, and the site's own
// line is underlined as the narrator says it: "workspaces for AI agents", "the platform to
// launch", "and manage them" (js/content.js heroSub). The bar after "We build" is the
// site's own CSS rule (.hero-lead::after), not a character.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const CROP = { x: 40, y: 180, w: 3120, h: 1340 };
const M = { x: 187, y: 216, w: 1546 };
// page px (1600x1000), measured on the live page (tools/geom.mjs)
const NAME = [1259, 167, 1409, 199];
const LINES = { workspaces: [153, 547, 354, 567], platform: [339, 574, 511, 594], manage: [38, 601, 181, 621] };
const PUSH = { scale: 1.45, ox: 18, oy: 470 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s02 .cam { transform-origin: ${PUSH.ox}px ${PUSH.oy}px; }
`,
  html(ctx) {
    const f = (v) => v * 2; // page px to file px
    const probe = still(ctx, "h2@2x.png", IMG, CROP, M, { id: "s02-m" });
    const x = (v) => probe.x(f(v)), y = (v) => probe.y(f(v));
    const box = (r, p) => `x="${(x(r[0]) - p).toFixed(1)}" y="${(y(r[1]) - p).toFixed(1)}" width="${(x(r[2]) - x(r[0]) + 2 * p).toFixed(1)}" height="${(y(r[3]) - y(r[1]) + 2 * p).toFixed(1)}" rx="8"`;
    const under = (r) => `d="M${x(r[0])} ${(y(r[3]) + 5).toFixed(1)}H${x(r[2])}"`;
    const two = (tag, attrs, id) => `<${tag} pathLength="100" class="cp halo" id="${id}-h" ${attrs}/><${tag} pathLength="100" class="cp" id="${id}" ${attrs}/>`;
    const svg = `<svg class="callouts" width="${M.w}" height="${probe.h}" viewBox="0 0 ${M.w} ${probe.h}">${two("rect", box(NAME, 9), "s02-c1")}${Object.entries(LINES)
      .map(([k, r]) => two("path", under(r), `s02-u-${k}`))
      .join("")}</svg>`;
    const m = still(ctx, "h2@2x.png", IMG, CROP, M, { id: "s02-m", inner: svg });
    return `${ctx.fig(2, "THE HOME PAGE · LIVE, 10 DEC 2026")}
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    const pair = (id) => [$(id + "-h"), $(id)];
    // the intro card's name, on "XO"; it leaves the frame with the push
    k.draw(pair("s02-c1"), k.word(seg, "XO") - 0.1, 0.6, 0, "power2.out");
    // push in on the hero and its line
    const b = k.word(seg, "builds") - 0.35;
    tl.fromTo($("s02-m-cam"), { scale: 1 }, { scale: 1.45, duration: 1.3, ease: "power2.inOut" }, b);
    tl.fromTo($("s02-m-cam"), { scale: 1.45 }, { scale: 1.5, duration: Math.max(0.2, S + T - b - 1.3), ease: "none", immediateRender: false }, b + 1.3);
    k.draw(pair("s02-u-workspaces"), k.word(seg, "workspaces") - 0.05, 0.7, 0, "power2.out");
    k.draw(pair("s02-u-platform"), k.word(seg, "platform") - 0.05, 0.6, 0, "power2.out");
    k.draw(pair("s02-u-manage"), k.word(seg, "manage") - 0.05, 0.5, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("XO") - 0.1, vol: 0.14 }];
  },
};
