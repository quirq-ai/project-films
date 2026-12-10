// 06 · Ground cover. FIG. 3: a section through the island from the south coast to the north,
// through the camp and the highest point, from the decoded heightmap and control map
// (data/section.json); heights drawn 1.39 times the horizontal. On their words: the sand at
// the waterline, the grass on the flats, the bare rock on the cliffs (build_world.gd:211-246),
// each beside its real texture from world/textures/ (a crop of each albedo map, unaltered);
// then the 57 real trees within 12 m of the line, pines above 70 m (build_world.gd:427-448).

import { KEYED_CSS } from "./_kit.mjs";

const PG = { s: 1, x: 160, y: 80, w: 1600, h: 1000 };
const SW = [
  { id: "sand", file: "tex-sand.jpg", name: "SAND", src: "PROCEDURAL", x: 880 },
  { id: "grass", file: "tex-ground037.jpg", name: "GRASS", src: "AMBIENTCG GROUND037", x: 1120 },
  { id: "rock", file: "tex-rock023.jpg", name: "ROCK", src: "AMBIENTCG ROCK023", x: 1360 },
];
const SY = 640, SS = 156;

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PG.x}px; top: ${PG.y}px; width: ${PG.w}px; height: ${PG.h}px; }
#s06 .cap { width: 640px; }
#s06 .sw { position: absolute; top: ${SY}px; width: ${SS}px; }
#s06 .sw .tile { position: relative; width: ${SS}px; height: ${SS}px; background: var(--surface); outline: 1.5px solid var(--line); outline-offset: 6px; box-shadow: 0 2px 6px rgba(28, 27, 24, 0.06), 0 26px 50px -26px rgba(28, 27, 24, 0.4); overflow: hidden; }
#s06 .sw img { display: block; width: 100%; height: 100%; }
#s06 .sw .n { margin-top: 20px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s06 .sw .s { margin-top: 9px; font: 400 13px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s06 .swcap { position: absolute; left: ${SW[0].x}px; top: ${SY - 40}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const tiles = SW.map((t) => `<div class="sw" id="s06-${t.id}" style="left:${t.x}px"><div class="tile"><img src="${ctx.capture(t.file)}" alt=""></div><div class="n">${t.name}</div><div class="s">${t.src}</div></div>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE GROUND · A SECTION, SOUTH TO NORTH")}
<div class="pw" id="s06-pw">${ctx.plate("ground")}</div>
<div class="swcap" id="s06-swcap">THE GAME’S OWN TEXTURES</div>
${tiles}
${ctx.cap("s06c", { big: "8,541", unit: "TREES", title: "Ground cover", line: "4,267 pines and 4,274 oaks" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s06-pw"), { scale: 1.025, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.4, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s06c", S + 0.7);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    k.fade($("s06-swcap"), S + 0.6, 0.5);
    key("sand", W("Sand") - 0.05, 0.6);
    k.rise($("s06-sand"), W("Sand") + 0.15, { y: 14, dur: 0.6 });
    key("grass", W("grass") - 0.15);
    k.rise($("s06-grass"), W("grass") - 0.05, { y: 14, dur: 0.6 });
    key("rock", W("rock") - 0.3);
    k.rise($("s06-rock"), W("rock") - 0.15, { y: 14, dur: 0.6 });
    key("trees", W("eight") - 0.1, 1.4);
  },
};
