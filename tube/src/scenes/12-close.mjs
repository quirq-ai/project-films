// 12 · Close. Dawn returns over a ghost of the home page from the open (home-tall, a live
// capture of 10 Dec 2026). The open's count returns on "Forty-one"; "a page", "a player" and
// "a link" land on their words, then leave as the name draws itself on "qtube": the site's own
// mark, the q tile followed by "tube" (its header and footer since the rename), outlined, then
// filled. The site's heading returns under it, then the address, and the maker's credit settles
// under them (Made by QuirqAI with the q mark: the channel the site names on every watch page
// and in its footer). Then stillness while the music resolves.

import { still } from "./_kit.mjs";

const FULL = { x: 0, y: 0, w: 1600, h: 1000 };
const TXW = 424; // the width of "tube" as set below, so the mark centres
const QPATH = "M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z";
const M = { x: 448, y: 224, w: 1024 };

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; inset: 0; }
#s12 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s12 .ghost .mount::before, #s12 .ghost .mount::after { display: none; }
#s12 .n41 { position: absolute; left: 0; right: 0; top: 250px; text-align: center; white-space: nowrap; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--link); }
#s12 .n41 b { font: var(--display-w) 150px/1 var(--display); letter-spacing: 0; color: var(--ink); margin-right: 22px; vertical-align: -30px; }
#s12 .three { position: absolute; left: 0; right: 0; top: 470px; display: flex; justify-content: center; gap: 64px; }
#s12 .three span { font: italic var(--serif-w) 44px/1 var(--serif); color: var(--ink2); }
#s12 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; display: flex; justify-content: center; align-items: center; gap: 30px; visibility: hidden; }
#s12 .wm svg { overflow: visible; flex: none; }
#s12 .wm .tl { width: 196px; height: 196px; }
#s12 .wm .tl .tile { fill: var(--link); stroke: var(--link); stroke-width: 1.2; }
#s12 .wm .tl .q { fill: var(--bg); stroke: var(--link); stroke-width: 3; }
#s12 .wm .tx { width: ${TXW}px; height: 300px; }
#s12 .wm text { font-family: var(--display); font-style: italic; font-weight: var(--display-w); font-size: 270px; fill: var(--link); stroke: var(--link); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s12 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = still(ctx, "home-tall@2x.png", FULL, M, { id: "s12-g", size: [1600, 1800] });
    // a play mark: the address of a place to watch
    const play = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M10 8.2v7.6l6-3.8z"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${m.html}</div>
<div class="n41" id="s12-41"><b>41</b>FILMS</div>
<div class="three" id="s12-three"><span id="s12-a">a page</span><span id="s12-b">a player</span><span id="s12-c">a link</span></div>
<div class="wm" id="s12-wm"><svg class="tl" viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" pathLength="100" width="64" height="64" rx="14"/><path class="q" pathLength="100" transform="translate(15,9) scale(0.34)" d="${QPATH}"/></svg><svg class="tx" viewBox="0 0 ${TXW} 300"><text x="0" y="222" data-layout-allow-overlap>tube</text></svg></div>
<div class="tag" id="s12-tag">Films about what quirq builds.</div>
<div class="url" id="s12-url">${play}tube.quirq.dev</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="${QPATH}"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    // the open's home page returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the count, and what each film has
    k.rise($("#s12-41"), W("Forty-one") - 0.15, { y: 14, dur: 0.6 });
    k.rise($("#s12-a"), W("page") - 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s12-b"), W("player") - 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s12-c"), W("link") - 0.1, { y: 10, dur: 0.45 });
    const q = W("qtube.");
    // they cross-fade with the name as it starts to draw (the overlap is that crossfade)
    tl.fromTo([$("#s12-41"), $("#s12-three")], { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, q - 0.5);
    // the ghost steps back once the name arrives, and leaves with the address
    tl.fromTo($("#s12-ghost"), { opacity: 0.1 }, { opacity: 0.045, duration: 1.0, ease: "power1.inOut", immediateRender: false }, q - 0.4);
    tl.fromTo($("#s12-ghost"), { opacity: 0.045 }, { opacity: 0, duration: 0.9, ease: "power1.in", immediateRender: false }, q + 0.55);
    // the name: the q tile and "tube" drawn, then filled; the site's heading, the address, the maker
    const tile = $("#s12-wm .tile"), qq = $("#s12-wm .q"), text = $("#s12-wm text");
    tl.set($("#s12-wm"), { visibility: "visible" }, q - 0.42);
    tl.fromTo([tile, qq], { strokeDasharray: "100 100", strokeDashoffset: 100, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, q - 0.4);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.25);
    tl.fromTo([tile, qq], { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.6, ease: "power1.inOut", immediateRender: false }, q + 0.45);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    k.rise($("#s12-tag"), q + 0.6, { y: 14, dur: 0.8 });
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, q + 0.9);
    const end = seg.vo ? seg.voStart + seg.vo.duration : S + T - 3;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("qtube.") - 0.35, vol: 0.14 }, { name: "seal", at: ctx.word("qtube.") + 0.85, vol: 0.2 }];
  },
};
