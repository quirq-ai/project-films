// The looks, counted. Left: 240 by 120 dots, 28,800 of them, one for every second of eight hours.
// A line of dots is a minute, a square is an hour. Right: the same eight hours, and two looks.
import { stageCss } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const PITCH = 4, SQ = 60 * PITCH, G = 16, L = { x: 120, y: 372 }, R = { x: 1206, y: 372, s: 141, g: 10 };
const sq = (i, o, s, g) => [o.x + (i % 4) * (s + g), o.y + Math.floor(i / 4) * (s + g)];
const [rx1, ry1] = [R.x + 4 * R.s + 3 * R.g, R.y + 2 * R.s + R.g];
const WAIT = [["8 SECONDS", "sec"], ["8 HOURS", "hrs"], ["8 YEARS", "yrs"]], WY = 716;
export default {
  id: "12",
  css: `${stageCss("#s12")}
#s12 .num { font-size: 126px; top: 234px; }
#s12 .num.ok { color: var(--link); }
#s12 .sq { fill: color-mix(in oklab, var(--ink) 3%, transparent); stroke: var(--con); stroke-width: 1.5; }
#s12 .dot { fill: var(--ink); stroke: none; }
#s12 .look { fill: var(--link); stroke: none; }
#s12 .rng { stroke: var(--link); stroke-width: 3; }
#s12 svg text { font: 500 18px "JetBrains Mono", monospace; letter-spacing: 1.6px; fill: var(--ink); }
#s12 .wt { position: absolute; left: ${R.x}px; width: ${rx1 - R.x}px; height: 52px; border-top: 1.5px solid var(--con); }
#s12 .wt span { position: absolute; left: 2px; top: 17px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); white-space: nowrap; }
#s12 .wt b { position: absolute; right: 6px; top: 2px; font: var(--display-w) 52px/1 var(--display); color: var(--link); }`,
  html(ctx) {
    const left = Array.from({ length: 8 }, (_, i) => { const [x, y] = sq(i, L, SQ, G); return `<rect class="sq" x="${x - 1}" y="${y - 1}" width="${SQ + 2}" height="${SQ + 2}"/><rect id="s12-h${i}" x="${x}" y="${y}" width="${SQ}" height="0" fill="url(#s12-dots)" stroke="none"/>`; }).join("");
    const right = Array.from({ length: 8 }, (_, i) => { const [x, y] = sq(i, R, R.s, R.g); return `<rect class="sq" x="${x}" y="${y}" width="${R.s}" height="${R.s}"/>`; }).join("");
    const look = (id, x, y) => `<g id="s12-${id}"><circle class="look" cx="${x}" cy="${y}" r="6"/><circle class="rng" cx="${x}" cy="${y}" r="17"/></g>`;
    return `${ctx.fig(7, "EIGHT HOURS, SWITCHED ON")}
<svg class="ov" viewBox="0 0 1600 1000"><defs><pattern id="s12-dots" width="${PITCH}" height="${PITCH}" patternUnits="userSpaceOnUse"><rect class="dot" x="0.7" y="0.7" width="2.6" height="2.6" rx="1.1"/></pattern></defs><g id="s12-left">${left}</g><g id="s12-right">${right}</g>
${look("la", R.x, R.y)}${look("lb", rx1, ry1)}<g id="s12-ta"><text x="${R.x + 28}" y="${R.y + 27}">THE TAP</text></g><g id="s12-tb"><text x="${rx1 - 28}" y="${ry1 + 27}" text-anchor="end">YOUR RETURN</text></g></svg>
<div class="lab" data-layout-allow-overlap id="s12-n0" style="left:${L.x}px;top:212px">THE SERVER THAT COUNTS</div><div class="num" data-layout-allow-overlap id="s12-num" style="left:${L.x - 4}px">28,800</div>
<div class="nt" id="s12-dotn" style="left:466px;top:262px">EVERY DOT IS ONE LOOK,<br>EVERY SQUARE IS ONE HOUR</div>
<div class="nt" id="s12-fair" style="left:800px;top:262px">COUNTING IS NOT SLOW.<br>IT STOPS WHEN THE SERVER DOES</div>
<div class="lab" data-layout-allow-overlap id="s12-n1" style="left:${R.x}px;top:212px">THE SERVER WITH ONE NUMBER</div><div class="num ok" data-layout-allow-overlap id="s12-two" style="left:${R.x - 4}px">2</div>
<div class="nt" id="s12-tap" style="left:${R.x + 112}px;top:262px">WITH THE TAP AND YOUR RETURN,<br>28,802 AND 2</div>
${WAIT.map(([t, id], i) => `<div class="wt" id="s12-${id}" style="top:${WY + i * 52}px"><span>${t}</span><b data-layout-allow-overlap id="s12-${id}2">2</b></div>`).join("")}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const a = w("looks"), b = w("times") + 0.1, num = X.id("num");
    X.note([X.id("n0"), X.id("n1")], S + 0.04, null);
    k.fade([X.id("left"), X.id("right")], S + 0.1, 0.45);
    X.note(X.id("dotn"), S + 0.5, null);
    X.note(num, a - 0.15, null, { y: 16 });
    // one line of dots is one minute: 480 lines, 28,800 looks
    const sqs = Array.from({ length: 8 }, (_, i) => X.id("h" + i));
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - a) / (b - a))), lines = Math.round(480 * u);
      sqs.forEach((r, i) => r.setAttribute("height", String(4 * Math.max(0, Math.min(60, lines - 60 * i)))));
      const s = (lines * 60).toLocaleString("en-US");
      if (num.textContent !== s) num.textContent = s;
    });
    // the other one: at the tap, and when you come back
    X.note([X.id("la"), X.id("ta")], w("looks", 1) - 0.05, null, { y: 0 });
    X.note([X.id("lb"), X.id("tb")], w("twice") - 0.02, null, { y: 0 });
    X.note(X.id("two"), w("twice") - 0.02, null, { y: 16 });
    X.note(X.id("tap"), w("twice") + 0.25, null);
    // any wait
    X.note(X.id("hrs"), w("Make") - 0.05, null, { y: 8 });
    X.note(X.id("sec"), w("eight", 1) - 0.08, null, { y: 8 });
    X.note(X.id("yrs"), w("eight", 2) - 0.08, null, { y: 8 });
    const two = [X.id("sec2"), X.id("hrs2"), X.id("yrs2")];
    X.op(two, [[S, 0], [w("still") - 0.02, 1, 0.25]]);
    X.pulse(two, [w("twice", 1) - 0.02], { to: 1.22 });
    X.note(X.id("fair"), w("Make") + 0.1, null);
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("looks"), vol: 0.22 }, { name: "tick", at: ctx.word("looks", 1), vol: 0.4 }, { name: "tick", at: ctx.word("twice"), vol: 0.4 }, { name: "seal", at: ctx.word("twice", 1), vol: 0.26 }],
};
