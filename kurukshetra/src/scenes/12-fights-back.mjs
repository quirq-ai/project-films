// 12 · Fights back (night). The fights plate, from scripts/skirmish.gd: a hero with the 12, 18 and
// 30 m rings to scale (ENGAGE_R, ENGAGE_R_HORSE, ARCHER_RANGE, :15 to :20) and the march going
// on past him. Keyed: on "twelve" up to 12 close in with spear or lance, nearest first
// (MELEE_PER_HERO, :18; :120 to :163); on "spears" their blows on a time line (:23 to :26,
// :216); on "seven" 7 archers halt at 30 m and loose at where he stands (:19, :274 to :281,
// :326 to :347); on "thirty" the bow's 0.7 s draw (:31) and 30 m/s arrows (:30).

const PLW = { s: 0.84, x: 293, y: 116 };

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PLW.x}px; top: ${PLW.y}px; width: ${1600 * PLW.s}px; height: ${1000 * PLW.s}px; }
#s12 .plate-svg .K.t-main { color: var(--ink); }
#s12 .plate-svg .K.t-acc { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE ARMY FIGHTS BACK · SKIRMISH.GD")}
<div class="pw" id="s12-pw">${ctx.plate("fights")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "30% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.06, detSpread: 0.2 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, t + 0.2);
    };
    key("surround", W("twelve") - 0.25, 0.5, 0.6);
    key("spear", W("spears") - 0.2, 0.4, 0.6);
    key("halt", W("seven") - 0.2, 0.6, 0.6);
    key("bow", W("thirty") - 0.15, 0.4, 0.2);
  },
};
