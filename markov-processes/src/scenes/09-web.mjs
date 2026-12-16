// 09  The web, in about fifty rounds.  What the five equal rows leave: how often each page gets
// visited. The map again, and each page grows or shrinks to its share of one imaginary reader's
// clicks. Then the camera pulls back from five pages to a web of pages, ranked the same way.
import { CARD, CATS, DATA, GHOST, POS, TB, chip, kitCss, mapPages, now, pointer, r1, ribbon, table, tableRules, way } from "./_kit.mjs";
import { WEB, linkPath, pageMark, places, radius } from "../../assets/plates/src/web-geo.mjs";

const T = { ...TB }, LONG = DATA.ahead["16"].table, ROUND = Object.keys(WEB.rounds).map(Number);
const HW = 600, P = places(HW).map(([x, y]) => [r1(x + 140), r1(y + 222)]), UNIT = 132, RX = 1318;
const rad = (s) => Math.max(5, radius(s, UNIT)), R0 = rad(1 / P.length);
const SIZE = ROUND.map((n) => WEB.rounds[String(n)].map((s) => Math.round((rad(s) / 20) * 1000) / 1000));

// One reader on the five pages: the lab's own run of a million clicks, its first pages and the
// visits so far. Every count on screen, and the shares beside it, are that run's.
const { first: walk, sofar } = DATA.walker;
const pairs = CATS.flatMap((a, r) => CATS.map((b, c) => [r, c, a, b])).filter(([r, c]) => r !== c);

export default {
  id: "09",
  css: `${kitCss("#s09")}
#s09 .cam9 { position: absolute; inset: 0; transform-origin: 530px 540px; }
#s09 .wy { stroke: var(--ink2); opacity: .22; stroke-width: 2; }
#s09-l2 { left: ${T.x}px; top: 442px; font-size: 35px; }
#s09-l1 { left: ${T.x}px; top: 566px; }
#s09-cl { left: ${T.x - 4}px; top: 594px; font-size: 132px; }
#s09-loc { left: ${T.x}px; top: 742px; }
#s09 .chp { font-size: 27px; padding: 6px 11px; border-width: 2.2px; }
#s09-win { left: ${POS.leopard[0] + 116}px; top: ${POS.leopard[1] + 14}px; }
#s09 .web9 { transform-origin: 662px 522px; }
#s09 .ln { stroke: var(--ink2); stroke-width: 1.25; opacity: .42; }
#s09 .no { fill: var(--surface); stroke: var(--ink); stroke-width: 2; }
#s09 .no-l { stroke: var(--muted); stroke-width: 1.2; }
#s09 .top .no { fill: color-mix(in oklab, var(--link) 15%, var(--surface)); stroke: var(--link); stroke-width: 2.4; }
#s09 .rk { position: absolute; width: 44px; height: 44px; border-radius: 22px; background: var(--link); color: var(--surface); font: 600 25px/44px "JetBrains Mono", monospace; text-align: center; }
#s09 .jump { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 2 9; }
#s09-ex { left: 130px; top: 850px; font-size: 17px; }
#s09-who { left: ${RX}px; top: 218px; font-size: 18px; letter-spacing: 2.4px; }
#s09-pr { left: ${RX - 3}px; top: 248px; font-size: 76px; }
#s09-l3 { left: ${RX}px; top: 372px; }
#s09-mil { left: ${RX - 3}px; top: 402px; font-size: 86px; }
#s09-l4 { left: ${RX}px; top: 532px; }
#s09-rd { left: ${RX - 6}px; top: 552px; font-size: 196px; color: var(--link); letter-spacing: -0.01em; }
#s09-src { left: ${RX}px; top: 766px; width: 496px; }
`,
  html: (ctx) => `${ctx.fig(5, "VISITS, IN THE LONG RUN")}
<div class="cam9" id="s09-cam"><svg class="ov"><g id="s09-ghost" opacity=".15">${ribbon({ id: "s09-r", d: GHOST, W: 22 })}</g>${pairs.filter(([r, c]) => r < c).map(([, , a, b]) => `<path class="wy" d="${way(a, b)}"/>`).join("")}</svg>
${mapPages("s09")}<div id="s09-first">${now({ id: "s09-lead", x: POS.leopard[0], y: POS.leopard[1], w: CARD.w * 1.165, h: CARD.h * 1.165, tag: "FIRST" })}</div>
${CATS.map((k, i) => chip({ id: `s09-sh-${i}`, k, at: [POS[k][0], r1(POS[k][1] + 79 * Math.sqrt(LONG[0][i] / 20) + (k === "leopard" ? 11 : 4))], txt: "0" })).join("")}</div>
<svg class="ov"><g class="web9" id="s09-web">${WEB.links.map(([a, b], i) => `<path class="ln" d="${linkPath(P[a], P[b], 5, 5, i)}"/>`).join("")}<path class="jump" id="s09-jump" d="M0,0"/>${P.map(([x, y], i) => `<g class="${WEB.best.slice(0, 3).includes(i) ? "best" : ""}" transform="translate(${x} ${y})"><g class="nc" id="s09-n${i}">${pageMark(20)}</g></g>`).join("")}</g><g id="s09-cp">${pointer({ id: "s09-c", s: 1.7 })}</g></svg>
${WEB.best.slice(0, 3).map((i, j) => `<div class="rk" id="s09-k${j}" style="left:${r1(P[i][0] + rad(WEB.rounds["52"][i]) * 0.84 - 20)}px;top:${r1(P[i][1] - rad(WEB.rounds["52"][i]) * 0.93 - 24)}px" data-layout-allow-overlap>${j + 1}</div>`).join("")}
<div id="s09-tab"><svg class="ov">${tableRules(T, 1)}</svg>${table("s09", T, { values: LONG, heads: false })}</div>
<div class="lab" id="s09-l1" data-layout-allow-overlap>CLICKS BY ONE IMAGINARY READER</div><div class="dis" id="s09-cl" data-layout-allow-overlap>0</div><div class="it" id="s09-l2">how often each page gets visited, in a hundred</div><div class="lab" id="s09-loc">LOCAL RUN</div>
<div class="lab" id="s09-ex">EXAMPLE: A MADE-UP WEB OF 96 PAGES</div>
<div class="lab" id="s09-who" data-layout-allow-overlap>PAGE, BRIN, MOTWANI, WINOGRAD</div><div class="dis" id="s09-pr" data-layout-allow-overlap>PageRank, 1998</div>
<div class="lab" id="s09-l3" data-layout-allow-overlap>THE WEB THEY RANKED</div><div class="dis" id="s09-mil" data-layout-allow-overlap>322 million links</div>
<div class="lab" id="s09-l4" data-layout-allow-overlap>ROUNDS</div><div class="dis" id="s09-rd" data-layout-allow-overlap>0</div>
<div class="src" id="s09-src">Their reader picks any link on the page, and now and then jumps to a page at random.</div>
<div id="s09-data" hidden data-run="${JSON.stringify(sofar)}" data-walk="${JSON.stringify(walk)}" data-pos="${JSON.stringify(CATS.map((c) => POS[c]))}" data-size="${JSON.stringify(SIZE)}" data-round="${JSON.stringify(ROUND)}" data-tour="${JSON.stringify(WEB.walk.map((s) => (Array.isArray(s) ? [...P[s[0]], 1] : [...P[s], 0])))}"></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const D = $("#s09-data").dataset, run = JSON.parse(D.run), walk = JSON.parse(D.walk), pos = JSON.parse(D.pos), size = JSON.parse(D.size), round = JSON.parse(D.round), tour = JSON.parse(D.tour);
    const clamp = (v) => Math.max(0, Math.min(1, v)), io = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
    const cats = ["tiger", "lion", "leopard", "jaguar", "cheetah"];
    tl.set($("#s09-r-m"), { strokeDashoffset: 0 }, S);
    // ---- five rows that read the same: one row is left
    k.fade($("#s09-cam"), S, 0.3);
    k.fade($("#s09-tab"), S, 0.3);
    const left = w("left") - 0.25;
    for (let r = 1; r < 5; r++) {
      const row = [0, 1, 2, 3, 4].flatMap((c) => [$(`#s09-w-${r}-${c}`)]), nums = [0, 1, 2, 3, 4].map((c) => $(`#s09-n-${r}-${c}`));
      tl.fromTo([...row, ...nums], { y: 0 }, { y: -107 * r, duration: 0.65, ease: "power3.inOut" }, left);
      tl.fromTo(row, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, left + 0.55);
      // their numbers go before the rows meet, or five of them would smear over each other
      tl.fromTo(nums, { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none" }, left + 0.14);
    }
    // ---- how often each page gets visited
    const go = w("often") - 0.1, stop = w("wins") + 0.1;
    k.rise($("#s09-l2"), w("often"), { y: 10, dur: 0.4 });
    k.fade($$("#s09-l1, #s09-cl, #s09-loc"), w("often") - 0.2, 0.4);
    const shares = [0, 1, 2, 3, 4].map((i) => $("#s09-sh-" + i)), cards = cats.map((c) => $("#s09-p-" + c));
    // the first seven clicks one by one, as the pointer makes them; then they run together
    const click = [0.35, 0.72, 1.05, 1.34, 1.59, 1.8, 1.98], one = click.length, last = click[one - 1], end = stop - 0.9 - go;
    for (let i = one; i < walk.length - 1; i++) click.push(click[i - 1] + 0.12);
    tl.fromTo(shares, { opacity: 0, scale: 0.7, xPercent: -50, yPercent: -50, x: 0, y: 0 }, { opacity: 1, scale: 1, xPercent: -50, yPercent: -50, x: 0, y: 0, duration: 0.3, ease: "back.out(1.7)", stagger: 0.04 }, go + last + 0.05);
    tl.fromTo($("#s09-lead"), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, w("leopard") - 0.05);
    tl.fromTo($("#s09-lead-t"), { opacity: 0, xPercent: -50, x: 0 }, { opacity: 1, xPercent: -50, x: 0, duration: 0.25, ease: "none" }, w("leopard") - 0.05);
    // ---- 1998: pull back from five pages to a web
    const out = w("in", 1) - 0.08;
    tl.fromTo($("#s09-cam"), { scale: 1 }, { scale: 0.2, duration: 1.0, ease: "power2.in", immediateRender: false }, out);
    tl.fromTo($("#s09-cam"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, out + 0.5);
    tl.fromTo($$("#s09-tab, #s09-l1, #s09-cl, #s09-l2, #s09-loc"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, out);
    tl.fromTo($("#s09-web"), { scale: 1.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }, out + 0.5);
    k.fade($("#s09-ex"), out + 1.2, 0.4);
    k.rise($("#s09-pr"), w("1998") - 0.05, { y: 16, dur: 0.5 });
    k.fade($("#s09-who"), w("Google's") - 0.1, 0.4);
    k.fade($$("#s09-l4, #s09-rd"), w("ranked") - 0.1, 0.4);
    // one imaginary reader, and what they do
    const a = w("one") - 0.05, hop = 0.36;
    k.fade($("#s09-src"), w("imaginary"), 0.5);
    k.fade($("#s09-l3"), w("Over") - 0.1, 0.35);
    k.rise($("#s09-mil"), w("300") - 0.05, { y: 14, dur: 0.45 });
    const r0 = w("links") - 0.1, r1 = w("rounds") + 0.15;
    const cp = $("#s09-cp"), cur = $("#s09-c"), jump = $("#s09-jump"), nodes = size[0].map((_, i) => $("#s09-n" + i)), rd = $("#s09-rd"), cl = $("#s09-cl");
    // how far the run is: the visits after so many clicks
    const sofar = (s) => {
      if (s < last) return click.filter((c) => c <= s).length - 1;
      const lg = Math.log10(one) + (6 - Math.log10(one)) * Math.pow(clamp((s - last) / (end - last)), 1.2);
      let i = one - 1; while (i < run.length - 1 && Math.log10(run[i + 1][0]) <= lg + 1e-9) i++;
      return i;
    };
    // a page's size is its share, evened out over the counts around it, or it would shake
    const even = (i, c) => { let v = 0, q = 0; for (let j = -6; j <= 6; j++) { const r = run[Math.max(one - 1, Math.min(run.length - 1, i + j))], m = 7 - Math.abs(j); v += (m * 100 * r[c + 1]) / r[0]; q += m; } return v / q; };
    const render = (t) => {
      // on the five pages
      const s = t - go, at = sofar(s), far = run[at], made = far ? far[0] : 0, grow = io(clamp(Math.log10(made || 1) - 1));
      cl.textContent = made.toLocaleString("en-US");
      cats.forEach((_, i) => {
        // from a hundred clicks on, a page is as large as its share; every one of the first clicks shows
        const v = far ? (100 * far[i + 1]) / made : 0, hit = click.slice(0, one).reduce((m, c, j) => (walk[j + 1] === i && s >= c ? Math.max(m, 1 - clamp((s - c) / 0.28)) : m), 0);
        const z = (grow ? 1 + (Math.sqrt(even(at, i) / 20) - 1) * grow : 1) * (1 + 0.07 * hit);
        cards[i].style.transform = `scale(${z.toFixed(4)})`;
        shares[i].style.top = `${(pos[i][1] + 79 * z + (i === 2 ? 11 : 4)).toFixed(1)}px`;
        shares[i].textContent = String(Math.round(v));
      });
      let x = 0, y = 0, o = 0, dash = "M0,0";
      if (t < out + 0.5) {
        const i = click.filter((c) => c <= s).length, j = Math.min(i + 1, walk.length - 1), from = i ? click[i - 1] : 0, gap = (click[i] ?? from + 1) - from;
        const p = pos[walk[i]], q = pos[walk[j]], f = io(clamp(((s - from) / gap - 0.22) / 0.78));
        x = p[0] + (q[0] - p[0]) * f + 34; y = p[1] + (q[1] - p[1]) * f + 38; o = clamp((s + 0.25) / 0.2) * (1 - clamp((s - last - 0.35) / 0.35));
      } else {
        const s = Math.max(0, (t - a) / hop), i = Math.min(tour.length - 1, Math.floor(s)), j = Math.min(tour.length - 1, i + 1), f = i < tour.length - 1 ? io(clamp((s - i) / 0.72)) : 0, p = tour[i], q = tour[j];
        x = p[0] + (q[0] - p[0]) * f; y = p[1] + (q[1] - p[1]) * f; o = clamp((t - a + 0.25) / 0.3);
        if (q[2] && f > 0) dash = `M${p[0]},${p[1]}L${x.toFixed(1)},${y.toFixed(1)}`;
      }
      cp.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); cur.style.opacity = o.toFixed(3); jump.setAttribute("d", dash);
      // the rounds: every page passes its score on, again and again
      const g = clamp((t - r0) / (r1 - r0)), n = 52 * Math.pow(g, 1.35);
      rd.textContent = String(Math.round(n));
      let i = 0; while (i < round.length - 2 && n >= round[i + 1]) i++;
      const f = clamp((n - round[i]) / (round[i + 1] - round[i])), pop = (j) => clamp((t - out - 0.5 - (j % 12) * 0.05) / 0.3);
      nodes.forEach((e, j) => e.setAttribute("transform", `scale(${((size[i][j] + (size[i + 1][j] - size[i][j]) * f) * pop(j)).toFixed(4)})`));
    };
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    // settled
    const z = w("settled") + 0.2;
    [0, 1, 2].forEach((i) => tl.fromTo($("#s09-k" + i), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, r1 + 0.05 + i * 0.16));
    $$(".best").forEach((g) => tl.set(g, { attr: { class: "best top" } }, r1));
    tl.fromTo(rd, { scale: 1, transformOrigin: "0% 60%" }, { scale: 1.07, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, r1);
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("left") - 0.1, vol: 0.2 },
    { name: "tick", at: ctx.word("wins"), vol: 0.24 },
    { name: "whoosh", at: ctx.word("in", 1) - 0.1, vol: 0.2 },
    { name: "seal", at: ctx.word("rounds") + 0.15, vol: 0.24 },
  ],
};
