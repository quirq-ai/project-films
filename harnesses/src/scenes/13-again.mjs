// 13 · It forgets between steps. The letter of frame 05 comes back twice more, to scale: the same
// three thirds each time, and at its foot what was asked and what came back. Beside it the model
// empties between the steps and fills again when the letter arrives. All of it is the lab's run
// (LOCAL RUN, lab/tiny.py: 635, 971 and 1,306 bytes).
import { L, at, box, inkCss } from "./_mount.mjs";
import { letter, letterCss, slipPath } from "./_letter.mjs";

const PX = 0.43, H = Math.round(635 * PX), W = H * 0.85, Y = 302, X = [120, 486, 852];
const BYTES = [635, 971, 1306], STEP = ["reading the file", "changing the line", "done"];
const CX = 1566, CY = 470, SC = 0.6;

export default {
  id: "13",
  css: `${inkCss("#s13")}${letterCss("#s13")}
#s13 .st { position: absolute; top: 214px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s13 .sn { position: absolute; top: 243px; font: italic var(--serif-w) 37px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s13 .ad { position: absolute; font: 500 16px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s13 .ad.b { color: var(--ink2); }
#s13 .tk { stroke: var(--ink); stroke-width: 1.9; }
#s13 .ghost { stroke: var(--con); stroke-width: 2; }
#s13 .pl { position: absolute; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s13 .no { position: absolute; left: ${CX - 300}px; width: 600px; top: 203px; text-align: center; font: italic var(--serif-w) 38px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .plate-instrument .K { color: var(--ink2); }
#s13 .plate-instrument .K-slot { color: var(--link); }
`,
  html(ctx) {
    const tall = BYTES.map((b) => Math.round(b * PX));
    const ghost = [1, 2].map((i) => {
      let d = "";
      for (let x = X[i]; x < X[i] + W - 4; x += 24) { const u = Math.min(13, X[i] + W - x).toFixed(0); d += `M${x.toFixed(0)} ${Y}h${u}M${x.toFixed(0)} ${Y + tall[i]}h${u}`; }
      for (let y = Y; y < Y + tall[i] - 4; y += 24) { const u = Math.min(13, Y + tall[i] - y).toFixed(0); d += `M${X[i]} ${y}v${u}M${(X[i] + W).toFixed(0)} ${y}v${u}`; }
      return `<path ${L} class="ghost" id="s13-h${i}" d="${d}"/>`;
    }).join("");
    const letters = X.map((x, i) => letter(x, Y, H, { n: i + 1, tall: tall[i], id: `s13-l${i}`, sw: 0.86 })).join("");
    // what is new at the foot: the model's slip, and what came back
    const ADD = [["read hello.py", "def greet(name): ..."], ["edit hello.py", "Edited hello.py"]];
    let tk = "", txt = "";
    for (const i of [1, 2]) for (let j = 0; j < i; j++) {
      const y0 = Y + tall[j] + (j === 0 && i === 1 ? 0 : 0), x = X[i];
      tk += `<path ${L} class="tk" id="s13-t${i}${j}" d="${slipPath(x + 18, y0 + 22, W - 36, 44, 8)}"/>`;
      txt += `<div class="ad" id="s13-a${i}${j}" style="left:${x + 34}px;top:${y0 + 36}px">${ctx.esc(ADD[j][0])}</div><div class="ad b" id="s13-b${i}${j}" style="left:${x + 20}px;top:${y0 + 94}px">${ctx.esc(ADD[j][1])}</div>`;
      if (j === i - 1) {
        const bx = x + W + 16;
        tk += `<path ${L} class="a" id="s13-d${i}" d="M${bx - 7} ${y0 + 3}H${bx + 7}M${bx} ${y0 + 3}V${Y + tall[i] - 3}M${bx - 7} ${Y + tall[i] - 3}H${bx + 7}"/>`;
        txt += `<div class="pl" id="s13-p${i}" style="left:${bx + 16}px;top:${(y0 + Y + tall[i]) / 2 - 10}px">+ ${BYTES[i] - BYTES[i - 1]}</div>`;
      }
    }
    const heads = X.map((x, i) => `<div class="st" id="s13-s${i}" style="left:${x}px">${ctx.esc(`LETTER ${i + 1} · ${BYTES[i].toLocaleString("en-US")} BYTES`)}</div><div class="sn" id="s13-n${i}" style="left:${x}px">${STEP[i]}</div>`).join("");
    return `${ctx.fig(9, "LOCAL RUN · ONE JOB, THREE LETTERS FROM THE SMALL HARNESS, TO SCALE")}
<div class="plate" id="s13-p" style="${box(at(CX, CY, SC))}">${ctx.plate("instrument")}</div>
<svg class="ink" viewBox="0 0 1920 1080">${ghost}${letters}${tk}<path ${L} class="a" id="s13-go" d="M${X[2] + W + 24} 352C1180 352 1240 340 1322 366M1303 351L1323 367L1300 375"/></svg>
${heads}${txt}
<div class="no" id="s13-no">between steps: blank</div><div class="no" id="s13-yes">given it all again</div>
<div class="small" id="s13-sm" style="left:1216px;top:790px;white-space:pre">A SERVICE CAN KEEP THE EARLIER LETTERS, SO THAT
ONLY THE NEW PART IS SENT. YOU STILL PAY FOR
THEM ALL.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s13-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle, .K-" + key + " rect"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the model in its harness, at the right
    k.drawPlate(svg, S, 1.5, { mainSpread: 0.2, detSpread: 0.5 });
    k.draw(part("ring"), S + 0.1, 0.8, 0.5);
    k.draw(part("ringd"), S + 0.5, 0.4, 0.6);
    k.draw(part("slot"), S + 0.8, 0.4, 0.2);
    k.draw(part("gate"), S + 0.9, 0.4, 0.2);
    k.draw(part("dial"), S + 0.9, 0.4, 0.3);
    k.draw(part("hand"), S + 1.2, 0.3, 0);
    const write = (i, t, d) => {
      const g = $("#s13-l" + i);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t);
      k.draw(Array.from(g.querySelectorAll("path, rect, circle")), t, 0.4, d);
      tl.fromTo(g.querySelector(".lt-n"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t + 0.3);
    };
    // one step, and another
    write(0, S + 0.08, 0.5);
    k.rise([$("#s13-s0"), $("#s13-n0")], w("reading") - 0.2, { y: 10, dur: 0.4, stagger: 0.06 });
    for (const i of [1, 2]) tl.fromTo($("#s13-h" + i), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.5 + i * 0.15);
    tl.fromTo($$(".ghost"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.rise([$("#s13-s1"), $("#s13-n1")], w("changing") - 0.15, { y: 10, dur: 0.4, stagger: 0.06 });
    // between them, nothing stays
    const det = svg.querySelector(".L-det");
    tl.fromTo(det, { opacity: 1 }, { opacity: 0, duration: 1.0, ease: "power1.in" }, w("remembers") - 0.45);
    k.rise($("#s13-no"), w("remembers") - 0.1, { y: 14, dur: 0.5 });
    k.rise([$("#s13-s2"), $("#s13-n2")], w("each") - 0.15, { y: 10, dur: 0.4, stagger: 0.06 });
    // so the whole letter again, each time
    write(1, w("given") - 0.15, 0.45);
    write(2, w("whole") - 0.1, 0.5);
    for (const i of [1, 2]) tl.fromTo($("#s13-h" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w(i === 1 ? "given" : "whole") + 0.1);
    k.draw([$("#s13-go")], w("letter") - 0.1, 0.5, 0.1);
    tl.fromTo(det, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none", immediateRender: false }, w("again") + 0.1);
    tl.fromTo($("#s13-no"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("letter") - 0.1);
    k.rise($("#s13-yes"), w("again") - 0.12, { y: 14, dur: 0.5 });
    k.counter(w("again") - 0.1, "LONGEST · PAGES SENT", 36, 0.8);
    // with a little more at the end
    const li = w("little") - 0.1;
    [["10", li], ["20", li + 0.1], ["21", w("more") + 0.05]].forEach(([id, t]) => {
      tl.fromTo($("#s13-t" + id), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
      k.draw([$("#s13-t" + id)], t, 0.4, 0);
      k.fade($("#s13-a" + id), t + 0.15, 0.25);
      k.fade($("#s13-b" + id), t + 0.3, 0.25);
    });
    k.draw([$("#s13-d1")], w("more") - 0.05, 0.35, 0);
    k.draw([$("#s13-d2")], w("end") - 0.2, 0.35, 0);
    k.fade($("#s13-p1"), w("more") + 0.1, 0.25);
    k.fade($("#s13-p2"), w("end") - 0.15, 0.2);
    k.fade($("#s13-sm"), w("each") - 0.1, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "tick", at: ctx.word("changing"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("remembers"), vol: 0.14 },
      { name: "page", at: ctx.word("given"), vol: 0.22 },
      { name: "page", at: ctx.word("whole") + 0.1, vol: 0.22 },
      { name: "keys", at: ctx.word("little"), vol: 0.16 },
    ];
  },
};
