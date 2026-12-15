// What frames 05 and 09 share: the close-up of the instrument, with your file on the left, the
// harness as a wall, and the model on the right. The words on the file are the lab's.
import { PL, box } from "./_mount.mjs";
import { INSIDE as G } from "../../assets/plates/src/inside-geo.mjs";
import { OLD } from "./_ten.mjs";

export const X = (x) => PL.x + x * PL.s, Y = (y) => PL.y + y * PL.s;
export const BALL = [X(G.cx), Y(G.cy), G.r * PL.s];
export const SLOT = Y(G.slotY), GATEY = Y(G.gateY);

export const insideCss = (sc) => `
${sc} .who { position: absolute; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .who.h { color: var(--link); }
${sc} .src { position: absolute; left: ${(X(G.sx) + 22).toFixed(1)}px; top: ${(Y(G.sy) + 24).toFixed(1)}px; font: 500 17px/30px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .src b { font-weight: 500; color: var(--muted); }
${sc} .plate-inside .K-sheet path:first-child { fill: var(--surface); }
${sc} .plate-inside .K-wall, ${sc} .plate-inside .K-gate, ${sc} .plate-inside .K-slot { color: var(--link); }
${sc} .plate-inside .K-walld { color: color-mix(in oklab, var(--link) 70%, var(--bg)); }
${sc} .plate-inside .K-sight, ${sc} .plate-inside .K-stop { color: var(--ink2); }
`;
export const insideHtml = (ctx, id) => `<div class="plate" id="${id}-p" style="${box(PL)}">${ctx.plate("inside")}</div>
<div class="src" id="${id}-src"><b>hello.py</b>
def greet(name):
    ${ctx.esc(OLD)}</div>
<div class="who" id="${id}-w1" style="left:${(X(G.fx)).toFixed(0)}px;top:${(Y(G.fy + G.fh) + 20).toFixed(0)}px">your folder</div>
<div class="who h" id="${id}-w2" style="right:${(1920 - X(G.cx - G.b) + 22).toFixed(0)}px;top:212px">the harness</div>
<div class="who" id="${id}-w3" style="left:${(BALL[0] - 200).toFixed(0)}px;width:400px;text-align:center;top:${(BALL[1] + BALL[2] + 30).toFixed(0)}px">the model</div>`;
