// The film's four engravings as plates of their own, 1600 by 1000, from the same geometry the scenes
// draw with: the room with its card and its eight numbers, the machine, the map, and the arm.
//
//   node assets/plates/src/plates.mjs        writes ../room.svg, machine.svg, map.svg and arm.svg
//
// The scenes place the geometry themselves (src/scenes/_kit.mjs, _map.mjs, _bench-arm.mjs), since
// the cup, the card and the arm have to move. These files are for reading and for reuse.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CARD, cupSvg, roomSvg, tableSvg, windowSvg } from "./room-geo.mjs";
import { machineSvg } from "./machine-geo.mjs";
import { chartSvg, RIM } from "./map-geo.mjs";
import { armPosed } from "./arm-geo.mjs";
import { KEY } from "../../../src/scenes/_bench.mjs";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../..");
const DATA = JSON.parse(fs.readFileSync(path.join(root, "lab/data.json"), "utf8"));
const n = (v) => Math.round(v * 10) / 10;
const style = (id, sw) => `<style>[data-plate="${id}"]{stroke-linecap:round;stroke-linejoin:round}[data-plate="${id}"] .m{stroke-width:${sw}}[data-plate="${id}"] .d{stroke-width:${n(sw * 0.52)};opacity:.82}[data-plate="${id}"] .fb{fill:var(--bg,#f7f5f0)}[data-plate="${id}"] .s{opacity:.6}[data-plate="${id}"] .lf path{stroke-width:${n(sw * 0.62)}}[data-plate="${id}"] .blk{fill:currentColor;stroke:none}[data-plate="${id}"] .L-acc{color:var(--link,#2a52c4)}[data-plate="${id}"] text{fill:currentColor;stroke:none;font:500 24px "JetBrains Mono",monospace}</style>`;
const write = (id, label, sw, body) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${label}">${style(id, sw)}\n${body}\n</svg>\n`;
  fs.writeFileSync(path.resolve(here, "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
};

// the photo; its card, lifted off; and what stands under the card
{
  const u = 26, x = 110, y = 84, w = CARD.w * u, h = CARD.h * u, X = [1010, 1300], Y = 312;
  let back = "";
  for (let k = -h; k < w; k += 18) back += `M${n(k)},0L${n(k + h)},${h}M${n(k + h)},0L${n(k)},${h}`;
  const key = KEY.map((v) => (v < 0 ? "-" : "+") + Math.abs(v).toFixed(2));
  write("room", "A photo of a cup under a window, the card that hid half of it, and the eight numbers that stand for it", 2.6, `<rect class="m" x="${x - 18}" y="${y - 18}" width="${32 * u + 36}" height="${32 * u + 36}" rx="3"/>
<clipPath id="pl-room"><rect x="${x}" y="${y}" width="${32 * u}" height="${32 * u}"/></clipPath><g clip-path="url(#pl-room)"><g transform="translate(${x} ${y})">${roomSvg({ u, id: "plroom" })}</g></g>
<g class="L-acc"><rect x="${x + CARD.x * u}" y="${y + CARD.y * u}" width="${w}" height="${h}" rx="10" stroke-width="2.4" stroke-dasharray="11 9"/>
<g transform="translate(${X[0]} ${Y})"><clipPath id="pl-card"><rect x="9" y="9" width="${w - 18}" height="${h - 18}" rx="6"/></clipPath><rect class="fb" width="${w}" height="${h}" rx="12" stroke-width="3.2"/><path d="${back}" clip-path="url(#pl-card)" stroke-width="1.1" opacity=".5"/><circle class="fb" cx="${w / 2}" cy="${h / 2}" r="56" stroke-width="2.4"/><text x="${w / 2}" y="${h / 2 + 27}" text-anchor="middle" style="font-size:78px">?</text></g>
<rect class="fb" x="${X[1]}" y="${Y}" width="${w}" height="${h}" rx="12" stroke-width="3.2"/></g>
${key.map((t, i) => `<text x="${X[1] + w / 2}" y="${n(Y + 40 + i * ((h - 34) / 7.6))}" text-anchor="middle">${t}</text>${i ? `<path class="d" d="M${X[1] + 10},${n(Y + 8 + i * ((h - 34) / 7.6))}H${X[1] + w - 10}"/>` : ""}`).join("")}`);
}
write("machine", "The machine: a bellows camera that looks at a picture and writes a list", 1.1, `<g transform="translate(220 36) scale(2.9)">${machineSvg({})}</g>`);
{
  const r = 432, pts = DATA.arms.copy.map["1200"];
  write("map", "The map of descriptions, with the slow copy's dots after 1,200 rounds: the cup's 25 places in order", 2.6, `<g transform="translate(800 500)">${chartSvg({ r })}<g class="L-acc" style="stroke:none;fill:var(--link,#2a52c4);fill-opacity:.7">${pts.map(([a, b]) => `<circle cx="${n((a / RIM) * r)}" cy="${n((-b / RIM) * r)}" r="8"/>`).join("")}</g></g>`);
}
{
  const u = 29, k = 1.5, x = 14 * u + 133, y = 36;
  write("arm", "The same room, wider: a robot arm on the table reaches for the cup", 2.6, `<clipPath id="pl-arm"><rect x="${-14 * u}" y="0" width="${46 * u}" height="${32 * u}"/></clipPath><g transform="translate(${x} ${y})"><rect class="m" x="${-14 * u - 18}" y="-18" width="${46 * u + 36}" height="${32 * u + 36}" rx="3"/><g clip-path="url(#pl-arm)">${windowSvg({ u, id: "plarm" })}${tableSvg({ u, x: -14, w: 46 })}<g style="stroke-width:1">${armPosed({ id: "pl", fx: -7.6 * u, fy: 25.75 * u, wx: 9 * u, wy: 10.4 * u, k })}</g><g transform="translate(${6 * u} 0)">${cupSvg({ u })}</g></g></g>`);
}
