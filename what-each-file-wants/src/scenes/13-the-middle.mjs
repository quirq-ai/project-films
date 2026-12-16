// 13 · Jump to the middle. Every picture of the film as one column, as tall as the room it takes
// (lab/shown/sizes.json, out of film.log). The tall ones are kept whole. The slider jumps to the
// middle; without whole pictures the player would have to go through all the changes before it.
// With them it starts at the last whole one, a few seconds back.

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const { sizes, whole } = JSON.parse(fs.readFileSync(new URL("../../lab/shown/sizes.json", import.meta.url), "utf8"));
const X0 = 112, X1 = 1808, BASE = 742, TALL = 292, TRACK = 792;
const step = (X1 - X0) / sizes.length, peak = Math.max(...whole.map((i) => sizes[i])), sy = TALL / peak;
const mid = Math.floor(sizes.length / 2), last = Math.max(...whole.filter((i) => i <= mid));
const x = (i) => X0 + i * step, xm = +x(mid).toFixed(1);
const time = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

// one picture, one step to the right; the heights in hundreds of bytes
const isWhole = new Set(whole);
let sky = "M0 0", h = 0;
sizes.forEach((b, i) => { const v = isWhole.has(i) ? h : Math.round(b / 100); if (v !== h) sky += `v${v - h}`; sky += "h1"; h = v; });
sky = `${sky}V0z`.replace(/(h1)+/g, (m) => `h${m.length / 2}`);

export default {
  id: "13",
  css: `${folderCss("#s13")}
#s13 .ch { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s13 .sky { fill: color-mix(in oklab, var(--ink) 74%, var(--bg)); }
#s13 .wh { fill: var(--link); } #s13 .ax { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-dasharray: 100 110; }
#s13 .band { position: absolute; left: ${X0}px; width: ${(xm - X0).toFixed(1)}px; top: ${BASE - TALL}px; height: ${TALL}px; background: linear-gradient(90deg, color-mix(in oklab, var(--link) 8%, transparent), color-mix(in oklab, var(--link) 24%, transparent)); }
#s13 .top { position: absolute; top: 344px; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; }
#s13 .top b { font: var(--display-w) 72px/1 var(--display); color: var(--ink); } #s13 .top i { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s13 .key { position: absolute; display: flex; align-items: center; gap: 12px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); white-space: nowrap; } #s13 .key u { width: 8px; height: 22px; background: var(--link); } #s13 .key .s { height: 7px; background: var(--ink); }
#s13 .ph { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s13 .ph line { stroke: var(--ink); stroke-width: 2.6; } #s13 .ph path, #s13 .ph circle { fill: var(--ink); } #s13 .ph circle { stroke: var(--bg); stroke-width: 4; }
#s13 .cnt { position: absolute; right: ${(1920 - xm + 22).toFixed(1)}px; top: 462px; text-align: right; white-space: nowrap; }
#s13 .cnt b { display: block; font: var(--display-w) 96px/1 var(--display); color: var(--link); } #s13 .cnt i { display: block; margin-top: 4px; font: italic var(--serif-w) 31px/1.12 var(--serif); color: var(--ink); }
#s13 .cn2 { position: absolute; left: ${(xm - 240).toFixed(1)}px; width: 480px; top: 338px; text-align: center; white-space: nowrap; }
#s13 .cn2 b { display: block; font: var(--display-w) 64px/1 var(--display); color: var(--link); } #s13 .cn2 i { display: block; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink); }
#s13 .tr { position: absolute; left: ${X0}px; width: ${X1 - X0}px; top: ${TRACK - 4}px; height: 8px; border-radius: 4px; background: color-mix(in oklab, var(--ink) 20%, var(--bg)); } #s13 .pl { background: var(--ink); transform-origin: 0 50%; width: ${(xm - X0).toFixed(1)}px; }
#s13 .tm { position: absolute; top: ${TRACK + 22}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s13 .sm { position: absolute; top: 862px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const bars = whole.map((i) => `<rect class="wh" x="${(x(i) - 1.7).toFixed(1)}" y="${(BASE - sizes[i] * sy).toFixed(1)}" width="3.8" height="${(sizes[i] * sy).toFixed(1)}"/>`).join("");
    return `${ctx.fig(9, "EVERY PICTURE OF THIS FILM, AND THE ROOM IT TAKES")}${folderHtml("13", { on: ["film"] })}
<div class="band" id="s13-band"></div>
<svg class="ch" viewBox="0 0 1920 1080"><g id="s13-sky"><path class="sky" transform="translate(${X0} ${BASE}) scale(${step.toFixed(6)} ${(-sy * 100).toFixed(6)})" d="${sky}"/></g><g id="s13-wh">${bars}</g><path class="ax" id="s13-ax" pathLength="100" d="M${X0} ${BASE}H${X1}"/></svg>
<div class="top" id="s13-more" style="left:${X0}px"><b>${N.kinds.bigger}%</b><i>bigger, to keep some of them whole</i></div>
<div class="key" id="s13-k1" style="right:${1920 - X1}px;top:350px"><u></u>${N.kinds.whole} KEPT WHOLE</div><div class="key" id="s13-k2" style="right:${1920 - X1}px;top:386px"><u class="s"></u>${com(sizes.length - whole.length)} KEPT AS CHANGES</div>
<div class="cnt" id="s13-c1" data-keep="${(100 * (1 - (mid - last) / mid)).toFixed(2)}"><b id="s13-n1">${com(mid)}</b><i>pictures to go through first</i></div>
<div class="cn2" id="s13-c2"><b>${com(mid - last)}</b><i>from the last whole one</i></div>
<div class="tr" id="s13-tr"></div><div class="tr pl" id="s13-pl"></div>
<svg class="ph" viewBox="0 0 1920 1080"><g id="s13-ph"><line x1="${xm}" y1="452" x2="${xm}" y2="${TRACK}"/><path d="M${xm - 12} 440h24l-12 17z"/><circle cx="${xm}" cy="${TRACK}" r="14"/></g></svg>
<div class="tm" id="s13-t0" style="left:${X0}px">0:00</div><div class="tm" id="s13-t1" style="left:${xm - 60}px;width:120px;text-align:center">${time(mid / 30)}</div><div class="tm" id="s13-t2" style="right:${1920 - X1}px">${time(sizes.length / 30)}</div>
<div class="sm" id="s13-s1" style="left:${X0}px">TRY IT: DRAG THE SLIDER UNDER THIS FILM</div><div class="sm" id="s13-s2" style="right:${1920 - X1}px">${N.cut}</div>`;
  },
  motion: withFolder("13", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const hide = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    const num = (s) => Number(s.replace(/,/g, ""));
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // every picture, and the slider under it
    k.draw([$("#s13-ax")], S + 0.05, 0.8, 0);
    tl.fromTo($("#s13-sky"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power1.inOut" }, S + 0.1);
    show([$("#s13-tr"), $("#s13-t0"), $("#s13-t2"), $("#s13-s2"), $("#s13-k2")], S + 0.3, 0.4);
    const start = 112, go = $("#s13-ph").querySelector("line").x1.baseVal.value - start;
    tl.fromTo($("#s13-ph"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.4);
    // a little bigger: some are whole
    const bars = $$("#s13-wh rect"), stand = { transformOrigin: "50% 100%" };
    tl.fromTo(bars, { scaleY: 0, ...stand }, { scaleY: 1, ...stand, duration: 0.45, ease: "power2.out", stagger: 0.022 }, w("made") - 0.1);
    show($("#s13-k1"), w("little") - 0.1);
    k.rise($("#s13-more"), w("little") - 0.1, { y: 10, dur: 0.4 });
    // jump
    tl.fromTo($("#s13-ph"), { x: -go }, { x: 0, duration: 0.5, ease: "power3.inOut" }, w("jump") - 0.05);
    tl.fromTo($("#s13-pl"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.inOut" }, w("jump") - 0.05);
    show($("#s13-t1"), w("middle") - 0.1, 0.25);
    show($("#s13-s1"), w("middle") + 0.1, 0.35);
    // if every picture were only changes
    const only = w("only") - 0.1;
    tl.fromTo(bars, { scaleY: 1 }, { scaleY: 0.015, duration: 0.5, ease: "power2.in", stagger: 0.014, immediateRender: false }, only);
    hide([$("#s13-more"), $("#s13-k1")], only);
    // from the beginning
    const b = w("start") - 0.1;
    tl.fromTo($("#s13-band"), { opacity: 1, clipPath: "inset(0 100% 0 0%)" }, { opacity: 1, clipPath: "inset(0 0% 0 0%)", duration: 1.25, ease: "none" }, b);
    show($("#s13-c1"), b, 0.2);
    k.countUp($("#s13-n1"), b, 1.25, 0, num($("#s13-n1").textContent));
    // every few seconds, one is kept whole
    const r = w("every", 1) - 0.1;
    tl.fromTo(bars, { scaleY: 0.015 }, { scaleY: 1, duration: 0.45, ease: "power2.out", stagger: 0.028, immediateRender: false }, r);
    tl.fromTo([$("#s13-more"), $("#s13-k1")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, r + 0.3);
    const o = w("one") - 0.05;
    tl.fromTo($("#s13-band"), { clipPath: "inset(0 0% 0 0%)" }, { clipPath: `inset(0 0% 0 ${$("#s13-c1").dataset.keep}%)`, duration: 0.55, ease: "power3.inOut", immediateRender: false }, o);
    hide($("#s13-c1"), o, 0.2);
    k.rise($("#s13-c2"), o, { y: 10, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "whoosh", at: ctx.word("jump") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("middle"), vol: 0.2 },
      { name: "keys", at: ctx.word("start"), vol: 0.2 },
      { name: "seal", at: ctx.word("whole"), vol: 0.2 },
    ];
  },
};
