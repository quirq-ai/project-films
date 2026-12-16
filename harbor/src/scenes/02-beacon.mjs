// 02 · What an image is, and where it is kept. Left to right: what is packed, the parcel, and
// the shed that keeps parcels. The team's parcels fill the bays, then leave one: beacon, in dev.
import { MODEL, bareQuay, stageCss } from "./_stage.mjs";
import { PARCEL, parcel } from "../../assets/plates/src/stage-geo.mjs";

const X = 752;
export default {
  id: "02",
  css: `${stageCss("#s02")}
#s02 .card { position: absolute; left: 118px; top: 330px; width: 590px; height: 384px; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -28px rgba(28,27,24,.35); font: 400 22px/38px "JetBrains Mono", monospace; color: var(--ink); }
#s02 .card .tag { position: absolute; left: 26px; top: 20px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s02 .card .ln { position: absolute; left: 26px; white-space: pre; }
#s02 .card .rl { position: absolute; left: 26px; right: 26px; height: 1.5px; background: var(--line); }
#s02 .card u { position: absolute; left: -2px; right: -2px; bottom: 2px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s02 .card .m { position: relative; display: inline-block; }
#s02 .sd { position: absolute; right: 26px; font: italic var(--serif-w) 28px/38px var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s02 .ov .crate { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }
#s02 .ov .crate text { stroke: none; }
#s02 .call { position: absolute; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s02 .under { position: absolute; left: 1010px; width: 780px; top: 822px; text-align: center; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const e = ctx.esc;
    return `${ctx.fig(2, MODEL)}
<div class="ttl">One image, called beacon</div>
${bareQuay(ctx, "s02")}
<div class="card" id="s02-card"><div class="tag">DOCKERFILE</div><div class="tag" style="left:auto;right:26px">LOCAL RUN · 16 DEC 2026</div>
<div class="ln" style="top:52px">${e("FROM ")}<span class="m">${e("debian:trixie")}<u id="s02-u0"></u></span></div><div class="sd" id="s02-n0" style="top:52px">all it needs</div>
<div class="ln" style="top:96px">${e("COPY ")}<span class="m">beacon<u id="s02-u1"></u></span>${e(" /usr/local/bin/beacon")}</div><div class="sd" id="s02-n1" style="top:134px">the program</div>
<div class="ln" style="top:176px">${e('CMD ["beacon"]')}</div>
<div class="rl" style="top:236px"></div><div class="tag" style="top:258px">RUN IT</div>
<div class="ln" style="top:286px">${e("$ docker run beacon:1.0")}</div><div class="ln" id="s02-out" style="top:322px">${e("beacon 1.0 is lit")}</div></div>
<svg class="ov" viewBox="0 0 1600 1000"><g class="crate" id="s02-parcel">${parcel(X, 782, "beacon:1.0")}</g></svg>
<div class="call" id="s02-an" style="left:${X}px;width:${PARCEL.w}px;text-align:center;top:632px">an image</div>
<div class="st" id="s02-shed">${ctx.plate("harbour")}</div>
<div class="under" id="s02-t0">a registry: where a team keeps its images</div>
<div class="under" id="s02-t1">the registry you run yourself</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.drawPlate($("#s02-quay"), S, 1.2, { mainSpread: 0.3 });
    k.rise($("#s02-card"), S, { y: 22, dur: 0.5 });
    k.drawPlate($("#s02-shed"), S + 0.15, 2.4, { mainSpread: 0.4, detSpread: 0.5 });
    k.strike($("#s02-u1"), w("program") - 0.1, 0.45);
    k.rise($("#s02-n1"), w("program"), { y: 8, dur: 0.4 });
    k.rise($("#s02-parcel"), w("packed") - 0.15, { y: -20, dur: 0.45 });
    k.rise($("#s02-an"), w("packed") + 0.1, { y: 8, dur: 0.4 });
    k.strike($("#s02-u0"), w("all") - 0.05, 0.45);
    k.rise($("#s02-n0"), w("all") + 0.05, { y: 8, dur: 0.4 });
    k.fade($("#s02-out"), w("needs") + 0.35, 0.3);
    // a registry, full of a team's images
    k.rise($("#s02-t0"), w("registry") - 0.1, { y: 8, dur: 0.4 });
    tl.fromTo($$(".K-others .o"), { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.11 }, w("team") - 0.1);
    // this one is called Harbor
    k.rise($(".K-sign"), w("Harbor") - 0.1, { y: -14, dur: 0.45 });
    tl.fromTo($("#s02-t0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("registry", 1) - 0.2);
    k.rise($("#s02-t1"), w("registry", 1) + 0.05, { y: 8, dur: 0.4 });
    // and here it holds one
    tl.fromTo($$(".K-others .o"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", stagger: 0.05, immediateRender: false }, w("holds") - 0.15);
    k.rise($(".K-beacon"), w("beacon") - 0.15, { y: -18, dur: 0.45 });
    k.rise($(".K-dev"), w("project") - 0.05, { y: -10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("packed"), vol: 0.22 }, { name: "bell", at: ctx.word("Harbor") - 0.05, vol: 0.2 }, { name: "seal", at: ctx.word("beacon") - 0.05, vol: 0.24 }, { name: "tick", at: ctx.word("project"), vol: 0.2 }];
  },
};
