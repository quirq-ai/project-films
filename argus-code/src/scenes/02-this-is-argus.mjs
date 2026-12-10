// 02 · This is Argus. The live site (krishbhimani.github.io/argus, captured 11 Dec 2026): its
// top, the name and the headline, ringed on "Argus". On "shows" the top lifts away and the
// site's own picture of the dashboard rises under it (the maker's screenshot, as the site
// shows it); "actually did" is underlined in the headline on "actually", and the estimated
// cost tile is boxed on "cost". The site's tagline and intro (with their em dashes) stay out
// of both crops.

import { mount } from "./_mount.mjs";

const CA = { x: 80, y: 0, w: 1440, h: 310 };
const MA = { x: 240, y: 300, w: 1440 };
const CB = { x: 338, y: 836, w: 926, h: 379 };
const MB = { x: 460, y: 452, w: 1000 };
// where the top settles: scaled about its top centre, top edge at y 205
const AS = 0.62, AT = 205;
const ax = (cx) => Math.round(960 + (MA.x + (cx - CA.x) - 960) * AS);
const ay = (cy) => Math.round(AT + (cy - CA.y) * AS);

export default {
  id: "02",
  css: `
#s02 .callout-label.r { left: 1520px; }
#s02 .callout-label.up { left: 200px; }
`,
  html(ctx) {
    const a = mount(ctx, "site-tall@2x.png", CA, MA, { id: "s02-a" });
    const b = mount(ctx, "site-tall@2x.png", CB, MB, { id: "s02-b" });
    const logo = { cx: a.X(152), cy: a.Y(28), rx: 62, ry: 24 };
    const ul = { x1: ax(636), x2: ax(964), y: ay(304) };
    const cost = [b.X(667), b.Y(906), b.X(858), b.Y(968)];
    return `${ctx.fig(2, "THE LIVE SITE, 11 DEC 2026 · ITS DASHBOARD PICTURE")}
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s02-c1" cx="${logo.cx}" cy="${logo.cy}" rx="${logo.rx}" ry="${logo.ry}"/>
  <path pathLength="100" id="s02-l1" d="M${logo.cx} ${logo.cy - logo.ry - 4}L${logo.cx} 268"/>
  <path pathLength="100" id="s02-u" d="M${ul.x1} ${ul.y}L${ul.x2} ${ul.y}" style="stroke-width:4"/>
  <rect pathLength="100" id="s02-c3" x="${cost[0]}" y="${cost[1]}" width="${cost[2] - cost[0]}" height="${cost[3] - cost[1]}" rx="8"/>
  <path pathLength="100" id="s02-l3" d="M${Math.round(cost[0] + 26)} ${cost[1] - 4}L${Math.round(cost[0] + 26)} 424L1508 424"/>
</svg>
<div class="callout-label up" id="s02-t1" style="top:226px">krishbhimani.github.io/argus</div>
<div class="callout-label r" id="s02-t3" style="top:404px">and what it cost</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const AS = 0.62, AT = 205, AY0 = 300; // keep in step with the module constants (motion is serialized)
    tl.fromTo($("#s02-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    const t1 = k.word(seg, "Argus") - 0.1;
    k.draw([$("#s02-c1")], t1, 0.6, 0, "power2.inOut");
    k.draw([$("#s02-l1")], t1 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s02-t1"), t1 + 0.5, { y: 10, dur: 0.5 });
    // the top lifts away and the dashboard picture rises under it
    const sh = k.word(seg, "shows") - 0.35;
    tl.to([$("#s02-c1"), $("#s02-l1"), $("#s02-t1")], { opacity: 0, duration: 0.3, ease: "none" }, sh - 0.1);
    tl.fromTo($("#s02-a"), { scale: 1, y: 0, transformOrigin: "50% 0%" }, { scale: AS, y: AT - AY0, duration: 0.9, ease: "power3.inOut", immediateRender: false }, sh);
    tl.fromTo($("#s02-b"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, sh + 0.3);
    tl.fromTo($("#s02-b-cam"), { scale: 1.04, transformOrigin: "40% 40%" }, { scale: 1, duration: Math.max(0.5, S + T - sh), ease: "none" }, sh + 0.3);
    k.draw([$("#s02-u")], k.word(seg, "actually") - 0.1, 0.55, 0, "power2.out");
    const t3 = k.word(seg, "cost") - 0.15;
    k.draw([$("#s02-c3")], t3, 0.6, 0, "power2.inOut");
    k.draw([$("#s02-l3")], t3 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s02-t3"), t3 + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("shows") - 0.35, vol: 0.16 },
      { name: "pencil", at: ctx.word("actually") - 0.1, vol: 0.12 },
    ];
  },
};
