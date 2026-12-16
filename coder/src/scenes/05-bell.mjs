// 05 · A bell that is allowed to fail. The camera goes into the house: the shutters of the
// workers' hall roll up on three workers, nodding. The bell rings and they wake; the bell breaks,
// and on their own clock, half a turn of the dial, they look anyway.

import { worldCss, world, hands, at, HOUSE, SHUT, VAULT, GROUND, YOU, PLOT, WORKERS } from "./_world.mjs";

const SHOW = [...GROUND, ...WORKERS, ...HOUSE, ...SHUT, ...VAULT, ...YOU, ...PLOT, "r1", "r2", "r3", "r3p", "r3e", "n-program", "n-database", "n-you", "n-box"];

export default {
  id: "05",
  css: `${worldCss("#s05", SHOW)}
#s05 .wire { color: var(--link); }
#s05 .big { position: absolute; left: 836px; top: 196px; display: flex; align-items: flex-end; gap: 26px; white-space: nowrap; }
#s05 .big b { font: var(--display-w) 196px/1 var(--display); color: var(--ink); }
#s05 .big span { padding-bottom: 34px; }
#s05 .big i { display: block; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s05 .big u { display: block; text-decoration: none; margin-top: 10px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s05 .big2 b { color: var(--link); }
#s05 .ps { position: absolute; right: 1372px; top: 306px; text-align: right; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(8, 59, 40);
    const over = `
<g class="hands">${hands("s05", h, m)}</g>
<g class="wire">
  <path pathLength="100" id="s05-wire" stroke-width="3" d="M1062,520V355H566V118H552"/>
  <path pathLength="100" class="ring" stroke-width="2.4" d="M500,82Q486,104 500,128"/><path pathLength="100" class="ring" stroke-width="2.4" d="M560,82Q574,104 560,128"/>
  <path pathLength="100" class="ring" stroke-width="2" d="M490,74Q470,104 490,138"/><path pathLength="100" class="ring" stroke-width="2" d="M570,74Q590,104 570,138"/>
  <path pathLength="100" class="x" stroke-width="5" d="M502,72L558,136"/><path pathLength="100" class="x" stroke-width="5" d="M558,72L502,136"/>
  <path pathLength="100" id="s05-half" stroke-width="5" d="M530,134A40,40 0 0 1 530,214"/>
</g>`;
    return `${ctx.fig(2, "FROM THE SOURCE · CODER V2.40.2")}
${world(ctx, "s05", over, SHOW)}
<div class="big" id="s05-three"><b>3</b><span><i>workers, in the same program</i><u>THE DEFAULT. CODER SAYS PROVISIONER DAEMONS</u></span></div>
<div class="big big2" id="s05-thirty"><b>30</b><span><i>seconds, and they look anyway</i><u>THE ROW IS STILL THERE</u></span></div>
<div class="ps" id="s05-ps">THE BELL<br>(PUBSUB)</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the row waits; then into the house
    tl.fromTo(g("r3"), { opacity: 1 }, { opacity: 0.4, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3 }, S + 0.15);
    const go = w("anything") - 0.2;
    tl.fromTo($("#s05-w"), { x: 10, y: 8, scale: 1.05 }, { x: 4, y: 4, scale: 1.065, duration: go - S, ease: "none" }, S);
    tl.fromTo($("#s05-w"), { x: 4, y: 4, scale: 1.065 }, { x: -328, y: 6, scale: 1.74, duration: 1.5, ease: "power3.inOut", immediateRender: false }, go);
    tl.fromTo(["n-program", "n-database", "n-you", "n-box"].map(g), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, go + 0.1);
    // asleep: heads down, lamps out
    const B = [670, 850, 1030], neck = 338 - 52 - 40;
    const open = w("three") - 0.1;
    B.forEach((bx, i) => {
      const n = i + 1, t = open + i * 0.2;
      tl.fromTo([g("shut" + n), g("shutd" + n)], { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power2.inOut" }, t);
      // down, awake on the bell, down again when it fails, up by themselves
      const up = { y: 0, rotation: 0, svgOrigin: `${bx} ${neck}` }, down = { y: 13, rotation: 15, svgOrigin: `${bx} ${neck}` };
      const wake = w("wakes") + i * 0.16, off = w("fails") + 0.3 + i * 0.12, look = w("seconds") - 0.1 + i * 0.08;
      tl.fromTo(g("head" + n), down, { ...up, duration: 0.34, ease: "back.out(2)" }, wake);
      tl.fromTo(g("head" + n), up, { ...down, duration: 0.5, ease: "power2.inOut", immediateRender: false }, off);
      tl.fromTo(g("head" + n), down, { ...up, duration: 0.34, ease: "back.out(2)", immediateRender: false }, look);
      const light = [g("cone" + n), g("bulb" + n)];
      tl.fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, wake);
      tl.fromTo(light, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, off);
      tl.fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none", immediateRender: false }, look);
    });
    k.rise($("#s05-three"), open + 0.05, { y: 20, dur: 0.6 });
    // the bell: a job is written, the wire runs up to it, it swings
    const b = w("bell");
    k.draw([$("#s05-wire")], b - 0.7, 0.8, 0, "power1.in");
    k.rise($("#s05-ps"), b - 0.1, { y: 8, dur: 0.4 });
    const pivot = "530 85";
    tl.fromTo(g("bell"), { rotation: 0, svgOrigin: pivot }, { rotation: 17, svgOrigin: pivot, duration: 0.13, ease: "sine.out" }, b + 0.1);
    [[17, -15], [-15, 12], [12, -9], [-9, 6], [6, 0]].forEach(([f, t], i) => tl.fromTo(g("bell"), { rotation: f, svgOrigin: pivot }, { rotation: t, svgOrigin: pivot, duration: 0.24, ease: "sine.inOut", immediateRender: false }, b + 0.23 + i * 0.24));
    k.draw($$(".ring"), b + 0.12, 0.3, 0.3, "power2.out");
    tl.fromTo($$(".ring"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("written") + 0.1);
    tl.fromTo($("#s05-wire"), { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "none", immediateRender: false }, w("written") + 0.1);
    // the bell fails
    k.draw($$(".x"), w("fails") - 0.05, 0.22, 0.24, "power2.out");
    tl.fromTo(g("bell"), { opacity: 1 }, { opacity: 0.35, duration: 0.4, ease: "none", immediateRender: false }, w("fails") + 0.2);
    // thirty seconds: half a turn of the dial
    tl.fromTo($("#s05-three"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("they") - 0.3);
    k.rise($("#s05-thirty"), w("look") - 0.1, { y: 20, dur: 0.5 });
    k.draw([$("#s05-half")], w("look") - 0.05, w("seconds") - w("look"), 0, "none");
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("three") - 0.1, vol: 0.14 },
      { name: "bell", at: ctx.word("bell") + 0.1, vol: 0.4 },
      { name: "tick", at: ctx.word("fails"), vol: 0.26 },
      { name: "tick", at: ctx.word("thirty") - 0.4, vol: 0.12 },
      { name: "tick", at: ctx.word("thirty"), vol: 0.12 },
      { name: "tick", at: ctx.word("seconds"), vol: 0.2 },
    ];
  },
};
