// 02 · Six did it, four did not. The job, word for word, and the one line it changes. Ten copies
// of hello.py in the film's fixed order (alphabetical). On "Six" six of them fill with the new
// line; on "Four" four keep the old one, outlined.
import { TEN, JOB, OLD, NEW } from "./_ten.mjs";
import { L, inkCss } from "./_mount.mjs";

const X = 120, PITCH = 342, W = 312, ROWS = [474, 682], H = 174;
const pos = (i) => [X + PITCH * (i % 5), ROWS[Math.floor(i / 5)]];

export default {
  id: "02",
  css: `${inkCss("#s02")}
#s02 .job { position: absolute; left: 120px; top: 212px; font: italic var(--serif-w) 46px/1.15 var(--serif); color: var(--link); white-space: nowrap; }
#s02 .lab { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s02 .code { position: absolute; font: 500 29px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s02 .card { position: absolute; width: ${W}px; height: ${H}px; }
#s02 .card svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
#s02 .card svg path { stroke-dasharray: 100 110; }
#s02 .card svg .f { fill: var(--surface); }
#s02 .nm { position: absolute; left: 18px; top: 20px; font: 600 24px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .vr { position: absolute; left: 18px; top: 55px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--muted); white-space: nowrap; }
#s02 .old, #s02 .new { position: absolute; left: 14px; right: 14px; top: 98px; height: 54px; display: flex; align-items: center; padding-left: 13px; font: 500 18px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; border-radius: 7px; border: 2px solid transparent; box-sizing: border-box; }
#s02 .old { color: var(--ink2); }
#s02 .new { background: var(--ink); color: var(--surface); }
#s02 .ring { position: absolute; left: 14px; right: 14px; top: 98px; height: 54px; border-radius: 7px; border: 2px solid var(--ink); box-sizing: border-box; }
#s02 .n { position: absolute; top: 206px; font: var(--display-w) 168px/1 var(--display); color: var(--ink); }
#s02 .k { position: absolute; top: 386px; display: flex; align-items: center; gap: 12px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s02 .k i { width: 30px; height: 16px; border: 2px solid var(--ink); border-radius: 4px; box-sizing: border-box; }
#s02 .k i.f { background: var(--ink); }
`,
  html(ctx) {
    const c = 24;
    const cards = TEN.map((h, i) => {
      const [x, y] = pos(i);
      return `<div class="card" id="s02-c${i}" style="left:${x}px;top:${y}px"><svg viewBox="0 0 ${W} ${H}"><path ${L} class="f" d="M1 1H${W - c}L${W - 1} ${c}V${H - 1}H1Z"/><path ${L} d="M${W - c} 1V${c}H${W - 1}"/></svg>
<div class="nm">${h.name}</div><div class="vr">${h.ver}${h.name === "mini-swe-agent" ? ", from its source" : ""}</div><div class="old" id="s02-o${i}">${ctx.esc(OLD)}</div>${h.did ? `<div class="new" id="s02-f${i}">${ctx.esc(NEW)}</div>` : `<div class="ring" id="s02-r${i}"></div>`}</div>`;
    }).join("");
    return `${ctx.fig(1, "ONE COMMAND EACH, DEFAULT SETTINGS · TESTED 14 AND 15 DEC 2026")}
<div class="job" id="s02-job">${ctx.esc(JOB)}</div>
<div class="lab" id="s02-l1" style="left:120px;top:303px">LINE 2 NOW</div><div class="code" id="s02-d1" style="left:120px;top:334px">${ctx.esc(OLD)}</div>
<svg class="ink" viewBox="0 0 1920 1080"><path ${L} class="a" id="s02-ar" d="M572 349H640M626 338L641 349L626 360"/></svg>
<div class="lab" id="s02-l2" style="left:676px;top:303px">LINE 2 WANTED</div><div class="code" id="s02-d2" style="left:676px;top:334px">${ctx.esc(NEW)}</div>
<div class="lab" id="s02-l3" style="left:120px;top:424px">NOBODY AT THE KEYBOARD · ONE FILE IN THE FOLDER TO CHANGE: hello.py</div>
<div class="n" id="s02-six" style="left:1300px">6</div><div class="k" id="s02-ks" style="left:1300px"><i class="f"></i>CHANGED IT</div>
<div class="n" id="s02-four" style="left:1560px">4</div><div class="k" id="s02-kf" style="left:1560px"><i></i>DID NOT</div>
${cards}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const did = [0, 3, 5, 7, 8, 9], not = [1, 2, 4, 6];
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // ten files, all the same
    for (let i = 0; i < 10; i++) {
      const c = $("#s02-c" + i), t = S + 0.12 + i * 0.09;
      tl.fromTo(c, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, t);
      k.draw(Array.from(c.querySelectorAll("path")), t, 0.7, 0.2);
    }
    k.rise($("#s02-job"), w("job") - 0.3, { y: 16, dur: 0.6 });
    const c = w("change") - 0.1;
    k.rise([$("#s02-l1"), $("#s02-d1")], c, { y: 12, dur: 0.5, stagger: 0.06 });
    k.draw([$("#s02-ar")], w("line") - 0.1, 0.5, 0.1);
    k.rise([$("#s02-l2"), $("#s02-d2")], w("line") + 0.15, { y: 12, dur: 0.5, stagger: 0.06 });
    k.rise($("#s02-l3"), w("left") - 0.25, { y: 10, dur: 0.5 });
    const six = w("six") - 0.12, four = w("four") - 0.12;
    k.rise([$("#s02-six"), $("#s02-ks")], six, { y: 22, dur: 0.5, stagger: 0.08 });
    did.forEach((i, j) => {
      const t = six + 0.1 + j * 0.13;
      tl.fromTo($("#s02-f" + i), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power3.out" }, t);
      tl.fromTo($("#s02-o" + i), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, t + 0.12);
    });
    k.rise([$("#s02-four"), $("#s02-kf")], four, { y: 22, dur: 0.5, stagger: 0.08 });
    not.forEach((i, j) => tl.fromTo($("#s02-r" + i), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, four + 0.08 + j * 0.13));
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "keys", at: ctx.word("six"), vol: 0.2 },
      { name: "tick", at: ctx.word("four") + 0.1, vol: 0.22 },
    ];
  },
};
