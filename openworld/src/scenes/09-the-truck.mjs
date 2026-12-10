// 09 · The truck (night). FIG. 5: the truck as Jolt sees it. The side elevation is the Kenney
// mesh's own crease edges (art/kenney/vehicle-truck-yellow.glb at the scene's 1.45 scale);
// over it scenes/vehicle.tscn's collision boxes, wheels and centre of mass, and the headlight
// cone. On "1,200" the mass (vehicle.tscn:15-17); on "All four" the wheel forces and the engine
// line, 2,400 N per wheel falling to zero at 33 m/s (vehicle.gd:5-6,59,67); on "steering" the
// steering limit, 28.6° at rest to 6.3° at top speed (vehicle.gd:8,77).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE TRUCK · AS JOLT SEES IT")}
<div class="pw" id="s09-pw">${ctx.plate("truck")}</div>
${ctx.cap("s09c", { big: "1,200", unit: "KG", title: "The truck", line: "Godot's VehicleBody3D, stepped by Jolt" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.03, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.3, mainSpread: 0.16, detSpread: 0.2 });
    k.capBlock("s09c", S + 0.7);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("mass", W("1,200") - 0.2, 0.6);
    key("drive", W("All") - 0.1, 0.9);
    key("steer", W("steering") - 0.15, 0.9);
  },
};
