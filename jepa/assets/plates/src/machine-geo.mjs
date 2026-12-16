// The machine: a small bench instrument that looks at a picture through a lens and writes a card
// of eight numbers. Drawn from the side, lens to the left, in a 400 by 320 box. The helper is the
// same drawing, because it is the same machine.

const n = (v) => Math.round(v * 10) / 10;
const P = (x, y) => `${n(x)},${n(y)}`;

const gear = (cx, cy, r, teeth, t = 4.5) => {
  let d = "";
  const N = teeth * 4;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, rr = i % 4 < 2 ? r + t : r;
    d += `${i ? "L" : "M"}${P(cx + rr * Math.cos(a), cy + rr * Math.sin(a))}`;
  }
  return d + "Z";
};

/** Layers of the machine: m (outline), d (detail), each a list of svg strings; the wheels and the glass apart. */
export function machineSvg({ lod = 2 } = {}) {
  const o = [];
  // the plank and its feet
  o.push(`<rect class="fb m" x="66" y="302" width="46" height="10" rx="3"/><rect class="fb m" x="304" y="302" width="46" height="10" rx="3"/>`);
  o.push(`<rect class="fb m" x="40" y="286" width="336" height="16" rx="5"/>`);
  if (lod) o.push(`<path class="d" d="M58,294H150M168,294H262M282,294H358"/>`);
  // the rail the lens slides on
  o.push(`<rect class="fb m" x="96" y="266" width="106" height="10" rx="2"/>`);
  if (lod > 1) { let d = ""; for (let x = 104; x < 196; x += 8) d += `M${x},266v5`; o.push(`<path class="d" d="${d}"/>`); }
  // bellows
  const K = 8, top = [], bot = [];
  let folds = "";
  for (let i = 0; i <= K; i++) {
    const x = 198 - (88 * i) / K, h = 82 - (30 * i) / K + (i % 2 ? -5 : 3);
    top.push([x, 188 - h]); bot.unshift([x, 188 + h]);
    if (i && i < K && (lod > 1 || i % 2 === 0)) folds += `M${P(x, 188 - h)}V${n(188 + h)}`;
  }
  o.push(`<path class="fb m" d="M${[...top, ...bot].map(([x, y]) => P(x, y)).join("L")}Z"/><path class="d" d="${folds}"/>`);
  // the lens board, the barrel, the ring
  o.push(`<rect class="fb m" x="98" y="120" width="14" height="148" rx="4"/>`);
  o.push(`<rect class="fb m" x="60" y="148" width="38" height="80" rx="3"/>`);
  if (lod) o.push(`<path class="d" d="M70,149V227M79,149V227M88,149V227"/>`);
  o.push(`<rect class="fb m" x="44" y="138" width="17" height="100" rx="5"/>`);
  o.push(`<path class="fb m eye" d="M44,148C28,160 28,216 44,228Z"/>`);
  if (lod > 1) o.push(`<path class="d" d="M38.5,168C35.5,180 35.5,192 37.5,202"/>`);
  // the box
  o.push(`<path class="fb m" d="M262,92C262,70 306,70 306,92Z"/><circle class="fb m" cx="284" cy="68" r="6"/>`);
  o.push(`<rect class="fb m" x="198" y="92" width="172" height="194" rx="9"/>`);
  if (lod) o.push(`<rect class="d" x="210" y="104" width="148" height="170" rx="4"/>`);
  if (lod > 1) {
    let d = "";
    for (const [x, y] of [[217, 111], [351, 111], [217, 267], [351, 267]]) d += `M${x - 3},${y}a3,3 0 1,0 6,0a3,3 0 1,0 -6,0`;
    o.push(`<path class="d" d="${d}"/>`);
    // the shaded side of the box
    d = "";
    for (let y = 124; y < 258; y += 7) d += `M336,${y}H358`;
    o.push(`<path class="d s" d="${d}"/>`);
  }
  // the wheels behind a round glass
  o.push(`<circle class="fb m" cx="274" cy="174" r="47"/>`);
  if (lod) o.push(`<circle class="d" cx="274" cy="174" r="41"/>`);
  o.push(`<g class="wheel w1" data-c="262 182"><path class="d" d="${gear(262, 182, 19, 10)}"/><circle class="d" cx="262" cy="182" r="5"/></g>`);
  o.push(`<g class="wheel w2" data-c="292 156"><path class="d" d="${gear(292, 156, 11.5, 7, 4)}"/><circle class="d" cx="292" cy="156" r="3.4"/></g>`);
  // the plate under the glass, and the slot the card comes out of
  o.push(`<rect class="d" x="234" y="238" width="80" height="22" rx="3"/>`);
  if (lod > 1) o.push(`<path class="d" d="M246,246H302M246,252H288"/>`);
  o.push(`<rect class="fb m" x="370" y="146" width="13" height="88" rx="4"/>`);
  if (lod) o.push(`<path class="d" d="M376.5,154V226"/>`);
  return o.join("");
}
