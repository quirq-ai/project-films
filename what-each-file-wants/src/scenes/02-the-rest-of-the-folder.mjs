// 02 · The rest of the folder. The folder opens (the plate of frame 18), with the film already in
// it and four places that wait. The other tabs rise on "the rest of the film's folder". Then each
// file is named: the words as they are being said, the cat, and the log, whose lines are joined to
// the pictures they were written for. Lines and pictures are the real ones, cut where "..." stands.

import fs from "node:fs";
import { folderCss, folderHtml, withFolder, FILES } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const read = (f) => fs.readFileSync(new URL(`../../lab/shown/${f}`, import.meta.url), "utf8");
const CUT = JSON.parse(read("cut.json"));
const LOG = read("film.log").split("\n").filter(Boolean);
const WORDS = read("words.json").split("\n").filter((l) => l.startsWith('{"word"'));
const TOP = 350, HIGH = 452, PAD = 14;
const col = (f) => ({ x: FILES[f].x + PAD, w: FILES[f].w - 2 * PAD });
// the words: from "It holds the words ..." on
const from = WORDS.findIndex((l, i) => /"It"/.test(l) && /"holds"/.test(WORDS[i + 1] ?? ""));
const said = WORDS.slice(from, from + 26).map((l) => (l.length > 20 ? `${l.slice(0, 19)}...` : l));
const LH = 30;
// the film and its log: three pictures, and the line before, of and after each
const PH = Math.round((col("film").w * 9) / 16), GAP = (HIGH - 3 * PH) / 2;
const line = (n) => `... frame=${LOG[n].match(/frame=\s*(\d+)/)[1].padStart(6)} ...`;
const NOTE = { title: `${"What each file wants".length} BYTES`, words: `${com(N.words.bytes)} BYTES`, cat: `${com(N.cat.bytes)} AS DOTS`, film: `${((CUT.pictures * 6220800) / 1e9).toFixed(1)} GB AS DOTS`, log: `${com(N.log.bytes)} BYTES` };

export default {
  id: "02",
  css: `${folderCss("#s02")}
#s02 { --face: color-mix(in oklab, var(--surface) 78%, var(--bg)); }
#s02 .body { position: absolute; left: 102px; top: 325px; width: 1716px; height: 541px; border-radius: 0 0 16px 16px; background: var(--face); }
#s02 .pw { position: absolute; left: 160px; top: 40px; width: 1600px; height: 1000px; }
#s02 .plate-svg .K { display: none; } #s02 .plate-svg .L-det { color: color-mix(in oklab, var(--ink2) 62%, var(--bg)); }
#s02 .wait { position: absolute; top: ${TOP}px; height: ${HIGH}px; box-sizing: border-box; border: 1.8px dashed color-mix(in oklab, var(--ink) 38%, var(--bg)); border-radius: 4px; }
#s02 .sh { position: absolute; top: ${TOP}px; height: ${HIGH}px; box-sizing: border-box; border: 1.8px solid var(--ink); border-radius: 4px; background: var(--surface); overflow: hidden; box-shadow: 0 16px 30px -20px rgba(28,27,24,.5); }
#s02 .sh img { display: block; } #s02 .cat img { width: 100%; height: 100%; object-fit: cover; object-position: 58% 50%; }
#s02 .ttl b { position: absolute; left: 26px; font: var(--display-w) 124px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .mono { position: absolute; left: 0; right: 0; font: 500 17px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s02 .mono div { position: relative; height: ${LH}px; padding-left: 13px; } #s02 .mono .hl { position: absolute; left: 4px; right: 4px; top: 2px; bottom: 2px; border-radius: 4px; background: color-mix(in oklab, var(--link) 24%, transparent); }
#s02 .lg { font-size: 18.5px; } #s02 .lg .me { color: var(--ink); font-weight: 600; } #s02 .lg .me::before { content: ""; position: absolute; left: 4px; right: 4px; top: 1px; bottom: 1px; border-radius: 4px; background: color-mix(in oklab, var(--link) 22%, transparent); }
#s02 .pic { position: absolute; box-sizing: border-box; border: 1.8px solid var(--ink); background: var(--surface); } #s02 .pic img { display: block; width: 100%; height: 100%; }
#s02 .nt { position: absolute; top: ${TOP + HIGH + 11}px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink2); white-space: nowrap; }
#s02 .jn { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; } #s02 .jn path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const all = ctx.seg.vo.words, SAID = all.length - all.findIndex((x) => x.text === "It"); // lines that get lit
    const box = (f, cls, inner) => { const c = col(f); return `<div class="sh ${cls}" id="s02-sh-${f}" style="left:${c.x}px;width:${c.w}px">${inner}</div>`; };
    const c = col("film"), l = col("log"), cy = (i) => TOP + i * (PH + GAP) + PH / 2;
    const rows = CUT.strip.map((n, i) => { const y = cy(i) - TOP - 2; return `<div class="mono lg" style="top:${(y - LH * 1.5).toFixed(1)}px">${[n - 1, n, n + 1].map((m) => `<div${m === n ? ' class="me"' : ""}>${ctx.esc(line(m))}</div>`).join("")}</div>${i < 2 ? `<div class="mono lg" style="top:${(y + (PH + GAP) / 2 - LH / 2).toFixed(1)}px"><div>...</div></div>` : ""}`; }).join("");
    return `${ctx.fig(1, "THIS FILM'S OWN FOLDER, WITH NOTHING COMPRESSED YET")}${folderHtml("02", { on: ["film"] })}
<div class="body" id="s02-body"></div><div class="pw" id="s02-pw">${ctx.plate("folder")}</div>
${["title", "words", "cat", "log"].map((f) => `<div class="wait" id="s02-w-${f}" style="left:${col(f).x}px;width:${col(f).w}px"></div>`).join("")}
${box("title", "ttl", `<b style="top:78px">What each</b><b style="top:222px">file wants</b>`)}
${box("words", "wds", `<div class="mono" id="s02-wl" style="top:8px">${said.map((s, i) => `<div>${i < SAID ? `<span class="hl" id="s02-h${i}"></span>` : ""}${ctx.esc(s)}</div>`).join("")}</div>`)}
${box("cat", "cat", `<img src="${ctx.capture("cat-right.png")}" alt="">`)}
${CUT.strip.map((n, i) => `<div class="pic" id="s02-p${i}" style="left:${c.x}px;top:${(cy(i) - PH / 2).toFixed(1)}px;width:${c.w}px;height:${PH}px"><img src="${ctx.capture(`strip-${i + 1}.jpg`)}" alt=""></div>`).join("")}
${box("log", "log", rows)}
<svg class="jn" viewBox="0 0 1920 1080">${CUT.strip.map((n, i) => `<path pathLength="100" id="s02-j${i}" d="M${c.x + c.w + 3} ${cy(i).toFixed(1)}H${l.x + 4}"/>`).join("")}</svg>
${Object.entries(NOTE).map(([f, t]) => `<div class="nt" id="s02-n-${f}" style="left:${col(f).x + 2}px">${t}</div>`).join("")}`;
  },
  motion: withFolder("02", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const gone = (e, at, dur = 0.2) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the folder opens, with the film in it
    const svg = $(".plate-svg");
    show($("#s02-body"), S + 0.05, 0.5);
    k.draw([$("#s02-f-edge"), $("#s02-f-edge2")], S + 0.05, 0.6, 0);
    k.draw(Array.from(svg.querySelectorAll(".L-main path")), S + 0.15, 0.9, 0.25, "power2.inOut");
    k.draw(Array.from(svg.querySelectorAll(".L-det path")), S + 0.6, 0.4, 0.9);
    [0, 1, 2].forEach((i) => k.rise($(`#s02-p${i}`), S + 0.2 + i * 0.16, { y: 20, dur: 0.5 }));
    show($("#s02-n-film"), S + 0.9);
    $$(".wait").forEach((e, i) => show(e, S + 1.0 + i * 0.12, 0.4));
    // the rest of the folder: four tabs come up behind its edge
    ["title", "words", "cat", "log"].forEach((f, i) => {
      const at = w("rest") - 0.25 + i * 0.3;
      [$(`#s02-f-${f}-tab`), $(`#s02-f-${f}-in`)].forEach((e) => tl.fromTo(e, { opacity: 0, y: 96 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, at));
    });
    const lay = (f, at) => { gone($(`#s02-w-${f}`), at + 0.2); tl.fromTo($(`#s02-sh-${f}`), { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, at); show($(`#s02-n-${f}`), at + 0.3); };
    lay("title", w("folder") + 0.1);
    // the words: the line of each word is lit while it is said
    lay("words", w("holds") - 0.15);
    F.off("film", w("holds") - 0.2); F.on("words", w("words") - 0.15);
    const said = seg.vo.words.slice(seg.vo.words.findIndex((x) => x.text === "It")), list = $$("#s02-wl .hl"), at = (i) => seg.voStart + said[i].start;
    said.forEach((x, i) => { if (!list[i]) return; tl.fromTo(list[i], { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, at(i)); if (i < said.length - 1) tl.fromTo(list[i], { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, at(i + 1)); });
    for (let i = 13; i < said.length; i++) tl.fromTo($("#s02-wl"), { y: -30 * (i - 13) }, { y: -30 * (i - 12), duration: 0.16, ease: "power1.inOut", immediateRender: false }, at(i) - 0.08);
    // the cat
    lay("cat", w("photograph") - 0.1);
    F.off("words", w("photograph") - 0.1); F.on("cat", w("photograph"));
    // the log: a line for every picture
    lay("log", w("log") - 0.2);
    F.off("cat", w("log") - 0.1); F.on("log", w("log") - 0.05);
    [w("line"), w("every"), w("picture")].forEach((t, i) => { k.draw([$(`#s02-j${i}`)], t - 0.05, 0.3, 0); tl.fromTo($(`#s02-p${i}`), { scale: 1 }, { scale: 1.035, duration: 0.18, ease: "power2.out", immediateRender: false }, t - 0.05); tl.fromTo($(`#s02-p${i}`), { scale: 1.035 }, { scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, t + 0.2); });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.16 },
      { name: "page", at: ctx.word("rest") - 0.2, vol: 0.2 },
      { name: "page", at: ctx.word("holds") - 0.1, vol: 0.14 },
      { name: "page", at: ctx.word("photograph") - 0.1, vol: 0.14 },
      { name: "page", at: ctx.word("log") - 0.2, vol: 0.14 },
      { name: "tick", at: ctx.word("every"), vol: 0.14 },
    ];
  },
};
