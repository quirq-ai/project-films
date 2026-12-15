// 07 · Notes that never arrive. The letter again, with a page missing. Then one notes file
// (EXAMPLE), then the four that lay in the test folder, and which of them each harness put in its
// letter: a filled page was sent, an outlined one was not. The five choices are numbered in the
// order they turn up down the list. Numbers: FACTS.md, frame 07.
import { TEN } from "./_ten.mjs";
import { L, inkCss } from "./_mount.mjs";
import { letter, letterCss } from "./_letter.mjs";

const FILES = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", "CONVENTIONS.md"];
const CX = [518, 688, 858, 1028], NX = 1178, Y0 = 283, PITCH = 57.5;
const yRow = (i) => Y0 + i * PITCH;
// the five choices, numbered as they first appear in the list
const kind = [];
const seen = [];
for (const h of TEN) { const key = h.notes.join("+"); if (!seen.includes(key)) seen.push(key); kind.push([seen.indexOf(key) + 1, seen.length > kind.reduce((a, b) => Math.max(a, b[0]), 0)]); }
const LX = 1372, LY = 262, LH = 400;

export default {
  id: "07",
  css: `${inkCss("#s07")}${letterCss("#s07")}
#s07 .nm { position: absolute; left: 120px; font: 600 24px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s07 .vr { position: absolute; left: 326px; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s07 .fh { position: absolute; width: 190px; text-align: center; top: 222px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s07 .no { position: absolute; left: ${NX - 60}px; width: 120px; text-align: center; font: var(--display-w) 44px/1 var(--display); color: var(--link); }
#s07 .rule { stroke: var(--line); stroke-width: 1.4; }
#s07 .pg { stroke: var(--ink); stroke-width: 2; }
#s07 .pg.on { fill: var(--ink); }
#s07 .pg.off { stroke: var(--ink2); stroke-width: 1.6; }
#s07 .ring { stroke: var(--link); stroke-width: 3; }
#s07 .fc { stroke: var(--ink); stroke-width: 2.4; } #s07 .fc.f { fill: var(--surface); }
#s07 .fl { stroke: var(--ink2); stroke-width: 1.8; }
#s07 .miss { stroke: var(--link); stroke-width: 2.6; }
#s07 .gone { position: absolute; left: ${LX - 40}px; width: ${LH * 0.85 + 80}px; text-align: center; font: italic var(--serif-w) 36px/1.15 var(--serif); color: var(--link); white-space: nowrap; }
#s07 .card { position: absolute; left: 120px; top: 262px; width: 860px; height: 400px; }
#s07 .card svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linejoin: round; }
#s07 .card svg path { stroke-dasharray: 100 110; } #s07 .card svg .f { fill: var(--surface); }
#s07 .card b { position: absolute; left: 46px; top: 44px; font: 600 40px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s07 .card i { position: absolute; right: 78px; top: 56px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s07 .card p { position: absolute; left: 46px; font: var(--serif-w) 37px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s07 .lg { position: absolute; top: 854px; display: flex; align-items: center; gap: 12px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
#s07 .lg s { width: 18px; height: 24px; border: 2px solid var(--ink); box-sizing: border-box; text-decoration: none; } #s07 .lg s.f { background: var(--ink); }
`,
  html(ctx) {
    const page = (x, y, cls, id) => `<path ${L} class="pg ${cls}" id="${id}" d="M${x - 14} ${y - 19}H${x + 6}L${x + 14} ${y - 11}V${y + 19}H${x - 14}Z"/>`;
    const rows = TEN.map((h, i) => `<div class="nm" id="s07-n${i}" style="top:${(yRow(i) - 13).toFixed(1)}px">${h.name}</div><div class="vr" id="s07-v${i}" style="top:${(yRow(i) - 8).toFixed(1)}px">${h.ver}</div><div class="no" id="s07-k${i}" style="top:${(yRow(i) - 23).toFixed(1)}px">${kind[i][0]}</div>`).join("");
    const cells = TEN.map((h, i) => FILES.map((f, j) => page(CX[j], yRow(i), h.notes.includes(f) ? "on" : "off", `s07-p${i}${j}`)).join("")).join("");
    const rings = [0, 6, 9].map((i) => `<rect ${L} class="ring" id="s07-o${i}" x="${CX[0] - 38}" y="${(yRow(i) - 25).toFixed(1)}" width="${CX[3] - CX[0] + 76}" height="50" rx="25"/>`).join("");
    // the four files as they lay in the folder
    const four = CX.map((x, j) => { const X = x - 76, Y = 262, W = 152, H = 206, c = 28; return `<g id="s07-c${j}"><path ${L} class="fc f" d="M${X} ${Y}H${X + W - c}L${X + W} ${Y + c}V${Y + H}H${X}Z"/><path ${L} class="fc" d="M${X + W - c} ${Y}V${Y + c}H${X + W}"/>${[0.5, 0.72, 0.64, 0.74, 0.4, 0.68].map((u, n) => `<path ${L} class="fl" d="M${X + 20} ${Y + 48 + n * 26}h${(W * (n ? u : 0.5)).toFixed(0)}"/>`).join("")}</g>`; }).join("");
    const rules = TEN.map((_, i) => `<path ${L} class="rule" d="M120 ${(yRow(i) + PITCH / 2).toFixed(1)}H1236"/>`).join("");
    // the page that is not there
    const w = LH * 0.85, mx = LX + 34, my = LY + LH + 26, mh = 118;
    let d = "";
    for (let x = LX; x < LX + w - 4; x += 22) { const u = Math.min(12, LX + w - x).toFixed(0); d += `M${x.toFixed(0)} ${my}h${u}M${x.toFixed(0)} ${my + mh}h${u}`; }
    for (let y = my; y < my + mh - 4; y += 22) { const u = Math.min(12, my + mh - y); d += `M${LX} ${y}v${u}M${(LX + w).toFixed(0)} ${y}v${u}`; }
    const c = 44;
    return `${ctx.fig(5, "MEASURED FOR THE ARTICLE · AT DEFAULT SETTINGS · 14 AND 15 DEC 2026")}
<div id="s07-let" style="position:absolute;inset:0"><svg class="ink" viewBox="0 0 1920 1080">${letter(LX, LY, LH, { n: 1, id: "s07-l", sw: 0.95 })}<path ${L} class="miss" id="s07-miss" d="${d}"/></svg>
<div class="gone" id="s07-g1" style="top:${my + 36}px">a page left out</div></div>
<div class="card" id="s07-card"><svg viewBox="0 0 860 400"><path ${L} class="f" d="M1 1H${860 - c}L859 ${c}V399H1Z"/><path ${L} d="M${860 - c} 1V${c}H859"/></svg><b>AGENTS.md</b><i>EXAMPLE</i><p style="top:140px">Run the tests before you finish.</p><p style="top:216px">Ask before you add a library.</p><p style="top:292px">Write comments in plain English.</p></div>
<div id="s07-tab"><svg class="ink" viewBox="0 0 1920 1080"><g id="s07-rules">${rules}</g>${cells}${rings}${four}</svg>
${FILES.map((f, j) => `<div class="fh" id="s07-f${j}" style="left:${CX[j] - 95}px">${f}</div>`).join("")}
${rows}
<div class="fh" id="s07-fk" style="left:${NX - 95}px;color:var(--link)">CHOICE</div></div>
<div class="lg" id="s07-lg" style="left:${LX}px;top:214px"><s class="f"></s>SENT<s style="margin-left:14px"></s>NOT SENT</div>
<div class="small" id="s07-sm" style="left:120px;top:858px">MOST CAN BE TOLD TO READ OTHER FILES. THESE ARE THEIR DEFAULTS.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    // the letter, and the page that is not in it: in the middle until the notes come in
    tl.fromTo($("#s07-let"), { x: -582 }, { x: -582, duration: 0.1 }, S);
    tl.fromTo($("#s07-let"), { x: -582 }, { x: 0, duration: 0.75, ease: "power3.inOut", immediateRender: false }, w("projects") - 0.6);
    tl.fromTo($("#s07-l"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.08);
    k.draw($$("#s07-l path, #s07-l rect, #s07-l circle"), S + 0.1, 0.5, 0.8);
    tl.fromTo($("#s07-l .lt-n"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.7);
    const lo = w("leave") - 0.1;
    tl.fromTo($("#s07-miss"), { opacity: 0, y: -34 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, lo);
    tl.fromTo($("#s07-miss"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.rise($("#s07-g1"), w("out") - 0.15, { y: 12, dur: 0.45 });
    // one notes file
    const n = w("projects") - 0.25;
    tl.fromTo($("#s07-card"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, n);
    k.draw($$("#s07-card path"), n, 0.8, 0.2);
    const p = $$("#s07-card p");
    [w("notes"), w("notes") + 0.3, w("agents")].forEach((t, i) => k.rise(p[i], t - 0.05, { y: 10, dur: 0.4 }));
    k.fade($("#s07-card i"), w("notes"), 0.3);
    k.rise($("#s07-card b"), w("file") - 0.1, { y: 10, dur: 0.4 });
    // four such files: the card folds up into the first heading
    const fo = w("folder") - 0.2;
    tl.fromTo($("#s07-card"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, fo + 0.25);
    tl.fromTo($("#s07-card"), { x: 0, scale: 1 }, { x: 322, scale: 0.2, duration: 0.5, ease: "power2.inOut", immediateRender: false, transformOrigin: "0% 0%" }, fo);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, fo + 0.2);
    const file = (j) => (j ? w("four") - 0.1 + (j - 1) * 0.17 : fo + 0.3);
    [0, 1, 2, 3].forEach((j) => k.rise($("#s07-f" + j), file(j) - 0.05, { y: 12, dur: 0.4 }));
    [0, 1, 2, 3].forEach((j) => {
      const c = $("#s07-c" + j), t = file(j);
      tl.fromTo(c, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t);
      k.draw(Array.from(c.querySelectorAll("path")), t, 0.5, 0.25);
      tl.fromTo(c, { opacity: 1, y: 0, scale: 1 }, { opacity: 0, y: -60, scale: 0.35, duration: 0.4, ease: "power2.in", transformOrigin: "50% 0%", immediateRender: false }, w("ten") - 0.5 + j * 0.05);
    });
    // the ten
    const a = w("ten") - 0.2;
    k.draw($$("#s07-rules path"), a, 0.5, 0.5);
    for (let i = 0; i < 10; i++) {
      const t = a + 0.1 + i * 0.1;
      k.rise($("#s07-n" + i), t, { y: 8, dur: 0.35 });
      k.fade($("#s07-v" + i), t + 0.1, 0.3);
      for (let j = 0; j < 4; j++) {
        const g = $(`#s07-p${i}${j}`);
        tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + 0.1 + j * 0.05);
        tl.fromTo(g, { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
      }
    }
    k.fade($("#s07-lg"), a + 0.4, 0.4);
    // five choices
    const five = w("five") - 0.1;
    k.rise($("#s07-fk"), five - 0.1, { y: 8, dur: 0.35 });
    const kinds = [1, 2, 3, 4, 5, 3, 1, 3, 3, 1];
    kinds.forEach((c, i) => k.pop($("#s07-k" + i), five + (c - 1) * 0.2, { dur: 0.4, from: 0.5 }));
    // three sent none
    const th = w("three") - 0.1;
    [0, 6, 9].forEach((i, n2) => {
      k.draw([$("#s07-o" + i)], th + n2 * 0.18, 0.5, 0);
    });
    k.fade($("#s07-sm"), w("none") - 0.2, 0.5);
    // it never sees them
    const nv = w("never") - 0.1;
    tl.fromTo($("#s07-miss"), { scale: 1 }, { scale: 1.06, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "50% 50%", immediateRender: false }, nv);
    k.pulseMeter(w("follow"), 1.2);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("leave"), vol: 0.22 },
      { name: "pencil", at: ctx.word("projects") - 0.2, vol: 0.16 },
      { name: "page", at: ctx.word("folder") - 0.15, vol: 0.18 },
      { name: "keys", at: ctx.word("ten") - 0.2, vol: 0.14 },
      { name: "tick", at: ctx.word("five"), vol: 0.2 },
      { name: "tick", at: ctx.word("none"), vol: 0.2 },
    ];
  },
};
