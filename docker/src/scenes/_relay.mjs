// The relay, as the scenes use it: one long sheet that the camera pans along, with the stations'
// names under the floor and the carrier on the wire. Everything that moves with the camera is in
// #sNN-rel; its x is the camera.
import { ST, FLOOR, WIRE } from "../../assets/plates/src/relay-geo.mjs";
import { carrier } from "../../assets/plates/src/figures.mjs";
import { pencil, pencilCss } from "./_mount.mjs";

export const S = 0.94, TOP = 103;
export const FULL = 208; // the camera's x with all five stations in view
export const WY = Math.round(TOP + WIRE * S), FY = Math.round(TOP + FLOOR * S); // wire and floor on screen
export const sx = (i) => Math.round(ST[i - 1] * S); // a station, on the sheet
export const NAMES = ["docker", "dockerd", "containerd", "containerd-shim", "runc"];

export const relayCss = (sc) => `${pencilCss(sc)}
${sc} .rv { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(90deg, transparent 50px, #000 150px, #000 1770px, transparent 1870px); mask-image: linear-gradient(90deg, transparent 50px, #000 150px, #000 1770px, transparent 1870px); }
${sc} .rel { position: absolute; left: 0; top: ${TOP}px; width: ${1600 * S}px; height: ${1000 * S}px; }
${sc} .plate-relay .K { color: var(--ink); }
${sc} .plate-relay .K .solid { fill: var(--bg); }
${sc} .plate-relay .K-rays, ${sc} .plate-relay .K-lever, ${sc} .plate-relay .K-piece { color: var(--link); }
${sc} .plate-relay .K-home, ${sc} .plate-relay .K-mine { display: none; } /* your shell's booth: only once runc has gone (19, 20) */
${sc} .lb { position: absolute; top: ${FY - TOP + 20}px; width: 300px; margin-left: -150px; text-align: center; white-space: nowrap; }
${sc} .lb b { font: var(--display-w) 42px/1 var(--display); color: var(--ink); }
${sc} .lb em { font: var(--display-w) 42px/1 var(--display); color: var(--link); margin-right: 12px; }
${sc} .lb i { display: block; margin-top: 5px; font: italic var(--serif-w) 25px/1.1 var(--serif); color: var(--ink2); }
${sc} .car { position: absolute; left: 0; top: ${Math.round(WIRE * S)}px; width: 1px; height: 1px; overflow: visible; color: var(--link); }
${sc} .car path, ${sc} .car circle { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
${sc} .car .f path { fill: color-mix(in oklab, var(--link) 14%, var(--bg)); stroke: none; }
${sc} .car text { fill: currentColor; stroke: var(--bg); stroke-width: 8px; paint-order: stroke; stroke-linejoin: round; font: 600 23px/1 "JetBrains Mono", monospace; }
${sc} .car text.in { font: var(--display-w) 46px/1 var(--display); stroke: none; }
${sc} .hd { position: absolute; left: 118px; top: 196px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
`;

/** The carrier: wheels at (0, 0) on the wire. `tag` hangs under it; `inside` is drawn in its cup. */
export const car = (id, { tag = "", inside = "" } = {}) => {
  const c = carrier(0, 0, S * 1.12);
  return `<svg class="car" id="${id}" viewBox="0 0 1 1"><g class="f">${c.fill}</g>${c.main.join("")}${c.det.join("")}${inside ? `<text class="in" id="${id}-in" x="0" y="88" text-anchor="middle">${inside}</text>` : ""}${tag ? `<text id="${id}-tag" x="60" y="72" data-layout-allow-overlap data-layout-allow-overflow>${tag}</text>` : ""}</svg>`;
};

/** The sheet. labels: { 1: ["docker", "role"], ... }; cars: the carriers on its wire; next: the
 *  stations still to come, which stand there in pencil until the ink goes over them. */
export const relay = (ctx, p, { labels = {}, cars = "", next = [] }) => `<div class="rv"><div class="rel" id="${p}-rel" data-st="${[1, 2, 3, 4, 5].map(sx).join(",")}">${next.length ? pencil(ctx, p, "relay", next) : ""}${ctx.plate("relay")}
${Object.entries(labels).map(([i, [name, role]]) => `<div class="lb" id="${p}-l${i}" style="left:${sx(Number(i))}px"><em id="${p}-n${i}">${i}</em><b id="${p}-b${i}">${name}</b>${role ? `<i id="${p}-r${i}">${role}</i>` : ""}</div>`).join("\n")}
${cars}</div></div>`;
