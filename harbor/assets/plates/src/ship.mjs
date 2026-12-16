// Plate "ship": a push. A small steamer lies alongside the quay, where the ledger will stand
// later; its side goes down behind the quay's edge. Screen pixels, like the stage.
import { P, hatch, path_, line, circle, rect, writePlate, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DECK } from "./stage-geo.mjs";

const sheer = (x) => 566 - 34 * Math.pow((1250 - x) / 140, 2) * (x < 1250 ? 1 : 0) - 16 * Math.pow(Math.max(0, x - 1560) / 250, 2);
const B = 1112, E = 1806; // bow and the cut at the frame's edge
let top = `M${P(B, sheer(B))}`;
for (let x = B + 12; x <= E; x += 14) top += `L${P(x, sheer(x))}`;
const stem = `M${P(B, sheer(B))}C${P(B + 6, 620)} ${P(B + 22, 700)} ${P(B + 58, DECK)}`;
let rail = "", rub = "", rub2 = "";
for (let x = B + 4; x <= E; x += 14) rail += `${rail ? "L" : "M"}${P(x, sheer(x) - 15)}`;
for (let x = B + 14; x <= E; x += 14) { rub += `${rub ? "L" : "M"}${P(x, sheer(x) + 46)}`; rub2 += `${rub2 ? "L" : "M"}${P(x, sheer(x) + 54)}`; }
let posts = "", rivets = "";
for (let x = B + 18; x < E; x += 36) posts += `M${P(x, sheer(x) - 15)}V${sheer(x).toFixed(1)}`;
for (const dy of [26, 84, 126, 168]) for (let x = B + 40 + dy * 0.22; x < E - 6; x += 13) if (!(x > 1162 && x < 1386 && dy > 60 && dy < 140)) rivets += `M${P(x, sheer(x) + dy)}h1.6`;
// the hull's shade just above the quay: level strokes, ending inside the hull
const shade = [];
for (let i = 0; i < 9; i++)
  for (let j = 0; j < 9 - i; j++) {
    const y = DECK - 7 - i * 5.5, x = B + 84 + i * 26 + j * 76 + rand(i * 9 + j, 3) * 30, w = 26 + rand(i * 9 + j, 4) * 34;
    if (x + w < E - 8) shade.push(`M${P(x, y)}h${w.toFixed(0)}`);
  }

// the mast with its boom, the hatch, the deckhouse and the funnel
const main = [
  path_(top), path_(stem), path_(rub),
  path_(`M1356,556V348`), path_(`M1362,556V348`), path_(`M1354,540L1180,400M1358,534L1182,396`),
  rect(1232, 538, 196, 28, 2),
  path_(`M1508,552V430H1742V546`), path_(`M1494,430H1756V418H1494Z`), path_(`M1556,418V356H1702V418`), path_(`M1546,356H1712V346H1546Z`),
  path_(`M1722,418V330Q1744,322 1766,330V418`),
];
const det = [
  path_(rail), path_(posts), path_(rub2), path_(rivets), path_(shade.join("")),
  path_(`M1359,348L${P(B + 8, sheer(B) - 15)}M1359,348L1546,350M1359,372L1181,398M1359,348L1428,552M1359,348L1290,552`),
  path_(`M1181,398V474`), path_(`M1181,474q-9,3 -7,12q4,9 12,4`), circle(1181, 396, 4),
  ...[1572, 1606, 1640, 1674].map((x) => rect(x, 370, 20, 26, 2)),
  ...[1530, 1586, 1642, 1698].map((x) => circle(x + 8, 482, 13)), ...[1530, 1586, 1642, 1698].map((x) => circle(x + 8, 482, 9)),
  path_(`M1722,352Q1744,344 1766,352M1722,366Q1744,358 1766,366`), hatch(1747, 368, 18, 48, 6, -45), hatch(1723, 434, 18, 108, 7, -45),
  path_(`M1232,552H1428M1264,538V566M1297,538V566M1330,538V566M1363,538V566M1396,538V566`),
  ...[1452, 1500, 1548].map((x) => circle(x, sheer(x) + 104, 11)), ...[1452, 1500, 1548].map((x) => circle(x, sheer(x) + 104, 7)),
  circle(1141, 604, 5), path_(`M1140,609C1130,690 1104,742 1074,772`), path_(`M1066,782V764M1080,782V764M1060,764H1086M1064,770H1082`),
];
writePlate("ship", "A small steamer alongside the quay: a push", {
  main, det,
  lbl: [`<text x="1274" y="${sheer(1274) + 112}" text-anchor="middle" font-size="31" letter-spacing="1" font-weight="500" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">beacon:1.0</text>`],
});
