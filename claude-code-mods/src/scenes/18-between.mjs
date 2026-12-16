// 18 · Between the asking and the doing. The whole machine at rest, both copies the same. The
// film's question gets its answer as a picture: the asking at one end, the doing at the other, a
// mod between them. Its three parts do the three things as they are named: the eye watches, the
// works change, the arm stops. Then where to read more, the writer's credit, and stillness.

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, names, joined } from "./_stage.mjs";
import { L, R } from "../../assets/plates/src/line-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "18",
  css: `${stageCss("#s18")}
#s18 .stg { -webkit-mask-image: url(#s18-m); mask: url(#s18-m); }
#s18 .ev { position: absolute; left: 1196px; top: 206px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .ln { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
#s18 .ln path { stroke-dasharray: 100 110; }
#s18 .three { position: absolute; left: 460px; width: 1000px; top: 580px; display: flex; justify-content: center; gap: 74px; font: var(--display-w) 88px/1 var(--display); color: var(--ink); white-space: nowrap; }
${closeCss("#s18")}`,
  html(ctx) {
    return `<svg width="0" height="0" style="position:absolute"><defs><filter id="s18-b" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="11"/></filter><mask id="s18-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><rect width="1920" height="1080" fill="white"/><g id="s18-hole"><rect x="456" y="584" width="1008" height="340" fill="black" filter="url(#s18-b)"/></g></mask></defs></svg>
${stage(ctx, "s18", {
      back: [...FLOOR, ...WIRED, ...GANTRY], mod: true,
      under: `<g id="s18-two">${work("s18-a1", "start", L, 0)}${work("s18-a2", "price", L, 1)}${work("s18-ha", "hers", L, 2)}${work("s18-a3", "yours", L, 3)}${joined("s18-ja", L)}
${work("s18-b1", "start", R, 0)}${work("s18-b2", "price", R, 1)}${work("s18-hers", "hers", R, 2)}${work("s18-new", "yours", R, 3)}${joined("s18-jb", R)}${names()}</g>`,
    })}
<svg class="ln" viewBox="0 0 1920 1080"><path pathLength="100" id="s18-l" d="M1178,262C1140,262 1110,266 1070,274"/></svg>
<div class="ttl" id="s18-t">You can change the tool itself</div>
<div class="ev" id="s18-ev">a mod</div>
<div class="who" id="s18-x1" style="left:176px;top:318px">the asking</div>
<div class="who" id="s18-x2" style="left:1384px;top:318px">the doing</div>
<div class="three"><span id="s18-w1">watch</span><span id="s18-w2">change</span><span id="s18-w3">stop</span></div>
${closeHtml("s18")}`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.swing.put(M.OPEN);
    // the gantry stands as it did, then its feet and the ground between fade to make room for words
    tl.fromTo($("#s18-hole"), { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power1.inOut" }, S + 0.1);
    set($("#s18-two"), { opacity: 1 });
    k.rise($("#s18-t"), w("yes") - 0.1, { y: 14, dur: 0.6 });
    // a mod is a small program between the asking and the doing
    k.rise($("#s18-ev"), w("mod") - 0.25, { y: 18, dur: 0.5 });
    k.draw([$("#s18-l")], w("mod") + 0.05, 0.4, 0);
    k.rise($("#s18-x1"), w("asking") - 0.2, { y: 14, dur: 0.5 });
    k.rise($("#s18-x2"), w("doing") - 0.2, { y: 14, dur: 0.5 });
    // its eye watches, its works change, its arm stops
    M.look(S + 0.1, 0, 0, 0.1);
    M.look(w("watch") - 0.15, -8, 4, 0.22); M.look(w("watch") + 0.22, 8, 3, 0.3); M.look(w("watch") + 0.7, 0, 0, 0.3);
    k.rise($("#s18-w1"), w("watch") - 0.12, { y: 14, dur: 0.45 });
    M.turn(S + 0.1, 40, 2.4);
    M.turn(w("change", 1) - 0.2, 280, 0.9);
    k.rise($("#s18-w2"), w("change", 1) - 0.12, { y: 14, dur: 0.45 });
    M.swing.shut(w("stop") - 0.22, 0.5);
    k.rise($("#s18-w3"), w("stop") - 0.12, { y: 14, dur: 0.45 });
    const end = seg.voStart + seg.vo.duration;
    hide($("#s18-two"), end - 0.25, 0.4);
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("watch"), vol: 0.16 }, { name: "tick", at: ctx.word("change", 1), vol: 0.16 }, { name: "lock", at: ctx.word("stop"), vol: 0.26 }];
  },
};
