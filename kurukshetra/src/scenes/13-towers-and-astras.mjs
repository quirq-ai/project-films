// 13 · Towers and astras (night). The arms plate, one scale for all: the three defenses' ranges,
// costs, damage and reloads (towers.gd:10 to :17; `rate` is the seconds between shots,
// :243 to :258) and the four astras' radii, damage and cooldowns (spells.gd:20 to :29). Keyed:
// on "neighbours" the Shataghni's pick, a few soldiers in range and the log going to the one
// with the most neighbours (towers.gd:262 to :275, positions schematic); on "Krishna's" the
// astras; on "seeks" the discus turning for the thickest knot within 16 m (spells.gd:200 to
// :201).

const PLW = { s: 0.84, x: 293, y: 142 };

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; left: ${PLW.x}px; top: ${PLW.y}px; width: ${1600 * PLW.s}px; height: ${1000 * PLW.s}px; }
#s13 .plate-svg .K.t-acc { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "DEFENSES AND ASTRAS · TOWERS.GD, SPELLS.GD")}
<div class="pw" id="s13-pw">${ctx.plate("arms")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s13-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.14, detSpread: 0.14 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
    };
    key("pick", W("neighbours") - 0.6, 0.6, 0.5);
    key("astras", W("Krishna's") - 0.25, 0.6, 1.0);
    key("seek", W("seeks") - 0.2, 0.5, 0.4);
  },
};
