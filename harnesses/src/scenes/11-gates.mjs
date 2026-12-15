// 11 · Six say yes, four hold back. Ten gates, one for each harness, with the same slip waiting at
// each. Six bars swing and the line in the file fills. The four stay shut, each for its own reason:
// no form for editing, a file that is locked, and twice a person who is not there. This is where
// the six and the four of frame 02 come from. Numbers and defaults: FACTS.md, frame 11.
import { TEN } from "./_ten.mjs";
import { L, ONE, box, inkCss } from "./_mount.mjs";
import { cell, GATE as G } from "../../assets/plates/src/gates-geo.mjs";
import { slipPath } from "./_letter.mjs";

const WHY = {
  1: ["wants a person to say yes", "--permission-mode acceptEdits"],
  2: ["the folder is read only", "--sandbox workspace-write"],
  4: ["no editing tool offered", "--approval-mode auto_edit"],
  6: ["wants a person to say yes", "--yolo"],
};

export default {
  id: "11",
  css: `${inkCss("#s11")}
#s11 .plate-svg [class*="K-w"], #s11 .plate-svg [class*="K-b"], #s11 .plate-svg [class*="K-o"] { color: var(--link); }
#s11 .plate-svg [class*="K-v"] { color: color-mix(in oklab, var(--link) 60%, var(--bg)); }
#s11 .plate-svg [class*="K-f"] path:first-child { fill: var(--surface); }
#s11 .plate-svg [class*="K-o"] circle { fill: var(--bg); }
#s11 .plate-svg [class*="K-g"] path { fill: var(--surface); }
#s11 .go { stroke: var(--link); stroke-width: 2.4; }
#s11 .fill { fill: var(--ink); stroke: none; }
#s11 .why { stroke: var(--link); stroke-width: 2.6; }
#s11 .why .in { fill: var(--surface); }
#s11 .nm { position: absolute; font: 600 24px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s11 .nm span { font: 400 16px/1 "JetBrains Mono", monospace; color: var(--muted); margin-left: 12px; }
#s11 .wy { position: absolute; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .wy.no { color: var(--link); }
#s11 .sw { position: absolute; font: 500 16.5px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: nowrap; }
#s11 .n { position: absolute; top: 774px; font: var(--display-w) 124px/1 var(--display); color: var(--ink); }
#s11 .key { position: absolute; top: 826px; display: flex; gap: 12px; align-items: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s11 .key i { width: 30px; height: 16px; border: 2px solid var(--ink); border-radius: 4px; box-sizing: border-box; } #s11 .key i.f { background: var(--ink); }
#s11 .your { position: absolute; top: 792px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const [lx, ly, lw, lh] = G.line, mid = (G.open[0] + G.open[1]) / 2;
    let ink = "", text = "";
    TEN.forEach((h, i) => {
      const [x, y] = cell(i);
      text += `<div class="nm" id="s11-n${i}" style="left:${x}px;top:${y + 177}px">${h.name}<span>${h.ver}</span></div>`;
      if (h.did) {
        ink += `<rect class="fill" id="s11-l${i}" x="${x + lx}" y="${y + ly}" width="${lw}" height="${lh}" style="stroke-dasharray:none"/>
<path ${L} class="go" id="s11-a${i}" d="M${x + 296} ${y + mid}H${x + 94}M${x + 109} ${y + mid - 10}L${x + 94} ${y + mid}L${x + 109} ${y + mid + 10}"/>`;
        text += `<div class="wy" id="s11-y${i}" style="left:${x}px;top:${y + 211}px">changes it right away</div>`;
      } else {
        text += `<div class="wy no" id="s11-y${i}" style="left:${x}px;top:${y + 211}px">${WHY[i][0]}</div><div class="sw" id="s11-x${i}" style="left:${x}px;top:${y + 243}px">${ctx.esc(WHY[i][1])}${i === 6 ? '<span style="color:var(--muted);margin-left:14px">(from its source)</span>' : i === 2 ? '<span style="color:var(--muted)"> (docs)</span>' : ""}</div>`;
      }
    });
    // why each of the four stays shut
    const [gx, gy, gw, gh] = G.slip;
    { // no form for editing: the slip is only a dashed outline
      const [x, y] = cell(4), X = x + gx, Y = y + gy;
      let d = "";
      for (let a = X; a < X + gw - 3; a += 13) { const u = Math.min(7, X + gw - a); d += `M${a} ${Y}h${u}M${a} ${Y + gh}h${u}`; }
      for (let a = Y; a < Y + gh - 3; a += 13) { const u = Math.min(7, Y + gh - a); d += `M${X} ${a}v${u}M${X + gw} ${a}v${u}`; }
      ink += `<g class="why" id="s11-q4"><path ${L} d="${d}"/></g>`;
    }
    { // the folder is read only: a lock on the file
      const [x, y] = cell(2), X = x + 60, Y = y + 92;
      ink += `<g class="why" id="s11-q2"><path ${L} d="M${X + 8} ${Y}v-9a11 11 0 0 1 22 0v9"/><rect ${L} class="in" x="${X}" y="${Y}" width="38" height="30" rx="4"/><path ${L} d="M${X + 19} ${Y + 11}v8"/></g>`;
    }
    for (const i of [1, 6]) { // a person who is not there
      const [x, y] = cell(i), X = x + gx + gw / 2, Y = y + 2;
      ink += `<g class="why" id="s11-q${i}"><circle ${L} cx="${X}" cy="${Y + 11}" r="10.5"/><path ${L} d="M${X - 22} ${Y + 43}c0 -24 44 -24 44 0"/></g>`;
    }
    return `${ctx.fig(8, "ONE COMMAND, NOBODY AT THE KEYBOARD, DEFAULT SETTINGS, AS RUN · 14 AND 15 DEC 2026")}
<div class="plate" id="s11-p" style="${box(ONE)}">${ctx.plate("gates")}</div>
<svg class="ink" viewBox="0 0 1920 1080">${ink}</svg>
${text}
<div class="n" id="s11-six" style="left:120px">6</div><div class="your" id="s11-ys" style="left:196px">your six</div><div class="key" id="s11-ks" style="left:198px;top:842px"><i class="f"></i>CHANGED IT</div>
<div class="n" id="s11-c1" style="left:462px">1</div><div class="n" id="s11-c2" style="left:462px">2</div><div class="n" id="s11-c4" style="left:462px">4</div><div class="your" id="s11-yf" style="left:540px">your four</div><div class="key" id="s11-kf" style="left:542px;top:842px"><i></i>DID NOT</div>
<div class="small" id="s11-sm" style="left:804px;top:768px;white-space:pre">ONE SWITCH, SHOWN UNDER ITS NAME, LETS EACH OF THE FOUR MAKE IT.
IN THEIR OWN WINDOWS IT DIFFERS: CRUSH ASKS, CODEX EDITS INSIDE
THE PROJECT, CLAUDE CODE STARTS IN AUTO MODE. A RULE ON THE EDIT
TOOL DOES NOT STOP A SHELL COMMAND. ONLY A SANDBOX DOES.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s11-p .plate-svg");
    const grp = (key) => svg.querySelector(".K-" + key);
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle, .K-" + key + " rect"));
    const GRID = { x: 120, pitch: 342, rows: [206, 488] };
    const at = (i) => [GRID.x + GRID.pitch * (i % 5) - 160, GRID.rows[Math.floor(i / 5)] - 40]; // in plate units
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw(Array.from(svg.querySelectorAll(".L-con line")), S + 0.02, 0.5, 0.4);
    // ten gates, all shut, and the same slip at each
    for (let i = 0; i < 10; i++) {
      const t = S + 0.06 + i * 0.06;
      for (const key of ["f", "g"]) tl.fromTo(grp(key + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + (key === "g" ? 0.5 : 0));
      tl.fromTo(grp("o" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + 0.3);
      tl.fromTo(grp("b" + i), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t + 0.35);
      k.draw(part("f" + i), t, 0.5, 0.3);
      k.draw(part("l" + i), t + 0.3, 0.3, 0);
      k.draw(part("w" + i), t + 0.1, 0.5, 0.3);
      k.draw(part("v" + i), t + 0.4, 0.4, 0.3);
      k.draw(part("o" + i), t + 0.3, 0.2, 0);
      k.draw(part("b" + i), t + 0.35, 0.3, 0);
      k.draw(part("g" + i), t + 0.5, 0.4, 0);
      k.rise($("#s11-n" + i), t + 0.15, { y: 8, dur: 0.35 });
    }
    // six open
    const six = w("six") - 0.1;
    [0, 3, 5, 7, 8, 9].forEach((i, j) => {
      const t = six + j * 0.22, [x, y] = at(i);
      tl.fromTo(grp("b" + i), { rotation: 0, svgOrigin: `${x + 158} ${y + 126}` }, { rotation: -100, svgOrigin: `${x + 158} ${y + 126}`, duration: 0.4, ease: "power3.inOut", immediateRender: false }, t);
      tl.fromTo(grp("g" + i), { x: 0 }, { x: -150, duration: 0.55, ease: "power2.in", immediateRender: false }, t + 0.22);
      tl.fromTo(grp("g" + i), { opacity: 1 }, { opacity: 0, duration: 0.18, ease: "none", immediateRender: false }, t + 0.6);
      tl.fromTo($("#s11-l" + i), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.3, ease: "power3.out" }, t + 0.66);
      k.draw([$("#s11-a" + i)], t + 0.5, 0.4, 0);
      k.rise($("#s11-y" + i), t + 0.6, { y: 8, dur: 0.35 });
    });
    // four do not, each for its reason
    const why = (i, t0, t1) => {
      const q = $("#s11-q" + i);
      tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t0);
      k.draw(Array.from(q.querySelectorAll("path, rect, circle")), t0, 0.45, 0.2);
      k.rise($("#s11-y" + i), t0, { y: 8, dur: 0.4 });
      k.fade($("#s11-x" + i), t1, 0.4);
    };
    tl.fromTo(grp("g4"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("offers") - 0.1);
    why(4, w("offers") - 0.05, w("nobody"));
    why(2, w("keeps") - 0.05, w("read") + 0.2);
    why(1, w("two") - 0.05, w("person"));
    why(6, w("two") + 0.25, w("person") + 0.2);
    // and there they are
    const a = w("six", 1) - 0.2, b = w("four") - 0.2;
    k.rise($("#s11-ys"), a, { y: 14, dur: 0.45 });
    k.rise($("#s11-yf"), b, { y: 14, dur: 0.45 });
    // the count under them is built up as the reasons come: six at once, then one, and one, and two
    k.rise($("#s11-six"), six + 0.5, { y: 18, dur: 0.45 });
    k.rise($("#s11-ks"), six + 0.6, { y: 12, dur: 0.45 });
    const c1 = w("offers") + 0.05, c2 = w("keeps") + 0.05, c4 = w("two") + 0.05;
    k.rise($("#s11-c1"), c1, { y: 18, dur: 0.4 });
    k.rise($("#s11-kf"), c1 + 0.1, { y: 12, dur: 0.45 });
    [["#s11-c1", "#s11-c2", c2], ["#s11-c2", "#s11-c4", c4]].forEach(([from, to, t]) => {
      tl.fromTo($(from), { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, t);
      tl.fromTo($(to), { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, t + 0.02);
      tl.fromTo($(to), { y: 14 }, { y: 0, duration: 0.3, ease: "power3.out" }, t + 0.02);
    });
    k.fade($("#s11-sm"), w("nobody") + 0.3, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.seg.start + 0.75, vol: 0.2 },
      { name: "keys", at: ctx.word("six"), vol: 0.2 },
      { name: "tick", at: ctx.word("offers"), vol: 0.18 },
      { name: "lock", at: ctx.word("keeps"), vol: 0.22 },
      { name: "bell", at: ctx.word("two"), vol: 0.14 },
      { name: "seal", at: ctx.word("four"), vol: 0.2 },
    ];
  },
};
