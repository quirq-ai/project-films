// tower: ONE SAYS THE NUMBER, THE OTHER SAYS IT BACK. The cab of a control tower on the left, with a
// controller at the glass, and the nose of a plane on the right, with its pilot. Both wear a headset.
//
//   node assets/plates/src/tower.mjs

import { line, circle, rect, path_, hatch, writePlate } from "./lib.mjs";
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

/** A head in profile with a headset: s = 1 looks right, -1 looks left. (x, y): the middle of the head. */
function person(x, y, s, r = 23) {
  const X = (d) => x + s * d;
  // shoulders, neck, head
  con.push(`<path class="F" d="M${X(-40)},${y + 66}C${X(-40)},${y + 40} ${X(-22)},${y + 33} ${X(-9)},${y + 30}V${y + 16}H${X(9)}V${y + 30}C${X(24)},${y + 33} ${X(36)},${y + 42} ${X(38)},${y + 66}Z"/><circle class="F" cx="${x}" cy="${y}" r="${r}"/>`);
  main.push(path_(`M${X(-40)},${y + 66}C${X(-40)},${y + 40} ${X(-22)},${y + 33} ${X(-9)},${y + 30}L${X(-9)},${y + 19}`));
  main.push(path_(`M${X(38)},${y + 66}C${X(36)},${y + 42} ${X(24)},${y + 33} ${X(9)},${y + 30}L${X(9)},${y + 20}`));
  main.push(path_(`M${X(10)},${y + 20}C${X(17)},${y + 17} ${X(20)},${y + 12} ${X(20)},${y + 7}L${X(25)},${y + 4}L${X(20)},${y - 5}C${X(20)},${y - 18} ${X(8)},${y - r} ${X(-2)},${y - r}C${X(-15)},${y - r} ${X(-r)},${y - 13} ${X(-r)},${y}C${X(-r)},${y + 9} ${X(-17)},${y + 17} ${X(-9)},${y + 20}`));
  // the headset: band, cup, microphone
  main.push(path_(`M${X(-5)},${y - 4}C${X(-12)},${y - 22} ${X(-4)},${y - 31} ${X(4)},${y - 28}`));
  con.push(`<ellipse class="F" cx="${X(-5)}" cy="${y + 2}" rx="7" ry="9"/>`);
  main.push(`<ellipse pathLength="100" cx="${X(-5)}" cy="${y + 2}" rx="7" ry="9"/>`);
  main.push(path_(`M${X(-2)},${y + 11}C${X(6)},${y + 20} ${X(16)},${y + 18} ${X(22)},${y + 13}`), circle(X(25), y + 12, 3));
}

// ---------------------------------------------------------------- the tower: roof, glass, gallery, shaft
const c = 262, T = 664, B = 802; // the middle of the cab, the top and the bottom of its glass
const top = 138, low = 106; // half the glass, above and below
con.push(`<path class="F" d="M${c - top},${T}H${c + top}L${c + low},${B}H${c - low}Z"/>`);
person(c + 18, B - 70, 1, 23);
main.push(path_(`M${c - top},${T}L${c - low},${B}M${c + top},${T}L${c + low},${B}`));
for (const q of [-0.5, 0.52]) main.push(line(c + top * q, T, c + low * q, B));
det.push(path_(`M${c - 116},${B - 66}L${c - 92},${T + 14}M${c - 102},${B - 60}L${c - 84},${T + 26}`), path_(`M${c + 92},${T + 60}L${c + 108},${T + 14}`));
// roof
con.push(`<path class="F" d="M${c - 152},${T}L${c - 120},${T - 22}H${c + 120}L${c + 152},${T}Z"/>`);
main.push(path_(`M${c - 152},${T}L${c - 120},${T - 22}L${c + 120},${T - 22}L${c + 152},${T}Z`), line(c - 60, T - 22, c - 60, T - 46), line(c + 70, T - 22, c + 70, T - 38));
main.push(circle(c - 60, T - 49, 3));
det.push(hatch(c - 112, T - 18, 224, 14, 9, -50));
// the desk, the gallery with its rail, the shaft
con.push(`<path class="F" d="M${c - low - 6},${B}H${c + low + 6}V${B + 16}H${c - low - 6}Z"/><path class="F" d="M${c - 74},${B + 16}H${c + 74}L${c + 66},878H${c - 66}Z"/>`);
main.push(rect(c - low - 6, B, 2 * low + 12, 16, 2), path_(`M${c - 74},${B + 16}L${c - 66},878M${c + 74},${B + 16}L${c + 66},878`));
for (let i = -6; i <= 6; i++) det.push(line(c + i * 16, B + 3, c + i * 16, B + 13));
det.push(hatch(c + 30, B + 22, 34, 54, 8, -50), line(c - 72, B + 40, c + 72, B + 40));
main.push(line(110, 878, 440, 878));

// ---------------------------------------------------------------- the plane's nose, and the pilot
const y0 = 878;
con.push(`<path class="F" d="M1810,668C1700,668 1650,678 1600,704C1560,724 1500,758 1478,786C1466,802 1474,820 1500,828C1560,842 1660,850 1810,850Z"/>`);
main.push(path_("M1810,668C1700,668 1650,678 1600,704C1560,724 1500,758 1478,786C1466,802 1474,820 1500,828C1560,842 1660,850 1810,850"));
det.push(path_("M1516,754C1526,778 1528,802 1520,832"), path_("M1500,806C1600,822 1700,826 1810,826"));
// the cockpit's glass, with the pilot in it
con.push(`<path class="F" d="M1588,757L1640,698C1680,686 1716,684 1742,684V757Z"/>`);
person(1692, 724, -1, 21);
con.push(`<path class="F" d="M1560,757H1760V800H1560Z"/>`);
main.push(path_("M1588,757L1640,698C1680,686 1716,684 1742,684L1742,757Z"), line(1652, 694, 1640, 757));
det.push(path_("M1606,750L1640,710M1618,752L1638,728"));
main.push(path_("M1776,700L1810,700M1776,700L1776,812M1776,812L1810,812"));
det.push(hatch(1560, 832, 240, 14, 9, -50));
// its nose wheel, on the ground
main.push(path_("M1640,850L1640,862M1632,850L1632,862"), circle(1636, 868, 9), line(1440, y0, 1810, y0));
det.push(hatch(1446, y0 + 1, 360, 6, 9, -50), hatch(116, y0 + 1, 320, 6, 9, -50));

writePlate("tower", "A tower and a pilot, each with a headset", { con, main, det, acc, lbl });
onScreen("tower");
