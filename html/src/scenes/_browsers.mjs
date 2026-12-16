// The three browsers of the test, in the same three places in 10 and 11, with the version that ran
// and its year (lab/out.txt, 16 Dec 2026). WebKit is the engine inside Safari; the lab drives the one
// that macOS 15.4.1 brings with it.

export const NAMES = [
  ["Chrome", "159", "2026", 122],
  ["Firefox", "92", "2021", 700],
  ["Safari", "18.4, its engine", "2025", 1278],
];
export const namesCss = (sc) => `
${sc} .bn { position: absolute; top: 216px; font: var(--display-w) 74px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .bv { position: absolute; top: 296px; font: 500 21px/1.45 "JetBrains Mono", monospace; letter-spacing: .4px; color: var(--ink2); white-space: nowrap; }
`;
export const namesHtml = (id) => NAMES.map(([n, v, y, x], i) => `<div class="bn" id="${id}-bn${i}" style="left:${x}px">${n}</div><div class="bv" id="${id}-bv${i}" style="left:${x + 3}px" data-layout-allow-overlap>${v}<br>${y}</div>`).join("");
