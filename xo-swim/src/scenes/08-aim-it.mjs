// 08 · Aim it. The Workspace in the light theme from the LOCAL RUN (FACTS.md): three stills
// of one composer. Empty ("Ask anything across your projects…", js/app.js:1390); then, as the
// keys sound, "Add a gift card page @" with the project list the @ opens, each project
// "1 working" or "quiet" (js/app.js:1373-1384), ringed on "aim"; on "sign" the pick,
// "@kite-shop", and the target line "New work for kite-shop" (js/app.js:1362), picked with
// Tab or Enter (js/app.js:1406-1419). Above it, the timeline's own "Routed to" receipts.

import { mount } from "./_kit.mjs";

const CROP = { x: 548, y: 500, w: 760, h: 495 };
const M = { x: 470, y: 214, w: 1000 };

export default {
  id: "08",
  css: `
#s08 .im1, #s08 .im2 { opacity: 0; }
#s08 .callout-label.l { right: 1490px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, ["workspace-light@2x.png", "compose-at@2x.png", "compose-aimed@2x.png"], CROP, M, { id: "s08-m" });
    const { X, Y } = m;
    const at = [X(580), Y(738), X(846), Y(888)];
    const atY = Math.round((at[1] + at[3]) / 2);
    const nw = [X(636), X(777), Y(966)];
    return `${ctx.fig(7, "WORKSPACE, LIGHT THEME · LOCAL RUN, MADE-UP DATA")}
<div class="rig" id="s08-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s08-g1">
  <rect pathLength="100" id="s08-c1" x="${at[0]}" y="${at[1]}" width="${at[2] - at[0]}" height="${at[3] - at[1]}" rx="14"/>
  <path pathLength="100" id="s08-l1" d="M${at[0] - 4} ${atY}L442 ${atY}"/>
  </g>
  <path pathLength="100" id="s08-c2" d="M${nw[0]} ${nw[2]}L${nw[1]} ${nw[2]}"/>
  <path pathLength="100" id="s08-l2" d="M${nw[0] - 6} ${nw[2]}L442 ${nw[2]}"/>
</svg>
<div class="callout-label l" id="s08-t1" style="top:${atY - 20}px">each project, busy or quiet</div>
<div class="callout-label l" id="s08-t2" style="top:${nw[2] - 20}px">Tab or Enter picks it</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s08-rig"), { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    // typed, and the @ opens the project list
    const typed = k.word(seg, "here") - 0.35;
    tl.fromTo($("#s08-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, typed);
    const aim = k.word(seg, "aim") - 0.15;
    k.draw([$("#s08-c1")], aim, 0.5, 0, "power2.inOut");
    k.draw([$("#s08-l1")], aim + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s08-t1"), aim + 0.4, { y: 10, dur: 0.45 });
    // picked: new work for kite-shop
    const pick = k.word(seg, "sign") - 0.35;
    tl.fromTo($("#s08-m .im2"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, pick);
    tl.fromTo([$("#s08-g1"), $("#s08-t1")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, pick);
    k.draw([$("#s08-c2")], pick + 0.3, 0.4, 0, "power2.out");
    k.draw([$("#s08-l2")], pick + 0.5, 0.3, 0, "power2.out");
    k.rise($("#s08-t2"), pick + 0.6, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("here") - 0.9, vol: 0.16 }];
  },
};
