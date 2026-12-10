// 10 · The crowd (night). The crowd plate: the valley of tools/build_world.gd:1 to :31 (300 x 356
// m, two gates, three rows of ridges, the camp) on its 22 x 26 grid of 14.4 m navmesh tiles, and
// Day 10's first wave as dots (160 foot, 50 horse, 10 elephants, story.gd:71; positions
// schematic). The soldiers land on "soldier"; then, keyed, the C++ extension's header on "C++"
// and its four stages on their words: Terrain3D's faces to Recast on "valley", the tiled navmesh
// (572 tiles, the live console) on "navmesh", dtCrowd on "Detour" with MAX_AGENTS 1600
// (nav_world.gd:10) on "1,600", the MultiMesh per kind filled in C++ (horde.gd:66 to :81,
// :273 to :275) on "once".

const PLW = { s: 0.84, x: 293, y: 118 };

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PLW.x}px; top: ${PLW.y}px; width: ${1600 * PLW.s}px; height: ${1000 * PLW.s}px; }
#s10 .plate-svg .K.t-main { color: var(--ink); }
#s10 .plate-svg .K.t-det { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CROWD · HORDE_NAV, A C++ GDEXTENSION")}
<div class="pw" id="s10-pw">${ctx.plate("crowd")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "35% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("soldier") - 0.2, accSpread: 0.9, lbl: 0.8, mainSpread: 0.12, detSpread: 0.16 });
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    };
    key("hdr", W("C++") - 0.2);
    key("p0", W("valley") - 0.2);
    key("p1", W("navmesh") - 0.2);
    key("p2", W("Detour") - 0.2);
    key("p3", W("once") - 0.1);
  },
};
