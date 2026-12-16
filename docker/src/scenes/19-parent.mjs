// 19 · Its parent is the helper. The relay again, with the fifth station gone: your shell's booth
// stands where runc was. Two lines of descent are tried and struck out; the third holds. What
// each number's parent is was read from /proc while the shell was running.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, FULL, S as SC, TOP, sx } from "./_relay.mjs";
import { ST, FLOOR } from "../../assets/plates/src/relay-geo.mjs";

const X = (i) => FULL + sx(i), Y = (y) => Math.round(TOP + y * SC);
const from = [X(5) - 60, Y(FLOOR - 310)];
// a line of descent from your shell's booth to a station
const arc = (i, top, h) => `M${from[0]},${from[1]}C${from[0] - 40},${h} ${X(i) + 60},${h} ${X(i)},${top}`;
// a line that does not hold ends in its own cross
const no = (i, y) => `M${X(i) - 21},${y - 17}l42,34M${X(i) - 21},${y + 17}l42,-34`;

export default {
  id: "19",
  css: `${keyedCss("#s19")}${tagCss("#s19")}${relayCss("#s19")}
#s19 .plate-relay .K-home, #s19 .plate-relay .K-mine { display: inline; } #s19 .plate-relay .K-mine { color: var(--link); }
#s19 .callouts path { stroke-width: 3.2; } #s19 .callouts .no { stroke: var(--ink2); stroke-width: 2.4; } #s19 .callouts .x { stroke: var(--link); stroke-width: 5; stroke-linecap: round; }
#s19 .proc { position: absolute; left: 1118px; top: 208px; text-align: right; width: 692px; font: 400 22px/1.5 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; }
#s19 .proc b { font-weight: 600; color: var(--link); }`,
  html(ctx) {
    return `${relay(ctx, "s19", { labels: { 1: ["docker", ""], 2: ["dockerd", ""], 3: ["containerd", ""], 4: ["the helper", "waiting for it to end"], 5: ["runc", "already gone"] } })}
${ctx.fig(14, "WHAT IS STILL THERE")}
<div class="hd" id="s19-h0" data-layout-allow-overlap>The five programs now</div><div class="hd" id="s19-hd" data-layout-allow-overlap>Its parent is the helper</div>
<svg class="callouts" viewBox="0 0 1920 1080">
<path id="s19-a1" class="no" pathLength="100" d="${arc(1, 425, 280)}"/><path id="s19-a2" class="no" pathLength="100" d="${arc(2, 378, 320)}"/><path id="s19-a4" pathLength="100" d="${arc(4, Y(530), 440)}"/>
<path id="s19-x1" class="x" pathLength="100" d="${no(1, 425)}"/><path id="s19-x2" class="x" pathLength="100" d="${no(2, 378)}"/></svg>
<div class="lb" id="s19-me" style="left:${X(5)}px;top:800px"><b style="color:var(--link)">your shell</b><i>92942, sh</i></div>
<div class="proc" id="s19-proc">92942 sh   parent <b>92919 containerd-shim</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key);
    tl.fromTo($("#s19-rel"), { x: 208 }, { x: 208, duration: 0.01 }, S);
    k.drawPlate($(".plate-svg"), S, 1.6, { mainSpread: 0.15, detSpread: 0.2 });
    const strokes = (key) => $$(".K-" + key + " path, .K-" + key + " line, .K-" + key + " rect, .K-" + key + " circle").filter((e) => !e.classList.contains("solid"));
    [["s1", 1], ["s2", 2], ["s3", 3], ["s4", 4], ["s5", 5]].forEach(([key, i]) => {
      const t = S + 0.1 + i * 0.16;
      k.fade(K(key), t, 0.3); k.draw(strokes(key), t, 0.5, 0.5);
      k.rise($("#s19-l" + i), t + 0.1, { y: 10, dur: 0.4 });
    });
    k.fade(K("lever"), S + 0.6, 0.3); k.fade(K("piece"), S, 0.01, 0, 0);
    k.fade($("#s19-r4"), S, 0.01, 0, 0); k.fade($("#s19-r5"), w("has") - 0.3, 0.3);
    k.rise($("#s19-h0"), S + 0.15, { y: 18, dur: 0.6 });
    tl.fromTo($("#s19-h0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("small") - 0.65);
    k.rise($("#s19-hd"), w("small") - 0.35, { y: 18, dur: 0.6 });
    // runc has gone
    tl.fromTo(K("s5"), { opacity: 1, y: 0 }, { opacity: 0.12, y: 0, duration: 0.7, ease: "none", immediateRender: false }, w("already") - 0.1);
    // your shell stands there now
    const t = w("your") - 0.2;
    tl.fromTo(K("s5"), { opacity: 0.12 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, t);
    tl.fromTo($("#s19-l5"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t - 0.05);
    k.fade(K("home"), t + 0.1, 0.35); k.draw(strokes("home"), t + 0.1, 0.5, 0.5);
    k.fade(K("mine"), t + 0.3, 0.35); k.draw(strokes("mine"), t + 0.3, 0.5, 0.5);
    k.rise($("#s19-me"), t + 0.2, { y: 10, dur: 0.5 });
    // not docker, not dockerd
    const no = (i, t) => {
      k.draw([$("#s19-a" + i)], t - 0.3, 0.55, 0);
      k.draw([$("#s19-x" + i)], t + 0.28, 0.3, 0);
      tl.fromTo($("#s19-a" + i), { opacity: 1 }, { opacity: 0.25, duration: 0.5, ease: "none", immediateRender: false }, t + 0.5);
      tl.fromTo([K("s" + i), $("#s19-l" + i)], { opacity: 1 }, { opacity: 0.35, duration: 0.5, ease: "none", immediateRender: false }, t + 0.4);
    };
    no(1, w("docker")); no(2, w("dockerd"));
    tl.fromTo([K("s3"), K("lever"), $("#s19-l3")], { opacity: 1 }, { opacity: 0.35, duration: 0.5, ease: "none", immediateRender: false }, w("but") - 0.1);
    // but the helper
    const h = w("helper") - 0.25;
    k.draw([$("#s19-a4")], h, 0.6, 0);
    k.fade(K("rays"), h + 0.2, 0.2); k.draw(strokes("rays"), h + 0.2, 0.3, 0.3, "power2.out");
    k.rise($("#s19-proc"), h + 0.2, { y: 10, dur: 0.5 });
    tl.fromTo($("#s19-r4"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, w("waiting") - 0.1);
    for (let i = 0; i < 2; i++) { const q = w("waiting") + i * 0.9; tl.fromTo(K("rays"), { opacity: 1 }, { opacity: 0.4, duration: 0.45, ease: "sine.inOut", immediateRender: false }, q); tl.fromTo(K("rays"), { opacity: 0.4 }, { opacity: 1, duration: 0.45, ease: "sine.inOut", immediateRender: false }, q + 0.45); }
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("gone") - 0.2, vol: 0.1 }, { name: "pencil", at: ctx.word("docker") - 0.2, vol: 0.16 }, { name: "pencil", at: ctx.word("dockerd") - 0.2, vol: 0.16 }, { name: "seal", at: ctx.word("helper") - 0.05, vol: 0.3 }];
  },
};
