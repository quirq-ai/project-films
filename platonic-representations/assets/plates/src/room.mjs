// Plate "room" (frame 18): the photo that a caption has to describe. EXAMPLE. Every thing in it
// is its own keyed group, so that a caption can light what it names and leave the rest grey:
// chair (with the violin), cat, stand, clock, rug, window. The picture fills x 0 to 960, y 60
// to 830 of the sheet.

import { appendKeyed } from "./keyed.mjs";
import { P, circle, line, path_, r1, rect, writePlate } from "./lib.mjs";
import { draw } from "./things.mjs";

export const PHOTO = { x: 0, y: 60, w: 960, h: 770 };
const FLOOR = 618;

writePlate("room", "A photo, as an engraving", {
  main: [rect(PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h)],
  det: [
    line(0, FLOOR, 960, FLOOR), line(0, FLOOR - 16, 960, FLOOR - 16),
    // wallpaper, sparse, and the boards of the floor
    path_(Array.from({ length: 23 }, (_, i) => `M${P(22 + i * 42, 78 + (i % 2) * 26)}v14M${P(22 + i * 42, 470 + (i % 2) * 34)}v14`).join("")),
    path_([[0, 700, 150, FLOOR], [0, 826, 290, FLOOR], [196, 830, 400, FLOOR], [470, 830, 506, FLOOR], [744, 830, 612, FLOOR], [960, 812, 720, FLOOR], [960, 704, 836, FLOOR]].map(([a, b, c, d]) => `M${P(a, b)}L${P(c, d)}`).join("")),
  ],
});

const stripes = Array.from({ length: 12 }, (_, i) => { const t = (i + 0.5) / 12; return `M${P(176 + 500 * t + 18, 702)}L${P(110 + 660 * t, 806)}`; }).join("");
// the sheet music: staves and a few notes
const stave = (y) => [0, 1, 2, 3, 4].map((i) => `M${P(676, y + i * 5.4)}L${P(764, y + 3 + i * 5.4)}M${P(784, y + 3.6 + i * 5.4)}L${P(876, y + 6.6 + i * 5.4)}`).join("");
const NOTES = [[692, 4], [710, 10], [728, 2], [748, 14], [800, 8], [820, 0], [842, 12], [862, 5]];
const noteAt = (x, y, dy) => `${`<ellipse cx="${x}" cy="${r1(y + dy + 6)}" rx="4.4" ry="3.4"/>`}${path_(`M${P(x + 4.2, y + dy + 5)}V${r1(y + dy - 12)}`)}`;

appendKeyed("room", {
  rug: {
    w: 2.3,
    items: [`<path class="cover" d="M${P(176, 694)}L${P(694, 694)}L${P(790, 812)}L${P(84, 812)}Z"/>`, `<g stroke-width="5" class="tone">${path_(stripes)}</g>`, `<g stroke-width="1.5">${path_(Array.from({ length: 24 }, (_, i) => `M${P(88 + i * 30, 813)}v9`).join(""))}</g>`],
  },
  window: {
    w: 2.5,
    items: [
      rect(58, 118, 232, 306), rect(70, 130, 220 - 12, 282), line(174, 130, 174, 412), line(70, 262, 278, 262), `<path class="cover" d="M${P(44, 424)}H304V442H44Z"/>`,
      `<g stroke-width="1.4">${path_(`M${P(70, 372)}C${P(110, 336)} ${P(150, 350)} ${P(190, 362)}C${P(220, 372)} ${P(250, 344)} ${P(278, 348)}`)}${circle(232, 196, 22)}${path_([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return `M${P(232 + 29 * Math.cos(a), 196 + 29 * Math.sin(a))}L${P(232 + 39 * Math.cos(a), 196 + 39 * Math.sin(a))}`; }).join(""))}${path_(`M${P(86, 152)}l40 40M${P(86, 176)}l22 22M${P(86, 286)}l32 32`)}</g>`,
      `<g stroke-width="1.5" class="tone">${path_(`M${P(300, 180)}L${P(420, 600)}M${P(300, 246)}L${P(384, 600)}M${P(300, 312)}L${P(346, 600)}`)}</g>`,
    ],
  },
  clock: {
    w: 2.5,
    items: [circle(540, 166, 56), circle(540, 166, 47), path_(`M${P(540, 166)}L${P(540, 132)}`), path_(`M${P(540, 166)}L${P(518, 184)}`), `<g stroke-width="1.5">${path_(Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M${P(540 + 41 * Math.cos(a), 166 + 41 * Math.sin(a))}L${P(540 + 35 * Math.cos(a), 166 + 35 * Math.sin(a))}`; }).join(""))}</g>`],
  },
  stand: {
    w: 2.5,
    items: [
      path_(`M${P(778, 470)}V688`), path_(`M${P(770, 470)}V600M${P(786, 470)}V600`), path_(`M${P(778, 640)}L${P(706, 742)}`), path_(`M${P(778, 640)}L${P(858, 736)}`), path_(`M${P(778, 640)}L${P(790, 764)}`),
      `<path class="cover" d="M${P(652, 296)}L${P(898, 304)}L${P(912, 462)}L${P(640, 452)}Z"/>`, `<path class="cover" d="M${P(630, 452)}L${P(920, 463)}L${P(918, 478)}L${P(628, 467)}Z"/>`,
      `<path class="cover" d="M${P(666, 276)}L${P(772, 280)}L${P(774, 450)}L${P(660, 446)}Z"/>`, `<path class="cover" d="M${P(776, 280)}L${P(882, 284)}L${P(890, 454)}L${P(778, 450)}Z"/>`,
      `<g stroke-width="1.2">${[300, 342, 384].map((y) => path_(stave(y)) + NOTES.map(([x, d], i) => noteAt(x, y, (d + i * 3 + y) % 18)).join("")).join("")}</g>`,
    ],
  },
  cat: {
    w: 2.4,
    items: [
      `<path class="cover" d="M${P(352, 742)}C${P(340, 706)} ${P(378, 678)} ${P(428, 680)}C${P(486, 682)} ${P(518, 708)} ${P(510, 740)}C${P(504, 758)} ${P(470, 762)} ${P(436, 762)}L${P(388, 762)}C${P(368, 762)} ${P(356, 756)} ${P(352, 742)}Z"/>`,
      `<path class="cover" d="M${P(344, 744)}C${P(336, 728)} ${P(342, 716)} ${P(350, 712)}L${P(352, 694)}L${P(368, 706)}C${P(376, 704)} ${P(384, 705)} ${P(390, 708)}L${P(406, 698)}L${P(404, 718)}C${P(410, 730)} ${P(404, 746)} ${P(392, 752)}C${P(376, 758)} ${P(354, 756)} ${P(344, 744)}Z"/>`,
      path_(`M${P(510, 738)}C${P(520, 764)} ${P(470, 772)} ${P(424, 768)}C${P(400, 766)} ${P(392, 762)} ${P(398, 757)}`),
      `<g stroke-width="1.5">${path_(`M${P(354, 730)}q7 5 14 0M${P(380, 731)}q7 5 14 0M${P(370, 739)}l4 3l4 -3M${P(336, 736)}l-18 -3M${P(337, 741)}l-18 3M${P(410, 736)}l17 -3M${P(409, 741)}l17 3`)}${path_(Array.from({ length: 9 }, (_, i) => `M${P(500 - i * 4, 702 + i * 5)}l-13 -3`).join(""))}${path_(`M${P(430, 690)}q10 10 6 24M${P(454, 692)}q10 10 6 24M${P(478, 698)}q8 9 5 20`)}</g>`,
    ],
  },
  chair: {
    w: 2.6,
    items: [
      // back legs, seat, front legs, back posts and rails
      path_(`M${P(352, 604)}V690M${P(364, 604)}V690`), path_(`M${P(496, 604)}V690M${P(508, 604)}V690`),
      `<path class="cover" d="M${P(346, 282)}L${P(360, 282)}L${P(364, 560)}L${P(350, 560)}Z"/>`, `<path class="cover" d="M${P(502, 282)}L${P(516, 282)}L${P(512, 560)}L${P(498, 560)}Z"/>`,
      `<path class="cover" d="M${P(338, 270)}C${P(400, 250)} ${P(462, 250)} ${P(524, 270)}L${P(522, 306)}C${P(462, 288)} ${P(400, 288)} ${P(340, 306)}Z"/>`,
      path_(`M${P(362, 388)}H500M${P(362, 400)}H500`),
      `<path class="cover" d="M${P(348, 548)}L${P(514, 548)}L${P(548, 596)}L${P(314, 596)}Z"/>`, `<path class="cover" d="M${P(314, 596)}H548V614H314Z"/>`,
      `<path class="cover" d="M${P(318, 614)}H334L${P(332, 776)}H320Z"/>`, `<path class="cover" d="M${P(528, 614)}H544L${P(542, 776)}H530Z"/>`, path_(`M${P(333, 668)}H529M${P(333, 679)}H529`),
      `<g stroke-width="1.3">${path_(Array.from({ length: 13 }, (_, i) => `M${P(336 + i * 16, 590)}l${r1(5 - i * 0.8)} -${26 + (i % 2) * 8}`).join(""))}</g>`,
      draw("violin", { x: 434, y: 424, h: 326, rot: 9, sw: 2.5 }),
    ],
  },
});
