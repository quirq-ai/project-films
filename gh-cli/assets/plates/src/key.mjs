// key: gh'S KEY, UP CLOSE. The Morse key on the shelf of your station, drawn large for the one
// frame in which it is used: a wooden foot, a brass plate, the lever on its bearing, the spring,
// the stop, and the post the wire leaves from. The lever is a part of its own, so it can be pressed.
//
//   node assets/plates/src/key.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, ellipse, rect, path_, hatch, P, r1, rand } from "./lib.mjs";

const parts = [];
const part = (key, ...layers) => parts.push(`<g class="K K-${key}">\n${layers.map(([cls, w, ...marks]) => `<g class="${cls}" stroke-width="${w}">${marks.flat(Infinity).join("")}</g>`).join("\n")}\n</g>`);
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const screw = (x, y, r) => [circle(x, y, r), path_(`M${P(x - r * 0.6, y + r * 0.35)}L${P(x + r * 0.6, y - r * 0.35)}`)];

// the shelf it stands on, and its foot
part("foot",
  ["f", 0, rect(124, 742, 520, 54, 6)],
  ["m", 3, rect(124, 742, 520, 54, 6), line(112, 798, 660, 798)],
  ["m", 2.2, rect(150, 724, 470, 18, 3)],
  ["d", 1.3, path_(seq(6, (i) => { const y = 750 + i * 8; return `M132 ${y}C${240 + 40 * rand(i, 1)} ${r1(y - 4 + 8 * rand(i, 2))} ${430 + 50 * rand(i, 3)} ${r1(y + 4 - 8 * rand(i, 4))} 636 ${y}`; }).join("")), screw(176, 733, 5), screw(596, 733, 5), path_(seq(22, (i) => `M${124 + i * 25} 802l-9 9`).join(""))],
  ["c", 1.2, hatch(150, 726, 470, 14, 6)]);
// the anvil at the front, the spring and the stop at the back
part("anvil",
  ["m", 2.4, rect(276, 696, 40, 28, 3), path_("M286 696v-9h20v9"), rect(544, 692, 40, 32, 3), path_("M554 692v-8h20v8")],
  ["d", 1.3, hatch(278, 698, 36, 24, 6), hatch(546, 694, 36, 28, 6), path_(`M476 724${seq(7, (i) => `L${i % 2 ? 464 : 488} ${r1(719 - i * 7)}`).join("")}L476 668`)]);
// the bearing the lever turns on
part("bearing",
  ["f", 0, path_("M372 724L384 640Q386 628 398 628H420Q432 628 434 640L446 724Z")],
  ["m", 2.6, path_("M372 724L384 640Q386 628 398 628H420Q432 628 434 640L446 724Z"), circle(409, 654, 11)],
  ["d", 1.3, circle(409, 654, 4), path_("M380 702H438M377 716H441"), hatch(386, 668, 46, 30, 7)]);
// the post, and the wire that leaves it
part("post",
  ["m", 2.4, rect(602, 668, 24, 56, 3), ellipse(614, 666, 15, 6), path_("M600 690h28")],
  ["d", 1.3, path_("M606 676v42M611 676v42M616 676v42M621 676v42")]);
part("lead", ["m", 2.6, path_("M626 690C662 690 668 640 668 560V250")]);
// the lever: a long beam, the knob to press, two contacts
part("biglever",
  ["f", 0, path_("M196 646L596 642V662L196 668Z")],
  ["m", 2.8, path_("M196 646L592 642Q600 642 600 652Q600 662 592 662L196 668Q188 668 188 657Q188 646 196 646Z")],
  ["m", 2.2, path_("M290 666v16h12v-16M558 662v18h12v-18M552 642v-12h24v12")],
  ["d", 1.3, path_("M214 653L586 649M214 660L586 656"), path_("M556 626h16")],
  ["s", 2.8, path_("M186 646V616Q186 606 176 602H144Q118 596 124 578Q128 560 214 560Q300 560 304 578Q310 596 284 602H252Q242 606 242 616V646Z")],
  ["d", 1.3, path_("M130 590Q214 606 298 590M150 566Q214 576 278 566M194 616V640M204 616V640M214 616V640M224 616V640M234 616V640")]);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-plate="key" aria-label="The Morse key in your station, up close">
${parts.join("\n")}
</svg>
`;
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "key.svg");
fs.writeFileSync(out, svg);
console.log(`key.svg  ${(svg.length / 1024).toFixed(1)} KB, ${parts.length} parts`);
