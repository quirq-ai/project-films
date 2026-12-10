// panels: A PANEL EACH. What every globe opens (js/content.js SECTIONS, js/main.js). The five
// globes at their content sizes (Work 0.62, Products 0.5, Solutions 0.46, Notes 0.44,
// Videos 0.52), each with its real front dots (tools/dots.mjs, from the live page). A click
// sets the address to the section's id (#work, main.js:75 to :81, :373); the route opens that
// section's panel (:87 to :111): its title, its count ("09 items", :122), its intro and its
// items, laid out as cards, tiles or videos (section.layout, :143). The intros are quoted
// from their first words; the small shapes are diagrams of each layout, not screenshots.
//
//   node assets/plates/src/panels.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, line, circle, rect, path_, arrow, mono, note, writing, register, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const DOTS = JSON.parse(fs.readFileSync(path.join(here, "data/dots.json"), "utf8")).icons;

const con = [], main = [], det = [], acc = [], lbl = [];
const route = { tone: "acc", items: [], texts: [] };
// the dots are filled, not stroked, so they fade in rather than draw on (a stroke dash on
// hundreds of tiny subpaths does not render reliably)
const icons = { tone: "det", items: [], texts: [] };
const keyed = {};

for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// the sections, as content.js has them (items counted from each section's list)
const SECTIONS = [
  { id: "work", label: "Work", size: 0.62, icon: "code", items: 9, layout: "cards", intro: ["Repositories and", "working examples"] },
  { id: "products", label: "Products", size: 0.5, icon: "xo", items: 3, layout: "cards", intro: ["Two layers that stack"], names: ["XO COWORKER", "XO SWARM", "AGENT TEMPLATES"] },
  { id: "solutions", label: "Solutions", size: 0.46, icon: "spark", items: 6, layout: "tiles", intro: ["Where agent workspaces", "earn their keep"] },
  { id: "notes", label: "Notes", size: 0.44, icon: "doc", items: 4, layout: "cards", intro: ["Field notes on building", "agent workspaces"] },
  { id: "videos", label: "Videos", size: 0.52, icon: "play", items: 4, layout: "videos", intro: ["Short walkthroughs of", "workspaces, agents and", "examples in motion"] },
];

const GY = 272, PW = 270, PT = 446, PB = 836;
SECTIONS.forEach((s, i) => {
  const x = 190 + i * 305, r = s.size * 120;
  // the globe and its own dots, seen head on
  main.push(circle(x, GY, r));
  let d = "";
  const dr = 1.6;
  for (const [u, v] of DOTS[s.icon].pts) {
    const cx = x + u * r, cy = GY - v * r;
    d += `M${P(cx - dr, cy)}a${dr} ${dr} 0 1 0 ${2 * dr} 0a${dr} ${dr} 0 1 0 ${-2 * dr} 0`;
  }
  icons.items.push(`<path d="${d}" fill="currentColor" stroke="none"/>`);
  lbl.push(mono(x, 168, s.label.toUpperCase(), { anchor: "middle", size: 18, ls: 4 }));

  // a click sets the address, and the address opens the panel
  acc.push(arrow(x, GY + r + 14, x, PT - 14, 12));
  route.texts.push(mono(x + 14, PT - 40, `#${s.id}`, { size: 17, ls: 1 }));

  // the panel
  const g = (keyed[s.id] = { tone: "main", items: [], texts: [] });
  const L = x - PW / 2, X0 = L + 20, X1 = L + PW - 20;
  g.items.push(rect(L, PT, PW, PB - PT, 12));
  g.texts.push(note(X0, PT + 50, s.label, { size: 32 }));
  g.texts.push(mono(X1, PT + 46, `${String(s.items).padStart(2, "0")} ITEMS`, { anchor: "end", size: 15, ls: 2 }));
  g.items.push(line(X0, PT + 66, X1, PT + 66));
  s.intro.forEach((t, k) => g.texts.push(note(X0, PT + 100 + k * 26, t, { size: 21 })));
  g.texts.push(mono(X0, PT + 186, s.layout.toUpperCase(), { size: 14, ls: 4 }));
  const top = PT + 202, W = X1 - X0;
  if (s.id === "work") {
    for (let k = 0; k < 9; k++) {
      const cx = X0 + (k % 3) * 80, cy = top + Math.floor(k / 3) * 62;
      g.items.push(rect(cx, cy, 70, 52, 6));
      g.items.push(line(cx + 9, cy + 38, cx + 46, cy + 38));
    }
  } else if (s.id === "products") {
    s.names.forEach((n, k) => {
      const cy = top + k * 62;
      g.items.push(rect(X0, cy, W, 52, 6));
      g.texts.push(mono(X0 + 14, cy + 32, n, { size: 15, ls: 2 }));
    });
  } else if (s.layout === "tiles") {
    for (let k = 0; k < 6; k++) {
      const cx = X0 + (k % 2) * 120, cy = top + Math.floor(k / 2) * 62;
      g.items.push(rect(cx, cy, 110, 52, 6));
      g.items.push(circle(cx + 20, cy + 26, 9));
      g.items.push(line(cx + 38, cy + 26, cx + 92, cy + 26));
    }
  } else if (s.id === "notes") {
    for (let k = 0; k < 4; k++) {
      const cx = X0 + (k % 2) * 120, cy = top + Math.floor(k / 2) * 94;
      g.items.push(rect(cx, cy, 110, 84, 6));
      g.items.push(writing(cx + 12, cy + 30, 84, 3, 16, k + 3));
    }
  } else {
    for (let k = 0; k < 4; k++) {
      const cx = X0 + k * 60, cy = top + 10;
      g.items.push(rect(cx, cy, 50, 160, 6));
      g.items.push(path_(`M${P(cx + 19, cy + 70)}L${P(cx + 34, cy + 80)}L${P(cx + 19, cy + 90)}Z`));
    }
  }
});

writePlate("panels", "A panel each: every globe opens its own section, as cards, tiles or videos", { con, main, det, acc, lbl });
appendKeyed("panels", { icons, route, ...keyed });
