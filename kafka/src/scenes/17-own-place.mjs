// 17 · A reader keeps its own place. Night. The answer was given, and nobody has read a thing: the
// second missing word is struck, as the disk was in frame 02. Then the reader comes with a light of
// its own. It asks by number, and a ribbon on the paper is the only thing that knows how far it got.

import { worldCss, ov } from "./_world.mjs";
import { readerCss, defs, roll, lamp, asking, mark, pointer, SLIP, FROM } from "./_reader.mjs";

export default {
  id: "17",
  css: `${worldCss("#s17")}${readerCss("#s17")}
#s17 .yes { position: absolute; left: 1096px; top: 356px; font: var(--display-w) 150px/1 var(--display); color: var(--link); white-space: nowrap; }
#s17 .not { position: absolute; left: 1150px; top: 560px; font: var(--display-w) 84px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .not i { position: absolute; left: -14px; right: -14px; top: 47px; height: 6px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    return `${ctx.fig(12, "ANOTHER PROGRAM, WITH A LIGHT OF ITS OWN")}
<div class="pw" id="s17-pw" data-from="${FROM[0] - SLIP[0]} ${FROM[1] - SLIP[1]}">${ctx.plate("reader")}
${ov(`${defs("s17-l")}${roll("s17")}${mark("s17-rb", 0)}${asking("s17-a")}${lamp("s17-l")}`)}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${pointer("s17-pt")}</svg>
<div class="yes" id="s17-y">“I have it”</div><div class="not" id="s17-n">somebody read it<i id="s17-x"></i></div>
<div class="ttl t1" id="s17-t1">It asks by number,</div><div class="ttl t2" id="s17-t2">and keeps its own place.</div>
<div class="it k place" id="s17-p">its place</div><div class="lab co" id="s17-co">NEXT TO READ: <b>0</b></div>
<div class="foot" id="s17-f">THE SAME QUESTION<br>THE COPIES ASK</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo($(".K-light"), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "none" }, S + 0.9);
    k.fade([$("#s17-k"), ...Array.from(el.querySelectorAll(".ov > .cell"))], S + 1.0, 0.4);
    // what the answer did not say
    k.rise($("#s17-y"), w("answer") - 0.2, { y: 24, dur: 0.55 });
    k.rise($("#s17-n"), w("anyone") - 0.15, { y: 18, dur: 0.5 });
    k.strike($("#s17-x"), w("read") - 0.1, 0.5, 0);
    gone([$("#s17-y"), $("#s17-n")], w("The") - 0.25);
    // the reader, later
    const stand = Array.from(el.querySelectorAll(".K-stand path, .K-stand polyline, .K-stand line"));
    k.draw(stand, w("The") - 0.1, 0.7, 1.1, "power2.inOut");
    const l = w("later") - 0.35;
    tl.fromTo([$("#s17-l"), $("#s17-l-g")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, l);
    tl.fromTo($("#s17-l"), { rotation: -9, svgOrigin: "0 0" }, { rotation: 0, duration: 1.6, ease: "elastic.out(1, 0.32)" }, l);
    // it asks by number
    const a = $("#s17-a"), [x, y] = $("#s17-pw").dataset.from.split(" ").map(Number), go = w("asks") - 0.15;
    tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, go);
    tl.fromTo(a, { x }, { x: 0, duration: 0.95, ease: "power2.inOut" }, go);
    tl.fromTo(a, { y }, { y: -60, duration: 0.55, ease: "sine.inOut" }, go);
    tl.fromTo(a, { y: -60 }, { y: 0, duration: 0.4, ease: "power1.in", immediateRender: false }, go + 0.55);
    k.rise($("#s17-t1"), w("number") - 0.25, { y: 16, dur: 0.5 });
    k.rise($("#s17-f"), w("copies") - 0.1, { y: 8, dur: 0.4 });
    // and keeps its own place
    k.rise($("#s17-t2"), w("remember") - 0.1, { y: 16, dur: 0.5 });
    tl.fromTo($("#s17-rb"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.in" }, w("own") - 0.25);
    k.rise($("#s17-p"), w("place") - 0.15, { y: 10, dur: 0.35 });
    k.draw([$("#s17-pt")], w("place") - 0.1, 0.3, 0);
    k.rise($("#s17-co"), w("place") + 0.05, { y: 8, dur: 0.35 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("asks") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("own") + 0.1, vol: 0.2 },
    ];
  },
};
