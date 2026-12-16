// The three guesses, drawn small: letters that point back, an eye that lets dots fall, pictures
// one behind the other that hardly differ. Each fills a box 190 wide and 140 high, with its own
// strokes (pathLength 100, drawn on by the scene). Frame 10 uses all three.

const q = `pathLength="100"`;
const n = (v) => +v.toFixed(1);
const P = (d, c = "") => `<path ${q}${c ? ` class="${c}"` : ""} d="${d}"/>`;
const R = (x, y, w, h, c = "", r = 3) => `<rect ${q}${c ? ` class="${c}"` : ""} x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;

// three letters on blocks; where they come again there are only empty places and an arrow back
const again = () => {
  const x = (i) => 4 + i * 29, X = (i) => 102 + i * 29, y = 74;
  const t = ["t", "h", "e"].map((c, i) => `<text x="${x(i) + 13}" y="${y + 21}">${c}</text>`).join("");
  return [0, 1, 2].map((i) => R(x(i), y, 26, 32)).join("") + t + [0, 1, 2].map((i) => R(X(i), y, 26, 32, "dash")).join("") +
    P(`M${X(1) + 13} ${y - 8}C${X(1) - 6} 18 ${x(1) + 32} 18 ${x(1) + 13} ${y - 10}M${x(1) + 8} ${y - 25}L${x(1) + 13} ${y - 9}L${x(1) + 28} ${y - 17}`, "a") + P(`M4 ${y + 42}H187`, "th");
};

// the eye of frame 04, small; the fine dots fall before they reach it
const eye = () => {
  const c = [132, 66], R1 = 25, r = 11;
  const rays = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI; return `M${n(c[0] + (r + 3) * Math.cos(a))} ${n(c[1] + (r + 3) * Math.sin(a))}L${n(c[0] + (R1 - 4) * Math.cos(a))} ${n(c[1] + (R1 - 4) * Math.sin(a))}`; }).join("");
  const hatch = [-8, -4, 0, 4, 8].map((d) => { const h = Math.sqrt(r * r - d * d) * 0.98; return `M${n(c[0] + d * 0.707 - h * 0.707)} ${n(c[1] + d * 0.707 + h * 0.707)}L${n(c[0] + d * 0.707 + h * 0.707)} ${n(c[1] + d * 0.707 - h * 0.707)}`; }).join("");
  const dots = [[8, 46], [8, 66], [8, 86], [28, 51], [28, 66], [28, 81], [48, 56], [48, 66], [48, 76]].map(([x, y]) => `<circle class="f" cx="${x}" cy="${y}" r="4.4"/>`).join("");
  const fine = [[14, 122], [26, 126], [37, 121], [49, 126], [60, 122], [71, 126]].map(([x, y]) => `<circle class="fa" cx="${x}" cy="${y}" r="2.8"/>`).join("");
  return P("M72 70Q128 14 186 70") + P("M72 70Q128 118 186 70") + `<circle ${q} cx="${c[0]}" cy="${c[1]}" r="${R1}"/><circle ${q} cx="${c[0]}" cy="${c[1]}" r="${r}"/>` + P(rays, "th") + P(hatch, "th") + P("M84 46Q128 2 176 44", "th") + P("M8 98V112M28 94V112M48 90V112", "a thin") + dots + fine;
};

// three pictures of a film, one behind the other: the ball has moved a little
const frames = () => {
  const f = (i) => { const x = 8 + i * 30, y = 44 - i * 18; const holes = Array.from({ length: 7 }, (_, j) => `M${x + 7 + j * 16} ${y + 6}h6M${x + 7 + j * 16} ${y + 72}h6`).join(""); return `<g>${`<rect ${q} class="pg" x="${x}" y="${y}" width="114" height="78" rx="3"/>`}${P(holes, "th")}${P(`M${x + 3} ${y + 56}H${x + 111}`, "th")}<circle ${q} cx="${x + 46 + (2 - i) * -3}" cy="${y + 46}" r="10"/></g>`; };
  return [2, 1, 0].map(f).join("") + `<circle ${q} class="a was" cx="60" cy="90" r="10"/>`;
};

export const GUESS = { again: again(), eye: eye(), frames: frames() };
export const guessCss = (sc) => `
${sc} .gs { position: absolute; width: 190px; height: 140px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
${sc} .gs path, ${sc} .gs rect, ${sc} .gs circle { stroke-dasharray: 100 110; }
${sc} .gs .th { stroke: var(--ink2); stroke-width: 1.3; } ${sc} .gs .a { stroke: var(--link); stroke-width: 2.8; } ${sc} .gs .thin { stroke-width: 1.8; }
${sc} .gs .dash { stroke: color-mix(in oklab, var(--link) 70%, var(--bg)); stroke-width: 1.8; }
${sc} .gs .pg { fill: var(--surface); } ${sc} .gs .was { stroke-width: 2; }
${sc} .gs .f { fill: var(--ink); stroke: none; } ${sc} .gs .fa { fill: var(--link); stroke: none; }
${sc} .gs text { font: 500 20px/1 "JetBrains Mono", monospace; fill: var(--ink); stroke: none; text-anchor: middle; }
`;
