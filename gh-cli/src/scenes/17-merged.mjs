// 17 · Merged, from a phone. One press; GitHub lays the last piece of rail; your wagons roll onto
// the main line, and the long-legged heron goes into the empty page that has waited since frame 2.
// The gh sign goes pale and its counter stands where it stood.

import { worldCss, world, heronArt, wagon, notice, remark, phone, bookHeron, EASEL, NOTICE, PHONE } from "./_world.mjs";

export default {
  id: "17",
  css: `${worldCss("#s17", { show: ["ghsign", "gitsign", "branch", "bufferr", "join", "joinacc"] })}
#s17 .in { font: italic 400 34px/1 Newsreader, serif; }
#s17 .still { font: italic 400 30px/1 Newsreader, serif; }
`,
  html(ctx) {
    const p = `pathLength="100"`, mono = `font-family="JetBrains Mono, monospace"`, { x, y } = NOTICE;
    const over = `${heronArt({ ...EASEL, leg: 238, id: "s17-art", bold: 1.45 })}
${notice("s17-no", { leg: 238 })}<g id="s17-done"><rect x="${x + 162}" y="${y + 231}" width="95.200" height="30" rx="15" fill="var(--link)" stroke="none"/><text x="${x + 174}" y="${y + 251.5}" ${mono} font-size="16" font-weight="600" letter-spacing="2" style="fill: var(--surface)">MERGED</text></g>${remark("s17-re")}
<g id="s17-m1" transform="translate(1066 815)">${wagon("s17-w1")}</g><g id="s17-m2" transform="translate(928 815)">${wagon("s17-w2", { leg: 238 })}</g>
<g id="s17-fly">${heronArt({ x: -52, y: -69.35, w: 104, leg: 238, id: "s17-fl", bold: 1.7 })}</g><g id="s17-bk">${bookHeron("s17-bh", 238)}</g>`;
    return `${ctx.fig(13, "INTO THE GUIDE")}
${world(ctx, "s17", over)}
${phone(ctx, "s17-ph", { leg: 238, after: "MERGED", button: "MERGE" })}
<svg class="ov" viewBox="0 0 1920 1080" data-layout-allow-overlap><rect class="a pen" ${p} id="s17-press" x="${PHONE.x + 15}" y="${PHONE.y + 270}" width="154" height="62" rx="16" stroke-width="4"/>
<circle class="a pen" ${p} id="s17-six" cx="1822.500" cy="118.500" r="30" stroke-width="3.4"/><text class="li still" id="s17-st6" x="1778" y="129" text-anchor="end">still</text></svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25, to = 0) => tl.fromTo(e, { opacity: 1 }, { opacity: to, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    const ph = $("#s17-ph");
    tl.fromTo(ph, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.08);
    tl.fromTo(ph, { y: 46 }, { y: 0, duration: 0.55, ease: "power3.out" }, S + 0.08);
    // one press
    const at = w("merge") - 0.05;
    tl.fromTo($("#s17-ph-bt"), { scale: 1, svgOrigin: "604 725" }, { scale: 0.93, duration: 0.1, ease: "power2.in", yoyo: true, repeat: 1 }, at);
    k.draw([$("#s17-press")], at + 0.08, 0.5, 0);
    off($("#s17-press"), w("GitHub") + 0.3, 0.3);
    off($("#s17-no-st"), w("GitHub") - 0.1, 0.12);
    tl.fromTo($("#s17-done"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, w("GitHub") - 0.02);
    tl.fromTo($("#s17-done"), { scale: 0.7, svgOrigin: "1485 640" }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, w("GitHub") - 0.02);
    off($("#s17-ph-st"), w("GitHub") - 0.1, 0.12);
    tl.fromTo($("#s17-ph-af"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, w("GitHub") - 0.02);
    off($("#s17-ph-bt"), w("GitHub") + 0.3, 0.35, 0.3);
    // the last piece of rail
    off($(".K-bufferr"), w("joins") - 0.15, 0.2);
    k.draw($$(".K-join path"), w("joins") - 0.1, 0.5, 0.3);
    k.draw($$(".K-joinacc path"), w("joins") - 0.05, 0.6, 0.1);
    // the wagons roll onto the main line, and the guide moves up for them
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const y = (x) => 815 + 34 * sm(1130, 1234, x);
    const roll = (e, id, x, x0) => {
      const tilt = (Math.atan2(y(x + 38) - y(x - 38), 76) * 180) / Math.PI;
      e.setAttribute("transform", `translate(${x.toFixed(2)} ${((y(x + 38) + y(x - 38)) / 2).toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      [0, 1].forEach((i) => $(`#${id}-w${i}`).setAttribute("transform", `translate(${i ? 38 : -38} -14) rotate(${((((x - x0) / 14) * 180) / Math.PI) % 360})`));
    };
    const go = w("your", 1) - 0.05, o = { p: 0 }, guide = [$(".K-truck"), $(".K-book"), $(".K-wren"), $(".K-gap"), $("#s17-bk")];
    tl.fromTo(o, { p: 0 }, { p: 1, duration: 1.75, ease: "power2.inOut", onUpdate: () => { roll($("#s17-m1"), "s17-w1", 1066 + 344 * o.p, 1066); roll($("#s17-m2"), "s17-w2", 928 + 344 * o.p, 928); } }, go);
    tl.fromTo(guide, { x: 0 }, { x: 173, duration: 1.75, ease: "power2.inOut" }, go);
    off($(".K-joinacc"), go + 1.75, 0.4);
    // the heron goes into the guide
    const up = w("heron") - 0.1, land = w("guide") - 0.1, fly = $("#s17-fly"), f = { p: 0 };
    const X0 = 1272, Y0 = 849 - 182.7 + 69.35, X1 = 1462.5 + 173, Y1 = 757.667; // the empty page: BOOK in world-geo.mjs
    tl.fromTo(fly, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, up);
    off($("#s17-w2-art"), up, 0.02);
    tl.fromTo(f, { p: 0 }, { p: 1, duration: land - up, ease: "power2.inOut", onUpdate: () => {
      const q = f.p, s = 1 + (61 / 104 - 1) * q + 0.28 * Math.sin(Math.PI * q);
      fly.setAttribute("transform", `translate(${(X0 + (X1 - X0) * q).toFixed(1)} ${(Y0 + (Y1 - Y0) * q - 92 * Math.sin(Math.PI * q)).toFixed(1)}) scale(${s.toFixed(3)})`);
    } }, up);
    k.fade($("#s17-bk"), land - 0.02, 0.03);
    off(fly, land + 0.02, 0.03); off($(".K-gap"), land, 0.1);
    // gh had no part in it
    off($(".K-ghsign"), w("gh") - 0.1, 0.4, 0.22);
    k.draw([$("#s17-six")], w("no") - 0.1, 0.6, 0);
    k.rise($("#s17-st6"), w("part") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("merge"), vol: 0.22 },
      { name: "lock", at: ctx.word("joins"), vol: 0.22 },
      { name: "whoosh", at: ctx.word("your", 1) + 0.3, vol: 0.12 },
      { name: "page", at: ctx.word("heron") + 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("guide"), vol: 0.22 },
    ];
  },
};
