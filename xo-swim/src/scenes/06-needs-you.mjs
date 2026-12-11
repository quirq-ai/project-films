// 06 · Needs you. The decision panel from the LOCAL RUN (FACTS.md) with Details open. On
// "One" a ring finds "1 of 4": one card, the rest wait in the rail (js/decide.js:906-912).
// On "evidence" the camera moves down to the card's own evidence: the exact command and the
// thread's checklist (README.md:8). On "no" two dimension lines measure "Allow once" and
// "Deny": the same size (js/kit.js:13, "no" is as cheap as "yes"; both 271 px wide).

import { mount, withHalo, HALO_CSS } from "./_kit.mjs";

const CROP = { x: 1090, y: 20, w: 510, h: 390 };
const M = { x: 690, y: 214, w: 850 };
const PAN = 262; // page px the camera moves down on "evidence"

export default {
  id: "06",
  css: HALO_CSS("s06") + `
#s06 .callout-label.l { right: 1270px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "needs-you-details@2x.png", CROP, M, { id: "s06-m" });
    const { X, s } = m;
    const Y0 = (y) => Math.round(M.y + (y - CROP.y) * s); // before the pan
    const Y1 = (y) => Math.round(M.y + (y - CROP.y - PAN) * s); // after it
    const one = { cx: X(1272) + 2, cy: Y0(47), rx: Math.round(26 * s) + 7, ry: Math.round(8 * s) + 14 }; // clear of "you"
    const railY = Y0(88); // between the rail and the card
    const cmd = [X(1164), Y1(279), X(1555), Y1(358)];
    const chk = [X(1164), Y1(366), X(1555), Y1(573)];
    const dy = Y1(659);
    const a = [X(1168), X(1354)], d = [X(1365), X(1551)];
    const dim = (x0, x1) => `M${x0} ${dy}L${x1} ${dy}M${x0} ${dy - 9}L${x0} ${dy + 9}M${x1} ${dy - 9}L${x1} ${dy + 9}`;
    const cmdY = Math.round((cmd[1] + cmd[3]) / 2), chkY = Math.round((chk[1] + chk[3]) / 2);
    return `${ctx.fig(5, "NEEDS YOU · LOCAL RUN, MADE-UP DATA")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s06-g1">
  ${withHalo(`<ellipse pathLength="100" id="s06-c1" cx="${one.cx}" cy="${one.cy}" rx="${one.rx}" ry="${one.ry}"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-l1" d="M${one.cx - Math.round(one.rx * 0.6)} ${one.cy + Math.round(one.ry * 0.8)}L${one.cx - one.rx - 24} ${railY}L662 ${railY}"/>`)}
  </g>
  ${withHalo(`<rect pathLength="100" id="s06-c2" x="${cmd[0]}" y="${cmd[1]}" width="${cmd[2] - cmd[0]}" height="${cmd[3] - cmd[1]}" rx="12"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-l2" d="M${cmd[0] - 4} ${cmdY}L662 ${cmdY}"/>`)}
  ${withHalo(`<rect pathLength="100" id="s06-c3" x="${chk[0]}" y="${chk[1]}" width="${chk[2] - chk[0]}" height="${chk[3] - chk[1]}" rx="12"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-l3" d="M${chk[0] - 4} ${chkY}L662 ${chkY}"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-c4" d="${dim(a[0], a[1])}"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-c5" d="${dim(d[0], d[1])}"/>`)}
  ${withHalo(`<path pathLength="100" id="s06-l4" d="M${a[0] - 14} ${dy}L662 ${dy}"/>`)}
</svg>
<div class="callout-label l" id="s06-t1" style="top:${railY - 20}px">one card; the rest wait</div>
<div class="callout-label l" id="s06-t2" style="top:${cmdY - 20}px">the exact command</div>
<div class="callout-label l" id="s06-t3" style="top:${chkY - 20}px">where the thread stands</div>
<div class="callout-label l" id="s06-t4" style="top:${dy - 20}px">the same size</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const pair = (id) => [$(`#${id}h`), $(`#${id}`)];
    tl.fromTo($("#s06-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    // one at a time: 1 of 4
    const one = k.word(seg, "One") - 0.1;
    k.draw(pair("s06-c1"), one, 0.55, 0, "power2.inOut");
    k.draw(pair("s06-l1"), one + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s06-t1"), one + 0.42, { y: 10, dur: 0.45 });
    // down to the evidence
    const ev = k.word(seg, "evidence") - 0.45;
    tl.fromTo([$("#s06-g1"), $("#s06-t1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, ev - 0.1);
    const s = 850 / 510;
    tl.fromTo($("#s06-m-cam"), { y: 0 }, { y: -Math.round(262 * s), duration: 0.85, ease: "power3.inOut" }, ev);
    k.draw(pair("s06-c2"), ev + 0.75, 0.5, 0, "power2.inOut");
    k.draw(pair("s06-l2"), ev + 1.0, 0.3, 0, "power2.out");
    k.rise($("#s06-t2"), ev + 1.1, { y: 10, dur: 0.45 });
    k.draw(pair("s06-c3"), ev + 1.15, 0.5, 0, "power2.inOut");
    k.draw(pair("s06-l3"), ev + 1.4, 0.3, 0, "power2.out");
    k.rise($("#s06-t3"), ev + 1.5, { y: 10, dur: 0.45 });
    // no is as easy as yes: the same size
    const no = k.word(seg, "no") - 0.2;
    k.draw([...pair("s06-c4"), ...pair("s06-c5")], no, 0.5, 0, "power2.out");
    k.draw(pair("s06-l4"), no + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s06-t4"), no + 0.45, { y: 10, dur: 0.45 });
  },
};
