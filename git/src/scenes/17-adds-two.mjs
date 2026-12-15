// 17 · A merge adds two. The same graph, moved left to make room: the merge commit draws with
// its two parents, main moves on to it, and the two objects it wrote are opened beside it: the
// list, whose two rows were both in the store already, and the note (lab/out.txt, step 6: the
// store goes from 15 to 17).

import { PL, box } from "./_mount.mjs";

const card = (id, x, y, h, kind, name, rows, msg) =>
  `<div class="cd" id="${id}" style="left:${x}px;top:${y}px;height:${h}px"><div class="hh"><span>${kind}</span><b>${name}</b></div>${rows.map(([a, b, c], i) => `<div class="rr" id="${id}-${i}" style="top:${76 + i * 46}px"><span>${a}</span><span>${b}</span><em>${c}</em></div>`).join("")}${msg ? `<div class="mm" style="top:${82 + rows.length * 46}px">${msg}</div>` : ""}</div>`;

export default {
  id: "17",
  css: `
#s17 .pw { position: absolute; ${box(PL)}; }
#s17 .plate-svg .K { color: var(--ink); }
#s17 .plate-svg .K text { fill: var(--ink); }
#s17 .plate-svg .K-g, #s17 .plate-svg .K-tagg, #s17 .plate-svg .K-tagf, #s17 .plate-svg .K-tagm { color: var(--link); }
#s17 .plate-svg .K-g text, #s17 .plate-svg .K-tagg text, #s17 .plate-svg .K-tagf text, #s17 .plate-svg .K-tagm text { fill: var(--link); }
#s17 .plate-svg .K-walkm, #s17 .plate-svg .K-walkf, #s17 .plate-svg .K-ring { display: none; }
#s17 .cd { position: absolute; width: 560px; background: var(--surface); border: 2.5px solid var(--link); border-radius: 12px; font: 400 26px/1 "JetBrains Mono", monospace; color: var(--ink); box-shadow: 0 26px 54px -28px rgba(0,0,0,.6); }
#s17 .cd .hh { height: 56px; border-bottom: 2px solid var(--link); padding: 0 24px; display: flex; justify-content: space-between; align-items: center; letter-spacing: 5px; font-size: 22px; }
#s17 .cd .hh b { font-weight: 600; letter-spacing: 1px; font-size: 25px; color: var(--link); }
#s17 .cd .rr { position: absolute; left: 24px; right: 24px; height: 40px; white-space: nowrap; }
#s17 .cd .rr span:nth-child(2) { position: absolute; left: 132px; top: 0; }
#s17 .cd .rr em { position: absolute; right: 0; top: -2px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); }
#s17 .cd .mm { position: absolute; left: 24px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink); }
#s17 .plus { position: absolute; left: 1238px; top: 742px; width: 560px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
#s17 .plus .b { font: var(--display-w) 120px/0.9 var(--display); color: var(--link); }
#s17 .plus .t { font: var(--display-w) 50px/1 var(--display); color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(12, "LOCAL RUN · WHAT THE MERGE WROTE")}
<div class="pw" id="s17-pw">${ctx.plate("graph")}</div>
${card("s17-l", 1238, 236, 184, "LIST", "c2330ea", [["README", "9df4243", "had it"], ["src", "9e5b92f", "had it"]])}
${card("s17-n", 1238, 452, 240, "COMMIT", "1ccbd0c", [["parent", "db005cc", "main"], ["parent", "683b806", "fix"]], "Merge fix")}
<div class="plus" id="s17-p"><span class="b">+2</span><span class="t">objects, 17 in all</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s17-pw"), { x: 0, scale: 1, transformOrigin: "0% 50%" }, { x: -190, scale: 0.86, duration: 1.0, ease: "power3.inOut" }, S);
    const group = (key, at, dur = 0.55, spread = 0.35) => {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line")), at, dur, spread);
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at + 0.25);
    };
    group("g", w("merge") - 0.05, 0.6, 0.5);
    k.rise($("#s17-l"), w("list") - 0.3, { y: 18, dur: 0.5 });
    k.counter(w("list"), "OBJECTS", 16, 0.3);
    k.rise($("#s17-n"), w("note") - 0.3, { y: 18, dur: 0.5 });
    k.counter(w("note"), "OBJECTS", 17, 0.3);
    // main moves on to the merge
    const tm = svg.querySelector(".K-tagm");
    tl.fromTo(tm, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("parents") - 0.1);
    group("tagg", w("parents") + 0.05, 0.4, 0.2);
    k.rise($("#s17-p"), w("parents") + 0.5, { y: 16, dur: 0.5 });
    const had = Array.from(el.querySelectorAll("#s17-l em"));
    tl.fromTo(had, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.2 }, w("already") - 0.3);
    k.pulseMeter(w("already") - 0.1, 1.5);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("merge"), vol: 0.14 },
      { name: "tick", at: ctx.word("list"), vol: 0.16 },
      { name: "tick", at: ctx.word("note"), vol: 0.16 },
      { name: "seal", at: ctx.word("parents") + 0.15, vol: 0.2 },
    ];
  },
};
