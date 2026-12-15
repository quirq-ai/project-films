// 20 · Two limits. The limits plate (FIG. 15), a half for each sentence. Left: the sheet that was
// never added has no drawer, and fades on "bring". Right: the list, the file and the note are in
// memory on their way to the disk when the bolt lands on "power". Documentation/config/core.adoc:
// the default waits for the disk for nothing but packs on Mac and Linux; `core.fsync=committed`
// makes Git wait (FACTS.md, frame 20).

import { PL, box } from "./_mount.mjs";

export default {
  id: "20",
  css: `
#s20 .pw { position: absolute; ${box(PL)}; }
#s20 .plate-svg .K { color: var(--ink); }
#s20 .plate-svg .K text { fill: var(--ink); }
#s20 .plate-svg .K-bolt { color: var(--link); }
#s20 .plate-svg .K-bolt path { fill: color-mix(in oklab, var(--link) 22%, transparent); }
#s20 .hd { position: absolute; top: 206px; font: var(--display-w) 54px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .sb { position: absolute; font: italic var(--serif-w) 33px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s20 .sb.l { color: var(--link); }
#s20 .tip { position: absolute; left: 1032px; top: 824px; display: flex; align-items: baseline; gap: 20px; white-space: nowrap; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s20 .tip .ps { color: var(--link); margin-right: -8px; }
#s20 .tip i { font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(15, "WHAT GIT CANNOT GIVE BACK")}
<div class="pw" id="s20-pw">${ctx.plate("limits")}</div>
<div class="hd" id="s20-h1" style="left:307px">Never added, never stored</div>
<div class="sb" id="s20-s1" style="left:681px;top:676px">no name, no drawer</div>
<div class="hd" id="s20-h2" style="left:1032px">Not on the disk yet</div>
<div class="sb" id="s20-s2" style="left:1392px;top:228px">the default on Mac and Linux</div>
<div class="tip" id="s20-tip"><span class="ps">$</span><span>git config core.fsync committed</span><i>makes it wait</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { lbl: 0.7, mainSpread: 0.06, detSpread: 0.08 });
    const group = (key, at, dur = 0.55, spread = 0.35) => {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line")), at, dur, spread);
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at + 0.25);
      return g;
    };
    const sheet = group("loose", w("Work") - 0.1, 0.6, 0.4);
    k.rise($("#s20-h1"), w("never") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s20-s1"), w("stored") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo(sheet, { opacity: 1 }, { opacity: 0.22, duration: 0.9, ease: "power1.inOut", immediateRender: false }, w("bring") - 0.1);
    const mem = group("mem", w("default") - 0.2, 0.6, 0.4);
    k.rise($("#s20-h2"), w("wait") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s20-s2"), w("wait") + 0.15, { y: 10, dur: 0.45 });
    group("disk", w("disk") - 0.35, 0.7, 0.4);
    group("flow", w("disk") + 0.1, 0.4, 0);
    const p = w("power") - 0.05;
    const bolt = svg.querySelector(".K-bolt");
    tl.fromTo(bolt, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, p);
    k.draw(Array.from(bolt.querySelectorAll("path")), p, 0.35, 0);
    tl.fromTo(Array.from(mem.querySelectorAll("text")).slice(0, 3), { fillOpacity: 1 }, { fillOpacity: 0.12, duration: 0.6, ease: "power1.in", immediateRender: false }, w("lose") - 0.1);
    k.rise($("#s20-tip"), w("newest") - 0.1, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Work"), vol: 0.14 },
      { name: "tick", at: ctx.word("stored"), vol: 0.14 },
      { name: "seal", at: ctx.word("power"), vol: 0.28 },
    ];
  },
};
