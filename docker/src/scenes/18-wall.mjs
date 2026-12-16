// 18 · One Linux, one wall. The hall again, with three containers in it: three systems by name,
// one Linux under all of them. What stands between them is only what that Linux will not show.
// Beside it a separate computer, drawn solid this time, with walls of its own.

import { HALL, box, on, cabAt, hallCss, tagCss } from "./_mount.mjs";
import { CAB_H } from "../../assets/plates/src/hall-geo.mjs";

const SYS = [["b", "Debian"], ["a", "Alpine"], ["c", "Ubuntu"]]; // yours is the Alpine one
const at = (k) => { const [x, y] = cabAt(k); return on(HALL, [x, y - CAB_H]); };
const C = 0.5, CX = 1112, CY = 356;

export default {
  id: "18",
  css: `${hallCss("#s18")}${tagCss("#s18")}
#s18 .hall { position: absolute; inset: 0; transform-origin: 0 0; }
#s18 .pw { position: absolute; ${box(HALL)}; }
#s18 .plate-hall .K-cab-a, #s18 .plate-hall .K-cab-b, #s18 .plate-hall .K-cab-c { color: var(--ink); }
#s18 .sys { position: absolute; width: 260px; margin-left: -130px; text-align: center; }
#s18 .sys span { display: inline-block; padding: 7px 16px 8px; border-radius: 10px; background: var(--bg); border: 1.6px solid var(--ink2); font: var(--display-w) 36px/1 var(--display); color: var(--ink); }
#s18 .floor { position: absolute; left: 720px; width: 480px; top: 826px; text-align: center; }
#s18 .floor span { display: inline-block; padding: 9px 20px; border: 2px solid var(--link); border-radius: 10px; background: var(--bg); font: 600 24px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s18 .side { position: absolute; left: 118px; top: 204px; width: 360px; }
#s18 .side b { display: block; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .side i { display: block; margin-top: 12px; font: italic var(--serif-w) 27px/1.26 var(--serif); color: var(--ink2); white-space: nowrap; }
#s18 .pc { position: absolute; left: ${CX}px; top: ${CY}px; width: ${1600 * C}px; height: ${1000 * C}px; }
#s18 .pc .L-main { stroke-width: 5; } #s18 .pc .L-det { stroke-width: 2.6; }
#s18 .plate-separate .K-fig { stroke-width: 5; color: var(--ink); } #s18 .plate-separate .K-fig .solid { fill: color-mix(in oklab, var(--ink) 8%, var(--bg)); }
#s18 .cap2 { position: absolute; top: 218px; white-space: nowrap; }
#s18 .cap2 b { display: block; font: var(--display-w) 54px/1 var(--display); color: var(--ink); }
#s18 .cap2 i { display: block; margin-top: 10px; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `<div class="hall" id="s18-hall"><div class="pw">${ctx.plate("hall")}</div>
${SYS.map(([k, a]) => { const [x, y] = at(k); return `<div class="sys" id="s18-s-${k}" style="left:${x}px;top:${y - 62}px"><span data-layout-allow-overlap>${a}</span></div>`; }).join("\n")}
<div class="floor" id="s18-floor"><span data-layout-allow-overlap>Linux 6.10.14-linuxkit</span></div></div>
${ctx.fig(13, "THREE CONTAINERS, ONE LINUX")}
<div class="side" id="s18-side"><b>One Linux</b><i>LOCAL RUN: all three<br>name the same one</i></div>
<div class="cap2" id="s18-c1" style="left:118px"><b>Linux is the only wall</b><i id="s18-c1i">one Linux, whoever is in the booths</i></div>
<div class="cap2" id="s18-c2" style="left:1150px"><b>A stronger wall</b><i>a separate computer, with its own Linux</i></div>
<div class="pc" id="s18-pc">${ctx.plate("separate")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key);
    const svg = $(".plate-hall");
    k.drawPlate(svg, S, 2.4, { mainSpread: 0.2, detSpread: 0.3, lbl: 0.9 });
    const rows = $$(".plate-hall [class*='K-row']");
    k.fade(rows, S + 0.3, 0.6, 0, 0.3);
    k.fade(K("tile"), S, 0.01, 0, 0);
    k.fade(K("me"), S + 0.5, 0.3);
    k.rise($("#s18-side"), S + 0.2, { y: 16, dur: 0.6 });
    const strokes = (key) => $$(".K-" + key + " path").filter((e) => !e.classList.contains("back") && !e.classList.contains("solid"));
    // three containers
    [["a", w("that") + 0.1], ["b", w("every") - 0.1], ["c", w("container") - 0.1]].forEach(([c, t]) => {
      k.fade(K("cab-" + c), t, 0.3); k.draw(strokes("cab-" + c), t, 0.5, 0.5);
      k.rise($("#s18-s-" + c), t + 0.35, { y: 10, dur: 0.4 });
    });
    // one Linux under all of them
    const f = w("shares") - 0.1;
    // (a colour cannot be tweened from one variable to another, so each line of the floor steps)
    tl.fromTo($$(".plate-hall .L-con *"), { color: "var(--con)" }, { color: "var(--link)", duration: 0.01, stagger: { amount: 0.5 }, ease: "none", immediateRender: false }, f);
    k.rise($("#s18-floor"), w("one") - 0.15, { y: 12, dur: 0.5 });
    // the only wall
    const a = w("linux", 1) - 0.1;
    const hall = $("#s18-hall");
    tl.fromTo($("#s18-side"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a - 0.1);
    tl.fromTo(rows, { opacity: 0.3 }, { opacity: 0.14, duration: 0.8, ease: "none", immediateRender: false }, a);
    k.rise($("#s18-c1"), w("only") - 0.15, { y: 14, dur: 0.5 });
    tl.fromTo([K("cab-b"), K("cab-a"), K("cab-c")], { color: "var(--ink)" }, { color: "var(--link)", duration: 0.01, stagger: 0.12, ease: "none", immediateRender: false }, w("wall") - 0.1);
    // a separate computer
    const p = w("separate") - 0.2, pc = $("#s18-pc");
    tl.fromTo(hall, { x: 0, y: 0, scale: 1 }, { x: 104 - 240 * 0.6 - 4, y: 290 - 114 * 0.6 + 34, scale: 0.6, duration: 1.1, ease: "power3.inOut", immediateRender: false }, w("a") - 0.5);
    k.fade($("#s18-c1i"), p + 0.5, 0.4);
    k.drawPlate(pc, p, 2.6, { mainSpread: 0.24, detSpread: 0.35 });
    k.fade($(".K-fig"), p + 0.5, 0.4);
    k.rise($("#s18-c2 i"), p + 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s18-c2 b"), w("stronger") - 0.15, { y: 14, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("every"), vol: 0.22 }, { name: "tick", at: ctx.word("container"), vol: 0.22 }, { name: "seal", at: ctx.word("one") - 0.05, vol: 0.26 }, { name: "lock", at: ctx.word("wall") - 0.05, vol: 0.22 }, { name: "lock", at: ctx.word("stronger"), vol: 0.34 }];
  },
};
