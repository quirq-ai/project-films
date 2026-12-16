// 10 · Look on the shelf first. Two machines hold up the same label. The desk computer compiled the
// piece and it stands on the shelf; the laptop knows the name before any work, looks, finds the jar
// and takes a copy. The same file above both is why the names agree (the toy browser, lab/out.txt).

import { look } from "./_look.mjs";
import { CARD, COL, FILE, JAR, PLANK, cardX, jarX } from "../../assets/plates/src/both-geo.mjs";
import { MINE, SH, SHIFT, place } from "../../assets/plates/src/shelf-geo.mjs";

const [mx, my] = place(MINE);

export default {
  id: "10",
  css: `${look("#s10")}
#s10 .shift { left: ${SHIFT}px; }
#s10 .plate-svg .K-look, #s10 .plate-svg .K-ghostB { color: var(--link); }
#s10 .hot { color: var(--link); stroke: var(--link); }
#s10 .K-hole { display: none; }
#s10 .j-mine .tag, #s10 .K-jarA .tag, #s10 .K-jarB .tag { stroke: var(--link); fill: color-mix(in oklab, var(--link) 16%, var(--surface)); }
#s10 .cl { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
#s10 .cn { position: absolute; font: 600 32px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s10 .ct { width: ${COL.w}px; text-align: center; line-height: 28px; }
#s10 .ct b { font-weight: 700; color: var(--ink); }
#s10 .glow { position: absolute; width: ${CARD.w + 12}px; height: ${CARD.h + 12}px; border: 4px solid var(--link); border-radius: 8px; box-sizing: border-box; }
#s10 .toy { left: 118px; top: 152px; font-size: 17px; letter-spacing: 1.2px; }
`,
  html(ctx) {
    const c = (id, x) => `<div class="cl" id="s10-l${id}" style="left:${x + 24}px;top:${CARD.y + 26}px">ITS NAME</div><div class="cn" id="s10-n${id}" style="left:${x + 24}px;top:${CARD.y + 54}px">fea5f3f9...</div>`;
    const g = (id, x) => `<div class="glow" id="s10-g${id}" style="left:${x - 6}px;top:${CARD.y - 6}px"></div>`;
    return `<div class="pl shift">${ctx.plate("shelf")}</div>
<div class="pl">${ctx.plate("both")}</div>
${c("a", cardX.a)}${c("b", cardX.b)}${g("a", cardX.a)}${g("b", cardX.b)}
<div class="sm ct" id="s10-ca" style="left:${COL.a}px;top:804px"><b>31</b> COMPILED HERE,<br><b>0</b> OFF THE SHELF</div>
<div class="sm ct" id="s10-cb" style="left:${COL.b}px;top:804px"><b>0</b> COMPILED HERE,<br><b>31</b> OFF THE SHELF</div>
<div class="sm ct" id="s10-fa" style="left:${COL.a}px;top:${FILE.y + FILE.h + 18}px">THE FILE</div>
<div class="sm ct" id="s10-fb" style="left:${COL.b}px;top:${FILE.y + FILE.h + 18}px">THE SAME FILE</div>
<div class="sm toy" id="s10-toy" data-dx="${mx + SHIFT - jarX.b}" data-dy="${my - JAR.y}" data-px="${SH.px}" data-py="${SH.py}">A TOY BROWSER, BUILT TWICE ON THIS MAC, AS TWO MACHINES WOULD</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const d = $("#s10-toy").dataset, DX = +d.dx, DY = +d.dy, PX = +d.px, PY = +d.py;
    // the shelf, full now, and a machine on each side
    tl.fromTo([g("frame"), g("jars"), g("mine")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.05 }, S);
    ["desk", "laptop", "plankA", "plankB"].forEach((key, i) => {
      show(key, S + 0.1 + i * 0.06);
      k.draw(g(key), S + 0.1 + i * 0.06, 0.5, 0.5);
    });
    show("cardA", S + 0.15);
    show("cardB", S + 0.25);
    tl.fromTo([$("#s10-la"), $("#s10-na")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.25);
    show("jarA", S + 0.35, 0.3);
    show("ghostB", S + 0.5);
    k.draw(g("ghostB"), S + 0.5, 0.5, 0.2);
    k.rise($("#s10-toy"), S + 0.5, { y: 8, dur: 0.5 });
    k.rise($("#s10-ca"), S + 0.9, { y: 8, dur: 0.5 });
    // the laptop knows the name before the work: its label is written, its jar is empty
    k.fade($("#s10-lb"), w("know"), 0.25);
    tl.fromTo($("#s10-nb"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power2.inOut" }, w("name") - 0.15);
    // look on the shared shelf: from place to place, to the one with that name
    const lk = g("look"), hops = [[2, 1], [2, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [0, 0]], t0 = w("look") - 0.1, dt = (w("shelf") + 0.15 - t0) / (hops.length - 1);
    show("look", t0 - 0.05, 0.12);
    hops.forEach(([x, y], i) => { if (i) tl.fromTo(lk, { x: hops[i - 1][0] * PX, y: hops[i - 1][1] * PY }, { x: x * PX, y: y * PY, duration: dt * 0.6, ease: "power2.inOut", immediateRender: i === 1 }, t0 + (i - 1) * dt + dt * 0.4); });
    // it is there: take it (the shelf keeps its own)
    const a = w("there") - 0.1, b = w("take");
    tl.fromTo(lk, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.12, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, a);
    show("jarB", b - 0.12, 0.06);
    tl.fromTo(g("jarB"), { x: DX, y: DY }, { x: 0, y: 0, duration: 0.75, ease: "power3.inOut" }, b - 0.05);
    tl.fromTo(g("ghostB"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, b + 0.6);
    k.rise($("#s10-cb"), b + 0.7, { y: 8, dur: 0.5 });
    tl.fromTo(lk, { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, b + 0.9);
    // the file pays off: the same above both, so the same names
    const f = w("file") - 0.15;
    [["fileA", "#s10-fa", f], ["fileB", "#s10-fb", f + 0.35]].forEach(([key, l, at]) => {
      tl.fromTo(g(key), { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, at);
      k.rise($(l), at + 0.25, { y: 8, dur: 0.4 });
    });
    $$(".K-fileA .hot, .K-fileB .hot").forEach((h) => tl.fromTo(h, { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, w("versions") - 0.1));
    tl.fromTo([$("#s10-ga"), $("#s10-gb")], { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, w("names") - 0.15);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("look") + 0.2, vol: 0.12 }, { name: "tick", at: ctx.word("shelf"), vol: 0.14 }, { name: "seal", at: ctx.word("take") + 0.6, vol: 0.22 }];
  },
};
