// 11 · One flow (night). The flow plate: contours of distance from the camp every 30 m over the
// valley (schematic, from a 1 m grid stand-in for the game's search). Keyed: on "Dijkstra" the
// one flow goal at the camp (nav_world.gd:74; detour_crowd.cpp:411 to :465, :548 to :616) and
// the corridors from both gates; on "routes" what dtCrowd does on its own (detour_crowd.h:7 to
// :11); on "tower" the film's six left-pass defenses with the 14.4 m tiles they touch, rebuilt 8
// an update (detour_crowd.cpp:1033 to :1035, :501 to :525); on "cut" a ring of towers round the
// camp with the last one refused, in the game's words (towers.gd:90; nav_world.gd:114 to :118).

const PLW = { s: 0.84, x: 293, y: 118 };

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PLW.x}px; top: ${PLW.y}px; width: ${1600 * PLW.s}px; height: ${1000 * PLW.s}px; }
#s11 .plate-svg .K.t-main { color: var(--ink); }
#s11 .plate-svg .K.t-det { color: var(--ink2); }
#s11 .plate-svg .K.t-acc { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE FLOW · A SEARCH OUT FROM THE CAMP")}
<div class="pw" id="s11-pw">${ctx.plate("flow")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "35% 70%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.08, detSpread: 0.1 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, t + 0.15);
    };
    key("goal", W("Dijkstra") - 0.2, 0.5);
    key("corr", W("Dijkstra") + 0.1, 0.35, 1.4);
    key("queue", W("routes") - 0.1, 0.5);
    key("tower", W("tower") - 0.2, 0.5, 0.5);
    key("ring", W("cut") - 0.2, 0.6, 0.8);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("cut") + 0.4, vol: 0.18 }];
  },
};
