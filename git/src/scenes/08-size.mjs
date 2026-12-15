// 08 · Twenty-one years in a third of a gigabyte. Git's own repository, cloned and added up on
// 16 Dec 2026 (FACTS.md, frame 08): 8,464,109,669 bytes if every version is kept whole,
// 328,425,272 as Git stores them. The bars are to scale. On "shrink" the long bar is ruled into
// lengths of the short one: 25.8 of them fit.

const X = 122, W = 1676, H = 84, Y1 = 330, Y2 = 560;
const RAW = 8464109669, DISK = 328425272;
const w2 = (W * DISK) / RAW;

export default {
  id: "08",
  css: `
#s08 .lab { position: absolute; left: ${X}px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s08 .val { position: absolute; font: var(--display-w) 76px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .b1, #s08 .b2 { position: absolute; left: ${X}px; height: ${H}px; transform-origin: 0 50%; }
#s08 .b1 { top: ${Y1}px; width: ${W}px; border: 2.5px solid var(--ink); background: repeating-linear-gradient(135deg, color-mix(in oklab, var(--ink) 26%, transparent) 0 1.4px, transparent 1.4px 11px); }
#s08 .b2 { top: ${Y2}px; width: ${w2.toFixed(1)}px; background: var(--link); }
#s08 .cuts { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; }
#s08 .cuts path { stroke-dasharray: 100 110; }
#s08 .big { position: absolute; left: 760px; top: 560px; font: var(--display-w) 250px/0.86 var(--display); color: var(--ink); letter-spacing: -0.01em; }
#s08 .bigu { position: absolute; left: 1200px; top: 604px; font: var(--display-w) 64px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .vers { position: absolute; left: 760px; top: 520px; width: 1040px; height: 300px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s08 .vers path { stroke-dasharray: 100 110; }
#s08 .vers .d { stroke: var(--ink2); stroke-width: 1.5; }
#s08 .vers .a { stroke: var(--link); stroke-width: 3; }
#s08 .vers text { stroke: none; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; fill: var(--ink2); }
#s08 .vers .al { fill: var(--link); }
#s08 .src { position: absolute; left: ${X}px; top: 838px; font: 400 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const n = Math.floor(RAW / DISK);
    const cuts = Array.from({ length: n }, (_, i) => `<path pathLength="100" d="M${(X + w2 * (i + 1)).toFixed(1)} ${Y1 - 12}V${Y1 + H + 12}"/>`).join("");
    // four versions of one file: the newest is kept whole, the older ones become slips
    const sheet = (x) => `M${x} 20H${x + 108}L${x + 142} 54V210H${x}ZM${x + 108} 20V54H${x + 142}`;
    const lines = (x) => [86, 108, 130, 152, 174].map((y, i) => `M${x + 20} ${y}H${x + [118, 106, 122, 96, 74][i]}`).join("");
    const p = `pathLength="100"`;
    const xs = [0, 230, 460, 730];
    const vers = xs.map((x, i) => `<g class="vs" id="s08-s${i}"><path ${p} d="${sheet(x)}"/><path ${p} class="d" d="${lines(x)}"/></g>${i < 3 ? `<g class="sl" id="s08-d${i}"><path ${p} class="a" d="M${x} 172H${x + 142}V210H${x}Z"/><path ${p} class="a" d="M${x + 18} 191H${x + 38}M${x + 28} 181V201M${x + 54} 191H${x + 122}"/></g>` : ""}`).join("") + `<text x="0" y="250" class="al" id="s08-tl">OLDER VERSIONS, AS DIFFERENCES</text><text x="730" y="250" id="s08-tr">ONE, WHOLE</text>`;
    return `${ctx.fig(5, "MEASURED 16 DEC 2026 · GIT'S OWN HISTORY, SINCE APRIL 2005")}
<div class="lab" id="s08-l1" style="top:290px">EVERY VERSION, WHOLE</div><div class="val" id="s08-v1" style="right:122px;top:240px">8.46 GB</div>
<div class="b1" id="s08-b1"></div>
<svg class="cuts" viewBox="0 0 1920 1080">${cuts}</svg>
<div class="lab" id="s08-l2" style="top:520px">AS GIT STORES IT</div><div class="b2" id="s08-b2"></div><div class="val" id="s08-v2" style="left:${X + w2 + 26}px;top:${Y2 + 4}px">328 MB</div>
<svg class="vers" id="s08-vers" viewBox="0 0 1040 300">${vers}</svg>
<div class="big" id="s08-big">25.8</div><div class="bigu" id="s08-bigu">times<br>smaller</div>
<div class="src" id="s08-src">426,477 OBJECTS · COMPRESSED, AND CLOSE VERSIONS KEPT AS DIFFERENCES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s08-l1"), S + 0.15, { y: 10, dur: 0.4 });
    tl.fromTo($("#s08-b1"), { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, S + 0.1);
    k.rise($("#s08-v1"), w("expensive") - 0.2, { y: 14, dur: 0.5 });
    k.rise($("#s08-l2"), w("stores") - 0.1, { y: 10, dur: 0.4 });
    tl.fromTo($("#s08-b2"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.out" }, w("stores") + 0.15);
    // close versions, then differences
    const sh = [0, 1, 2, 3].map((i) => $("#s08-s" + i));
    sh.forEach((g, i) => k.draw(Array.from(g.querySelectorAll("path")), w("stores") - 0.1 + i * 0.12, 0.5, 0.2));
    const df = w("differences") - 0.25;
    [0, 1, 2].forEach((i) => {
      tl.fromTo(sh[i], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, df + i * 0.1);
      k.draw(Array.from($("#s08-d" + i).querySelectorAll("path")), df + 0.05 + i * 0.1, 0.4, 0.2);
    });
    tl.fromTo([$("#s08-tl"), $("#s08-tr")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, df + 0.35);
    tl.fromTo($("#s08-vers"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, w("history") + 0.02);
    tl.fromTo($("#s08-src"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("differences") - 0.1);
    k.draw(Array.from(el.querySelectorAll(".cuts path")), w("shrink") - 0.1, 0.25, 1.3, "power2.out");
    k.rise($("#s08-v2"), w("third") - 0.35, { y: 14, dur: 0.5 });
    k.countUp($("#s08-big"), w("shrink") - 0.1, 1.5, 1, 25.8, (v) => v.toFixed(1));
    tl.fromTo($("#s08-big"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("shrink") - 0.15);
    k.rise($("#s08-bigu"), w("gigabytes") - 0.1, { y: 14, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.14 },
      { name: "keys", at: ctx.word("shrink"), vol: 0.16 },
      { name: "seal", at: ctx.word("third"), vol: 0.2 },
    ];
  },
};
