// Parts shared by the scenes of this film.
//
//   strip()   the film's one picture: five cards and the line THE CLICK, always in the same place.
//             `small: true` is the same strip as a row of words, for frames whose drawing needs room.
//   sky()     a constellation from the lab's own star data, white on navy.
//   page()    one page of the star guide, drawn small: its frame, its stars, its name.
//   win()     a browser window around a real picture of the site (assets/captures).
//   withKit() gives a scene's motion the helpers below (`h`). A motion function runs in the page on
//             its own, so the helpers travel with it as text.

import { SKY } from "../../lab/site/lib/stars.js";

export { SKY };
export const find = (slug) => SKY.find((c) => c.slug === slug);

// ------------------------------------------------------------------------------ the strip
export const CLICK_X = 960; // THE CLICK stands at the middle of the screen in every frame
export const STEPS = ["ask", "find", "make", "send", "show"];
const BIG = { right: 980, left: 126, step: 166, w: 150 };
const SMALL = { right: 980, left: 488, step: 92, w: 84 };
export const WHEN = { ask: "WHEN SEEN", find: "WHEN BUILT", make: "WHEN BUILT", send: "WHEN SEEN" };

const ICON = {
  ask: `<path d="M6 5H58V33H30L20 42V33H6Z"/><path class="f" d="M27 15.5a5.4 5.4 0 1 1 7.6 5c-1.7.8-2.4 1.7-2.4 3.4"/><path class="f" d="M32.2 28.4v.4"/>`,
  find: `<circle cx="27" cy="19" r="14.5"/><path d="M37.6 29.6L52 43"/><path class="f" d="M18.5 19a8.5 8.5 0 0 1 8.5-8.5"/>`,
  make: `<path d="M12 43V21H42L52 30V43Z"/><path d="M42 21V30H52"/><path class="f" d="M19 32H34M19 37.5H42"/><path d="M27 2V9M20 9H34V15H20Z"/><path class="f" d="M8 8L12 11M8 16H13M46 8L42 11M46 16H41"/>`,
  send: `<path d="M20 12H58V40H20Z"/><path d="M20 12L39 28L58 12"/><path class="f" d="M4 18H14M8 26H14M2 34H14"/>`,
  show: `<rect x="5" y="4" width="54" height="38" rx="4"/><path d="M5 13H59"/><path class="f" d="M10 8.5h.2M15 8.5h.2"/><path class="f" d="M32 18.5V22M32 33.5V37M22.8 27.8H26.2M37.8 27.8H41.2M25.6 21.4L28 23.8M36 31.8L38.4 34.2M38.4 21.4L36 23.8M28 31.8L25.6 34.2"/>`,
};

export const stripCss = (sc) => `
${sc} .st { position: absolute; inset: 0; pointer-events: none; }
${sc} .st .base { position: absolute; left: 126px; top: 853px; width: 1668px; height: 2px; background: var(--con); transform-origin: 50% 50%; }
${sc} .st .vl { position: absolute; left: 958.6px; top: 742px; width: 2.8px; height: 134px; background: var(--ink); transform-origin: 50% 0; }
${sc} .st .vlab { position: absolute; left: 810px; top: 714px; width: 300px; text-align: center; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; text-indent: 5px; color: var(--ink); white-space: nowrap; }
${sc} .st .bef, ${sc} .st .aft { position: absolute; top: 716px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
${sc} .st .bef { left: 126px; }
${sc} .st .aft { right: 126px; }
${sc} .st .sl { position: absolute; top: 752px; width: 150px; height: 98px; border: 2px dashed var(--con); border-radius: 12px; }
${sc} .st .c { position: absolute; top: 752px; width: 150px; height: 98px; }
${sc} .st .c .in, ${sc} .st .c .on { position: absolute; inset: 0; border-radius: 12px; border: 2.4px solid var(--ink); background: var(--surface); color: var(--ink); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 14px 26px -18px rgba(28,27,24,.5); }
${sc} .st .c .on { border-color: var(--link); color: var(--link); background: color-mix(in oklab, var(--link) 9%, var(--surface)); }
${sc} .st .c svg { width: 64px; height: 46px; overflow: visible; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
${sc} .st .c svg .f { stroke-width: 2.2; }
${sc} .st .c b { font: 600 22px/1 "JetBrains Mono", monospace; letter-spacing: 1px; }
${sc} .st .tg { position: absolute; top: 862px; width: 166px; margin-left: -8px; text-align: center; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--muted); white-space: nowrap; }
${sc} .sm .vl { top: 826px; height: 52px; }
${sc} .sm .vlab { top: 800px; font-size: 17px; letter-spacing: 4px; text-indent: 4px; }
${sc} .sm .bef { left: auto; right: 1448px; top: 848px; }
${sc} .sm .aft { right: auto; left: 1456px; top: 848px; }
${sc} .sm .sl, ${sc} .sm .c { top: 836px; width: 84px; height: 40px; border-radius: 9px; }
${sc} .sm .c .in, ${sc} .sm .c .on { border-width: 2px; border-radius: 9px; box-shadow: none; }
${sc} .sm .c b { font-size: 19px; letter-spacing: 0; }
`;

/**
 * The strip. `left` are the steps that stand before the click at the END of the scene, `right` those
 * after it; `gone` are the dashed places. `moved`: the steps that change sides during the scene (their
 * cards lie on top, and the place they leave is drawn when they go). Ids: <p>-c-ask, <p>-s-ask, <p>-t-ask.
 */
export function strip(p, { left = [], right = [], slots = null, moved = [], small = false, base = !small, labels = true } = {}) {
  const G = small ? SMALL : BIG;
  const at = (side, s) => G[side] + STEPS.indexOf(s) * G.step;
  const one = (s, side) => `<div class="c" id="${p}-c-${s}" style="left:${at(side, s)}px;z-index:${moved.includes(s) ? 5 : 2}"><div class="in">${small ? "" : `<svg viewBox="0 0 64 46">${ICON[s]}</svg>`}<b>${s}</b></div><div class="on" id="${p}-o-${s}" style="opacity:0" data-layout-allow-overlap>${small ? "" : `<svg viewBox="0 0 64 46">${ICON[s]}</svg>`}<b data-layout-allow-overlap>${s}</b></div></div>`;
  const empty = slots ?? left;
  return `<div class="st${small ? " sm" : ""}" id="${p}-st">
${base ? `<div class="base" id="${p}-base"></div>` : ""}
${empty.map((s) => `<div class="sl" id="${p}-s-${s}" style="left:${at("right", s)}px"></div>`).join("")}
<div class="vl" id="${p}-vl"></div><div class="vlab" id="${p}-vlab">THE CLICK</div>
${labels ? `<div class="bef" id="${p}-bef">BEFORE</div><div class="aft" id="${p}-aft">AFTER</div>` : ""}
${[...left.map((s) => one(s, "left")), ...right.map((s) => one(s, "right"))].join("")}
${small ? "" : left.map((s) => `<div class="tg" id="${p}-t-${s}" style="left:${at("left", s)}px">${WHEN[s] ?? ""}</div>`).join("")}
</div>`;
}

// ------------------------------------------------------------------------------ stars and pages
export const skyCss = (sc) => `
${sc} { --navy: #14213d; --thread: #8f9fc6; --star: #ffffff; }
${sc} .sky { display: block; width: 100%; height: auto; }
${sc} .sky .bg { fill: var(--navy); }
${sc} .sky line { stroke: var(--thread); stroke-width: 1; stroke-linecap: round; }
${sc} .sky circle { fill: var(--star); }
${sc} .pg { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 8px; color: var(--ink); box-shadow: 0 14px 26px -18px rgba(28,27,24,.5); }
${sc} .pg .ph { display: flex; align-items: center; gap: 6%; height: 9%; padding: 0 8%; border-bottom: 1.5px solid var(--line); }
${sc} .pg .ph i { display: block; height: 3px; border-radius: 2px; background: var(--ink2); }
${sc} .pg .ph i:first-child { width: 34%; }
${sc} .pg .ph i:nth-child(2) { width: 16%; opacity: .6; }
${sc} .pg .ph i:last-child { margin-left: auto; width: 22%; height: 7px; background: none; border: 1.4px solid var(--ink2); }
${sc} .pg .pb { position: absolute; left: 8%; right: 8%; top: 15%; }
${sc} .pg .pn { position: absolute; left: 0; right: 0; bottom: 3%; text-align: center; font: 500 20px/1 var(--serif); white-space: nowrap; }
${sc} .pg .mk { position: absolute; inset: -5px; border: 4px solid var(--link); border-radius: 12px; }
`;
export const starDots = ({ stars, lines }) =>
  lines.map(([a, b]) => `<line pathLength="100" x1="${stars[a][0]}" y1="${stars[a][1]}" x2="${stars[b][0]}" y2="${stars[b][1]}"/>`).join("") +
  stars.map(([x, y, bright]) => `<circle cx="${x}" cy="${y}" r="${(2.9 - bright * 0.48).toFixed(2)}"/>`).join("");
export const sky = (slug, cls = "") => `<svg class="sky ${cls}" viewBox="0 0 100 100"><rect class="bg" width="100" height="100" rx="3"/>${starDots(find(slug))}</svg>`;
/** One page of the guide, w wide and 1.28 w high. `mark` adds the ring that follows Orion. */
export const page = (slug, { id, x = 0, y = 0, w = 140, name = true, mark = false, size, attr = "" } = {}) => `<div class="pg" ${id ? `id="${id}"` : ""} style="left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.28)}px" ${attr}><div class="ph"><i></i><i></i><i></i></div><div class="pb">${sky(slug)}</div>${name ? `<div class="pn" style="font-size:${size ?? Math.max(16, Math.round(w * 0.145))}px">${find(slug).name}</div>` : ""}${mark ? `<div class="mk" ${id ? `id="${id}-mk"` : ""}></div>` : ""}</div>`;

/** What the server has instead of the folders: the table's three rows, and the twelve finished pages.
 *  B is the bay of the cabinet on the screen. Ids: <p>-bt (the table), <p>-bp (the pages). */
export const bayCss = (sc) => `
${sc} .bt { position: absolute; border: 2.2px solid var(--ink); border-radius: 6px; background: var(--surface); }
${sc} .bt p { display: flex; align-items: center; height: 24.6px; padding: 0 9px; border-bottom: 1.4px solid var(--line); font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: -0.3px; color: var(--ink); white-space: nowrap; }
${sc} .bt p:last-child { border: 0; }
${sc} .bp { position: absolute; display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px 4px; }
${sc} .bp svg { display: block; width: 100%; border: 1.6px solid var(--ink); border-radius: 3px; overflow: hidden; }
${sc} .bp svg rect { fill: var(--navy); }
${sc} .bp svg line { stroke: var(--thread); stroke-width: 2; }
${sc} .bp svg circle { fill: #fff; }
`;
export const bayIn = (p, B) => `<div class="bt" id="${p}-bt" style="left:${B.x + 20}px;top:${B.y + 20}px;width:${B.w - 32}px;height:78px"><p>/</p><p>/stars/tonight</p><p>/stars/[name]</p></div>
<div class="bp" id="${p}-bp" style="left:${B.x + 20}px;top:${B.y + 110}px;width:${B.w - 32}px">${SKY.map((c) => `<svg viewBox="0 0 100 128"><rect width="100" height="128"/><g transform="translate(0 14)">${starDots(c)}</g></svg>`).join("")}</div>`;

// ------------------------------------------------------------------------------ the browser
export const winCss = (sc) => `
${sc} .win { position: absolute; border: 2.4px solid var(--ink); border-radius: 14px; background: var(--surface); overflow: hidden; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -34px rgba(28,27,24,.45); }
${sc} .win .wb { position: absolute; left: 0; right: 0; top: 0; height: 46px; display: flex; align-items: center; gap: 10px; padding: 0 18px; border-bottom: 2px solid var(--ink); background: var(--bg); }
${sc} .win .wb i { width: 12px; height: 12px; border-radius: 50%; border: 1.8px solid var(--ink2); flex: none; }
${sc} .win .ad { position: relative; margin-left: 16px; flex: 1; height: 30px; border: 1.8px solid var(--con); border-radius: 999px; background: var(--surface); }
${sc} .win .ad span { position: absolute; left: 18px; top: 0; font: 500 18px/27px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .win .wp { position: absolute; left: 0; right: 0; top: 46px; bottom: 0; overflow: hidden; background: #faf7f0; }
${sc} .pic { position: absolute; left: 0; top: 0; width: 100%; aspect-ratio: 960 / 600; background: #faf7f0; }
${sc} .pic img { position: absolute; left: 0; top: 0; width: 100%; height: auto; display: block; }
${sc} .pic .hd { position: absolute; left: 0; top: 0; width: 100%; height: 13%; overflow: hidden; }
${sc} .ptr { position: absolute; width: 38px; height: 46px; overflow: visible; filter: drop-shadow(0 5px 6px rgba(28,27,24,.35)); z-index: 9; }
${sc} .ptr path { fill: var(--ink); stroke: var(--surface); stroke-width: 2.6; stroke-linejoin: round; }
${sc} .ring { position: absolute; width: 76px; height: 76px; margin: -38px 0 0 -38px; border: 3.4px solid var(--link); border-radius: 50%; opacity: 0; z-index: 8; }
`;
/** A picture of the site. Only the first visit of the lab typed nothing, so `plain` lays its header over the
 *  other picture: the header is the same on every page. */
export const pic = (ctx, id, file, { plain = false } = {}) => `<div class="pic" id="${id}"><img src="${ctx.capture(file)}" alt="">${plain ? `<div class="hd"><img src="${ctx.capture("list.png")}" alt=""></div>` : ""}</div>`;
/** A window w wide whose page area is `h` high. `pages`: [[id, file, address, { plain }], ...], the later ones on top. */
export const win = (ctx, { id, x, y, w, h, pages, cls = "", more = "" }) => `<div class="win ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h + 46}px"><div class="wb"><i></i><i></i><i></i><div class="ad">${pages.map(([pid, , a]) => `<span id="${pid}-a" data-layout-allow-overlap>${a}</span>`).join("")}</div></div><div class="wp">${pages.map(([pid, file, , o]) => pic(ctx, pid, file, o)).join("")}${more}</div></div>`;
/** The pointer; its tip is at the element's own place (x, y). */
export const pointer = (id, x, y) => `<svg class="ptr" id="${id}" viewBox="0 0 38 46" style="left:${x - 4}px;top:${y - 3}px"><path d="M4 3V34.5L12 27.6L17.6 40.6L23.8 37.8L18.2 25.2H29Z"/></svg><div class="ring" id="${id}-ring" style="left:${x}px;top:${y}px"></div>`;

/** The glass that stands for "find": its middle is at the element's own place (x, y). */
export const lensCss = (sc) => `
${sc} .lens { position: absolute; width: 130px; height: 130px; margin: -47px 0 0 -47px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 6; stroke-linecap: round; z-index: 6; }
${sc} .lens circle { fill: color-mix(in oklab, var(--link) 9%, transparent); }
${sc} .lens .gl { stroke-width: 3.4; opacity: .55; }
`;
export const lens = (id, x, y, w = 130) => `<svg class="lens" id="${id}" viewBox="0 0 130 130" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;margin:${(-47 * w) / 130}px 0 0 ${(-47 * w) / 130}px"><circle cx="47" cy="47" r="36"/><path d="M74 74L106 106"/><path class="gl" d="M25 47A22 22 0 0 1 47 25"/></svg>`;

/** A place on a page picture (in the site's own pixels, 960 wide) as a place on the screen. */
export const onPage = (W, px, py) => [Math.round(W.x + 2 + (px * (W.w - 4)) / 960), Math.round(W.y + 48 + (py * (W.w - 4)) / 960)];

// ------------------------------------------------------------------------------ motion helpers
function kit(tl, k, seg, el, p) {
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  const id = (s) => el.querySelector("#" + p + "-" + s);
  const GO = { big: 854, small: 492 };
  const h = {
    $, $$, id,
    w: (x, n) => k.word(seg, x, n),
    /** Appear or go at once (three frames), for things that are there or not there. */
    on(e, at, dur = 0.1) { if (e) tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at); },
    off(e, at, dur = 0.1, from = 1) { if (e) tl.fromTo(e, { opacity: from }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at); },
    /** From one opacity to another, later in the scene. */
    dim(e, at, from, to, dur = 0.5) { tl.fromTo(e, { opacity: from }, { opacity: to, duration: dur, ease: "none", immediateRender: false }, at); },
    /** Through places [t, x, y] (offsets from where the element stands), one eased move between each two. */
    glide(e, pts, ease = "power2.inOut") {
      for (let i = 0; i < pts.length - 1; i++) {
        const [t0, x0, y0] = pts[i], [t1, x1, y1] = pts[i + 1];
        tl.fromTo(e, { x: x0, y: y0 }, { x: x1, y: y1, duration: t1 - t0, ease, immediateRender: i === 0 }, t0);
      }
    },
    /** Along a line of places [x, y] at an even speed. */
    along(e, pts, at, dur, first = true) {
      const L = pts.slice(1).map(([x, y], i) => Math.hypot(x - pts[i][0], y - pts[i][1])), sum = L.reduce((a, b) => a + b, 0);
      let t = at;
      L.forEach((l, i) => {
        const d = Math.max(0.02, (dur * l) / sum);
        tl.fromTo(e, { x: pts[i][0], y: pts[i][1] }, { x: pts[i + 1][0], y: pts[i + 1][1], duration: d, ease: "none", immediateRender: first && i === 0 }, t);
        t += d;
      });
    },
    /** The pointer presses: it dips, and a ring opens. */
    press(ptr, at) {
      tl.fromTo(ptr, { scale: 1, transformOrigin: "10% 6%" }, { scale: 0.82, duration: 0.09, ease: "power2.out", immediateRender: false }, at - 0.09);
      tl.fromTo(ptr, { scale: 0.82 }, { scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, at + 0.03);
      const r = el.querySelector("#" + ptr.id + "-ring");
      tl.fromTo(r, { opacity: 0.9, scale: 0.2 }, { opacity: 0, scale: 1.25, duration: 0.7, ease: "power2.out", immediateRender: false }, at);
    },
    /** A card takes the accent at `at`, and gives it back after `dur` (no `dur`: it keeps it). */
    light(s, at, dur) {
      const o = id("o-" + s);
      tl.fromTo(o, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, at);
      if (dur) tl.fromTo(o, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, at + dur);
    },
    /** A card drops into its place right of the line (frame 02). */
    land(s, at) {
      const c = id("c-" + s);
      tl.fromTo(c, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.34, ease: "power3.out" }, at - 0.06);
      h.light(s, at - 0.06, 1.3);
    },
    /** A card hops over the line to the left: it leaves a dashed place, and its moment is written under it.
     *  `from`: "right" (the default) or "left" for a step that goes back after the click. */
    cross(s, at, o = {}) {
      const c = id("c-" + s), sl = id("s-" + s), tg = id("t-" + s), small = id("st").classList.contains("sm");
      const go = GO[small ? "small" : "big"] * (o.back ? -1 : 1), hop = small ? -14 : -16, d = o.dur ?? 0.95;
      tl.fromTo(c, { x: go }, { x: 0, duration: d, ease: "power2.inOut" }, at);
      const box = [c.querySelector(".in"), c.querySelector(".on")];
      tl.fromTo(box, { y: 0 }, { y: hop, duration: d * 0.5, ease: "power2.out", immediateRender: false }, at);
      tl.fromTo(box, { y: hop }, { y: 0, duration: d * 0.5, ease: "power2.in", immediateRender: false }, at + d * 0.5);
      h.light(s, at - 0.12, (o.hold ?? 1.4) + d);
      if (sl && !o.back) tl.fromTo(sl, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + 0.1);
      if (tg) k.rise(tg, at + d * 0.85, { y: -8, dur: 0.4 });
    },
  };
  return h;
}
export const withKit = (p, fn) => {
  const f = () => {};
  f.toString = () => `function (tl, S, T, k, seg, el) { const h = (${kit.toString()})(tl, k, seg, el, ${JSON.stringify(p)}); (${fn.toString()})(tl, S, T, k, seg, el, h); }`;
  return f;
};
