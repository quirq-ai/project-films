// 01 · Which compression is best? The question among eight familiar endings, and one of them is
// strong: .mp4. Then this film itself: one of its pictures, which turns out to be one cell in a
// wall of them, and on "coloured dots" a piece of it as the dots it is made of. The file we made is
// a sheet as big as the wall that shrinks to its true size beside it, by area. The pictures and the
// dots come out of the film (lab/shots.py), and so do the numbers.

import fs from "node:fs";
import { withFolder } from "./_folder.mjs";
import { N, com, MB } from "./_numbers.mjs";

const CUT = JSON.parse(fs.readFileSync(new URL("../../lab/shown/cut.json", import.meta.url), "utf8"));
const ENDS = [".zip", ".jpg", ".png", ".mp4", ".gif", ".mp3", ".webm", ".7z"], OURS = 3;
const CH = { w: 193, h: 96, gap: (1700 - 8 * 193) / 7, y: 692 };
// the wall: 12 x 12 pictures of 96 x 54, 2 apart
const WALL = { x: 626, y: 200, w: 1174, h: 670 }, ONE = { x: 5 * 98, y: 2 * 56, w: 96, h: 54 };
const eye = { x: WALL.x + ONE.x + (476 / 1920) * ONE.w, y: WALL.y + ONE.y + (545 / 1080) * ONE.h };
const LOOK = { x: 1440, y: 570, r: 200 };
// the file, to scale: the wall stands for every picture as dots
const side = Math.sqrt(N.film.times), PATCH = { w: WALL.w / side, h: WALL.h / side, x: 26, y: 488 };
const GB = ((CUT.pictures * 6220800) / 1e9).toFixed(1);
// the two lines from the place in the picture to the glass, where they touch it
const d = Math.hypot(LOOK.x - eye.x, LOOK.y - eye.y), a0 = Math.atan2(LOOK.y - eye.y, LOOK.x - eye.x), da = Math.acos(LOOK.r / d);
const touch = (s) => `${(LOOK.x - LOOK.r * Math.cos(a0 + s * da)).toFixed(1)} ${(LOOK.y - LOOK.r * Math.sin(a0 + s * da)).toFixed(1)}`;

export default {
  id: "01",
  css: `
#s01 .q { position: absolute; left: 110px; top: 214px; transform-origin: 0 0; font: var(--display-w) 196px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .q span { display: inline-block; }
#s01 .ch { position: absolute; top: ${CH.y}px; width: ${CH.w}px; height: ${CH.h}px; box-sizing: border-box; border: 2.2px solid color-mix(in oklab, var(--ink) 62%, var(--bg)); border-radius: 14px; background: var(--surface); font: 500 42px/${CH.h - 6}px "JetBrains Mono", monospace; text-align: center; color: var(--ink); transform-origin: 0 0; }
#s01 .ch .lit { position: absolute; inset: -2.2px; border-radius: 14px; background: var(--link); color: var(--surface); line-height: ${CH.h - 2}px; }
#s01 .wall { position: absolute; left: ${WALL.x}px; top: ${WALL.y}px; width: ${WALL.w}px; height: ${WALL.h}px; overflow: hidden; background: var(--ink); }
#s01 .wz { position: absolute; left: 0; top: 0; width: ${WALL.w}px; height: ${WALL.h}px; transform-origin: 0 0; } #s01 .wz img { position: absolute; display: block; }
#s01 .edge { position: absolute; left: ${WALL.x}px; top: ${WALL.y}px; width: ${WALL.w}px; height: ${WALL.h}px; box-sizing: border-box; border: 2px solid var(--ink); }
#s01 .patch, #s01 .halo { position: absolute; left: ${PATCH.x}px; top: ${PATCH.y}px; width: ${PATCH.w.toFixed(2)}px; height: ${PATCH.h.toFixed(2)}px; background: var(--link); } #s01 .halo { background: var(--surface); box-shadow: 0 0 0 9px var(--surface); }
#s01 .n { position: absolute; left: 110px; white-space: nowrap; font: var(--display-w) 142px/1 var(--display); color: var(--ink); } #s01 .n.b { font-size: 92px; color: var(--link); } #s01 .n.c { font-size: 108px; }
#s01 .i { position: absolute; left: 112px; white-space: nowrap; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); }
#s01 .m { position: absolute; left: 114px; white-space: nowrap; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink2); }
#s01 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } #s01 .ov path { stroke-dasharray: 100 110; }
#s01 .look { position: absolute; left: ${LOOK.x - LOOK.r}px; top: ${LOOK.y - LOOK.r}px; width: ${2 * LOOK.r}px; height: ${2 * LOOK.r}px; box-sizing: border-box; border: 4px solid var(--link); border-radius: 50%; overflow: hidden; background: var(--surface); box-shadow: 0 22px 44px -20px rgba(28,27,24,.6); } #s01 .look img { position: absolute; left: -24px; top: -24px; width: 440px; height: 440px; }
#s01 .ft { position: absolute; left: ${WALL.x}px; top: 878px; white-space: nowrap; font: 500 14.5px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); }
`,
  html(ctx) {
    const p = `pathLength="100"`, py = WALL.y + PATCH.y + PATCH.h / 2;
    return `<div class="q" id="s01-q"><span class="qw">Which</span> <span class="qw">compression</span><br><span class="qw" data-layout-allow-overlap>is</span> <span class="qw" data-layout-allow-overlap>best?</span></div>
${ENDS.map((e, i) => `<div class="ch" id="s01-c${i}" style="left:${(110 + i * (CH.w + CH.gap)).toFixed(1)}px">${e}${i === OURS ? `<span class="lit" id="s01-lit">${e}</span>` : ""}</div>`).join("")}
<div class="wall" id="s01-wall"><div class="wz" id="s01-wz"><img src="${ctx.capture("wall.jpg")}" style="left:0;top:0;width:${WALL.w}px;height:${WALL.h}px" alt=""><img src="${ctx.capture("wall-one.jpg")}" style="left:${ONE.x}px;top:${ONE.y}px;width:${ONE.w}px;height:${ONE.h}px" alt=""></div><div class="halo" id="s01-halo"></div><div class="patch" id="s01-patch"></div></div>
<div class="edge" id="s01-edge"></div>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s01-l1" stroke-width="2" d="M${eye.x.toFixed(1)} ${eye.y.toFixed(1)}L${touch(1)}"/><path ${p} id="s01-l2" stroke-width="2" d="M${eye.x.toFixed(1)} ${eye.y.toFixed(1)}L${touch(-1)}"/><path ${p} id="s01-go" d="M500 ${py.toFixed(1)}H${WALL.x + PATCH.x - 18}m-16 -11l16 11l-16 11"/></svg>
<div class="look" id="s01-look"><img src="${ctx.capture("wall-dots.png")}" alt=""></div>
<div class="n" id="s01-gb" style="top:366px">${GB} GB</div>
<div class="i" id="s01-of" data-layout-allow-overlap style="top:516px">of coloured dots</div>
<div class="m" id="s01-m0" style="top:572px">${com(CUT.pictures)} PICTURES</div><div class="m" id="s01-m1" style="top:599px">x 1920 x 1080 DOTS</div><div class="m" id="s01-m2" style="top:626px">x 3 BYTES A DOT</div>
<div class="n b" id="s01-mb" style="left:282px;top:663px">${MB(N.film.bytes)} MB</div>
<div class="n c" id="s01-ti" style="top:770px">${N.film.times}</div><div class="i" id="s01-sm" style="left:256px;top:832px">times smaller</div>
<div class="ft" id="s01-ft">ONE PICTURE IN ${Math.round(CUT.pictures / 144)}. THE FILE IS TO SCALE, BY AREA. ${N.cut}.</div>`;
  },
  motion: withFolder("01", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const gone = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    F.dots();
    // the question, and eight endings everybody has met
    const ch = $$(".ch"), qw = $$(".qw");
    ch.forEach((c, i) => tl.fromTo(c, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, S + 0.04 + i * 0.07));
    [["Which", 0], ["compression", 0], ["is", 0], ["best", 0]].forEach(([x], i) => k.rise(qw[i], w(x) - 0.12, { y: 34, dur: 0.45 }));
    // a strong one
    show($("#s01-lit"), w("strong") - 0.08, 0.14);
    tl.fromTo(ch[3], { scale: 1 }, { scale: 1.08, duration: 0.16, ease: "power2.out", immediateRender: false }, w("strong") - 0.08);
    tl.fromTo(ch[3], { scale: 1.08 }, { scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, w("strong") + 0.1);
    ch.forEach((c, i) => { if (i !== 3) { tl.fromTo(c, { opacity: 1 }, { opacity: 0.3, duration: 0.3, ease: "none", immediateRender: false }, w("strong")); tl.fromTo(c, { opacity: 0.3 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("This") - 0.3); } });
    // this film: one picture of it, then all of them
    const go = w("This") - 0.25, left = parseFloat(ch[3].style.left);
    tl.fromTo($("#s01-q"), { scale: 1 }, { scale: 0.327, duration: 0.65, ease: "power3.inOut", immediateRender: false }, go);
    tl.fromTo(ch[3], { x: 0, y: 0, scale: 1 }, { x: 110 - left, y: -22, scale: 0.76, duration: 0.65, ease: "power3.inOut", immediateRender: false }, go);
    const W = 1174, H = 670, s = 670 / 54, ox = (W - 96 * s) / 2 - 490 * s, oy = -112 * s;
    tl.fromTo([$("#s01-wall"), $("#s01-edge")], { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }, go + 0.2);
    // a slow, steady zoom: the same share smaller in every picture, with a soft start and a soft
    // stop, so that no black line between two pictures crosses the window in a single frame
    const ramp = 0.2, soft = (t) => (t < ramp ? (t * t) / (2 * ramp * (1 - ramp)) : t > 1 - ramp ? 1 - ((1 - t) * (1 - t)) / (2 * ramp * (1 - ramp)) : (t - ramp / 2) / (1 - ramp));
    const zoom = (t) => (s - Math.pow(s, 1 - soft(t))) / (s - 1);
    tl.fromTo($("#s01-wz"), { x: ox, y: oy, scale: s }, { x: 0, y: 0, scale: 1, duration: 2.85, ease: zoom }, w("film") + 0.1);
    const gb = $("#s01-gb"), total = parseFloat(gb.textContent);
    show(gb, w("more") - 0.1, 0.25);
    k.countUp(gb, w("more") - 0.1, 1.5, 0, total, (v) => `${v.toFixed(1)} GB`);
    ["#s01-m0", "#s01-m1", "#s01-m2"].forEach((e, i) => show($(e), w("thirty-five") + 0.15 + i * 0.2));
    show($("#s01-ft"), w("gigabytes"), 0.3);
    // coloured dots
    k.rise($("#s01-of"), w("coloured") - 0.15, { y: 10, dur: 0.4 });
    k.draw([$("#s01-l1"), $("#s01-l2")], w("coloured") - 0.1, 0.3, 0);
    tl.fromTo($("#s01-look"), { opacity: 0, scale: 0.1 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, w("coloured"));
    gone([$("#s01-look"), $("#s01-l1"), $("#s01-l2")], w("hundreds") - 0.35, 0.25);
    // the file we made: as big as the wall, and then its real size
    const patch = $("#s01-patch"), pw = parseFloat(getComputedStyle(patch).width), ph = parseFloat(getComputedStyle(patch).height);
    const from = { scaleX: W / pw, scaleY: H / ph, x: W / 2 - 26 - pw / 2, y: H / 2 - 488 - ph / 2 };
    tl.fromTo(patch, { ...from, opacity: 0 }, { ...from, opacity: 0.5, duration: 0.3, ease: "none" }, w("file") - 0.15);
    tl.fromTo(patch, { ...from, opacity: 0.5 }, { scaleX: 1, scaleY: 1, x: 0, y: 0, opacity: 1, duration: 1.0, ease: "power3.inOut", immediateRender: false }, w("made") + 0.05);
    show($("#s01-halo"), w("made") + 0.9, 0.15);
    k.rise($("#s01-mb"), w("made") - 0.1, { y: 14, dur: 0.45 });
    show($("#s01-ti"), w("hundreds") - 0.1, 0.2);
    k.countUp($("#s01-ti"), w("hundreds") - 0.1, 0.8, 1, Number($("#s01-ti").textContent));
    show($("#s01-sm"), w("times") - 0.35, 0.3);
    k.draw([$("#s01-go")], w("times") - 0.05, 0.45, 0);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("strong"), vol: 0.22 },
      { name: "whoosh", at: ctx.word("began"), vol: 0.2 },
      { name: "keys", at: ctx.word("thirty-five"), vol: 0.14 },
      { name: "tick", at: ctx.word("coloured"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("made") + 0.2, vol: 0.16 },
      { name: "seal", at: ctx.word("times"), vol: 0.22 },
    ];
  },
};
