// 09 · Nine trips to memory for one number. The 33 steps stand by the cabinet. The part that runs
// once for every number (17 of them) opens up, a pointer walks down it for the fifth number, and
// every load and store is a trip to a real drawer: nine lanes, from lab/out.txt step 4. Then all
// but one fade: only the fifth trip is for the number itself.

import { box, keyedCss, run } from "./_mount.mjs";
import { FIRST, bare } from "./_lab.mjs";
import { LANES, LEFT, M, lane, valuesCss, valuesHtml } from "./_memory.mjs";

const ALL = FIRST.blocks.flatMap((b) => b.steps.map((s) => ({ text: bare(s), loop: ["for.cond", "for.body", "for.inc"].includes(b.name) })));
const LOOP = ALL.map((r, i) => ({ ...r, i })).filter((r) => r.loop);
if (LOOP.length !== 17) throw new Error("the loop has " + LOOP.length + " steps");
const S = { x: 120, w: 740, y: 304, pitch: 33.2, font: 18.6, gut: 50 }; // the 17, opened up
const s0 = { pitch: 17.3, scale: 0.8 }; // the 33, close together
const yOf = (j) => S.y + (j + 0.5) * S.pitch;
const ROW = LANES.map((l) => { const j = LOOP.findIndex((r, q) => r.text === l.line && !LANES.slice(0, l.k).some((p) => p.row === q)); return (l.row = j); });
const CX = S.x + S.w + 30, VX = CX + 24, LX = VX + 66;

export default {
  id: "09",
  css: `${keyedCss("#s09")}${valuesCss("#s09")}
#s09 .pw { position: absolute; ${box(M)}; }
#s09 .plate-memory .K-fifth { color: var(--link); }
#s09 .plate-memory .K-fifth text { fill: var(--link); }
#s09 .sheet { position: absolute; left: ${S.x}px; top: ${S.y - 12}px; width: ${S.w}px; height: ${(17 * S.pitch + 24).toFixed(1)}px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); }
#s09 .rw { position: absolute; left: ${S.x}px; width: ${S.w}px; height: ${S.pitch}px; font: 400 ${S.font}px/${S.pitch}px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); transform-origin: 0 50%; }
#s09 .rw i { position: absolute; left: 0; width: ${S.gut - 15}px; text-align: right; font-style: normal; font-size: 15px; color: var(--muted); }
#s09 .rw span { position: absolute; left: ${S.gut}px; }
#s09 .band { position: absolute; left: ${S.x + 2}px; top: ${S.y}px; width: ${S.w - 4}px; height: ${S.pitch}px; background: color-mix(in oklab, var(--link) 17%, transparent); }
#s09 .band::before { content: ""; position: absolute; left: -24px; top: ${S.pitch / 2 - 10}px; border: 10px solid transparent; border-left: 16px solid var(--link); }
#s09 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
#s09 .ov path { stroke-dasharray: 100 110; }
#s09 .ln5 { stroke: var(--link); stroke-width: 4; }
#s09 .tn { position: absolute; left: ${CX - 15}px; width: 30px; height: 30px; margin-top: -15px; border-radius: 50%; background: var(--ink); color: var(--bg); text-align: center; font: 600 18px/30px "JetBrains Mono", monospace; }
#s09 .tv { position: absolute; left: ${VX}px; width: 60px; margin-top: -13px; font: 500 19px/26px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s09 .n5 .tn { background: var(--link); }
#s09 .hd { position: absolute; left: 120px; top: 218px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s09 .ex { position: absolute; left: 120px; top: 264px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--muted); white-space: nowrap; }
#s09 .big { position: absolute; top: 200px; font: var(--display-w) 96px/90px var(--display); color: var(--ink); font-variant-numeric: lining-nums; }
#s09 .bl { position: absolute; top: 247px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s09 .one { color: var(--link); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    let j = -1;
    const rows = ALL.map((r, i) => {
      if (r.loop) j++;
      const small = S.y - 4 + (i + 0.5) * s0.pitch, top = r.loop ? yOf(j) : small;
      return `<div class="rw${r.loop ? " lp" : " ot"}" id="s09-r${i}" style="top:${(top - S.pitch / 2).toFixed(1)}px" data-dy="${(small - top).toFixed(1)}" data-i="${i}"><i>${i + 1}</i><span>${ctx.esc(r.text)}</span></div>`;
    }).join("");
    const draw = (l, cls = "", id = "") => { const q = lane(l, LX, yOf(l.row)); return `<path ${p} id="s09-ln${id || l.k}"${cls} d="${q.d}"/><path ${p} id="s09-hd${id || l.k}"${cls} d="${q.head}"/>`; };
    const five = LANES.find((l) => l.number);
    return `${ctx.fig(6, run("-O2 -disable-llvm-passes"))}
<div class="pw" id="s09-pw">${ctx.plate("memory").replace('class="K K-fifth"', 'data-layout-ignore class="K K-fifth"')}</div>
<div class="sheet" id="s09-sheet"></div>
<div class="band" id="s09-band" data-layout-ignore></div>
${rows}
${valuesHtml("s09")}
<svg class="ov" viewBox="0 0 1920 1080"><g id="s09-lanes">${LANES.map((l) => draw(l)).join("")}</g><g>${draw(five, ' class="ln5"', "five")}</g></svg>
${LANES.map((l) => `<div class="${l.number ? "n5" : "nx"}" id="s09-t${l.k}"><div class="tn" style="top:${yOf(l.row).toFixed(1)}px">${l.k + 1}</div><div class="tv" style="top:${yOf(l.row).toFixed(1)}px">${l.value}</div></div>`).join("")}
<div class="hd" id="s09-h0">the 33 steps, as clang first writes them</div>
<div class="hd" id="s09-h1" data-layout-allow-overlap>once round the loop, for the fifth number</div>
<div class="ex" id="s09-ex">CARELESS ON PURPOSE: OTHER PARTS CLEAN IT UP</div>
<div class="big" id="s09-nine" style="left:${LEFT + 6}px">9</div><div class="bl" id="s09-nl" style="left:${LEFT + 62}px">TRIPS TO MEMORY</div>
<div class="big one" id="s09-one" style="left:${LEFT + 272}px">1</div><div class="bl one" id="s09-ol" style="left:${LEFT + 310}px">FOR THE NUMBER</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-memory"), PITCH = 33.2;
    const ROWS = [0, 1, 4, 5, 8, 9, 11, 13, 15]; // the rows of the nine trips among the 17 (checked in html)
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the list by the cabinet
    const loop = $$(".lp"), rest = $$(".ot");
    tl.fromTo($("#s09-sheet"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S);
    tl.fromTo([...loop, ...rest], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.012 }, S + 0.15);
    tl.fromTo(loop, { y: (i, e) => +e.dataset.dy, scale: 0.8 }, { y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, w("because") + 0.1);
    tl.fromTo(rest, { scale: 0.8 }, { scale: 0.8, duration: 0.01 }, S);
    tl.fromTo(rest, { opacity: 1, x: 0 }, { opacity: 0, x: -18, duration: 0.4, ease: "power1.in", immediateRender: false }, w("because") - 0.1);
    k.rise($("#s09-h0"), S + 0.3, { y: 10, dur: 0.5 });
    tl.fromTo($("#s09-h0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("first"));
    k.rise($("#s09-h1"), w("first") + 0.25, { y: 10, dur: 0.5 });
    k.drawPlate(svg, S + 0.25, 1.9, { lbl: 1.2, lblSpan: 0.8 });
    tl.fromTo($$(".vl"), { opacity: 0 }, { opacity: (i, e) => (e.id === "s09-vs1" || e.id === "s09-vi1" ? 0 : 1), duration: 0.4, ease: "none" }, w("first") + 0.4);
    k.fade($("#s09-ex"), w("careless") - 0.1, 0.5);
    // the fifth number: the pointer walks down, and nine rows send for something
    const fifth = Array.from(svg.querySelectorAll(".K-fifth rect")), five = svg.querySelector(".K-fifth text");
    k.draw(fifth, w("number") - 0.15, 0.4, 0);
    tl.fromTo(five, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("number") - 0.1);
    const band = $("#s09-band"), at = ROWS.map((_, i) => w("goes") - 0.1 + i * ((w("times") + 0.1 - w("goes")) / 8));
    tl.fromTo(band, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("every") - 0.05);
    ROWS.forEach((r, i) => {
      if (i) tl.fromTo(band, { y: ROWS[i - 1] * PITCH }, { y: r * PITCH, duration: 0.15, ease: "power2.inOut", immediateRender: false }, at[i] - 0.13);
      tl.fromTo($("#s09-t" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at[i]);
      k.draw([$("#s09-ln" + i)], at[i], 0.42, 0, "power2.inOut");
      k.draw([$("#s09-hd" + i)], at[i] + 0.36, 0.12, 0);
    });
    const swap = (a, b, t) => { tl.fromTo($(a), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t); tl.fromTo($(b), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t); };
    swap("#s09-vs0", "#s09-vs1", at[6] + 0.4);
    swap("#s09-vi0", "#s09-vi1", at[8] + 0.4);
    const nine = $("#s09-nine"), c = { v: 0 };
    tl.fromTo([nine, $("#s09-nl")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at[0]);
    tl.fromTo(c, { v: 1 }, { v: 9, duration: at[8] - at[0], ease: "steps(8)", onUpdate: () => { nine.textContent = String(Math.round(c.v)); } }, at[0] + 0.02);
    // only one of them
    const o = w("only") - 0.05;
    tl.fromTo([0, 1, 2, 3, 5, 6, 7, 8].flatMap((i) => [$("#s09-t" + i), $("#s09-ln" + i), $("#s09-hd" + i)]), { opacity: 1 }, { opacity: 0.2, duration: 0.5, ease: "none", immediateRender: false }, o);
    tl.fromTo([$("#s09-ln4"), $("#s09-hd4")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("one") + 0.2);
    k.draw([$("#s09-lnfive")], w("one") - 0.05, 0.5, 0, "power2.inOut");
    k.draw([$("#s09-hdfive")], w("one") + 0.4, 0.15, 0);
    tl.fromTo(band, { y: ROWS[8] * PITCH }, { y: ROWS[4] * PITCH, duration: 0.4, ease: "power3.inOut", immediateRender: false }, o);
    tl.fromTo([$("#s09-one"), $("#s09-ol")], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, w("one"));
    tl.fromTo(five, { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.25, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("number", 1) - 0.05);
  },
  sfx(ctx) {
    const a = ctx.word("goes") - 0.1, st = (ctx.word("times") + 0.1 - ctx.word("goes")) / 8;
    return [...Array.from({ length: 9 }, (_, i) => ({ name: "tick", at: a + i * st, vol: 0.13 })), { name: "seal", at: ctx.word("one"), vol: 0.2 }];
  },
};
