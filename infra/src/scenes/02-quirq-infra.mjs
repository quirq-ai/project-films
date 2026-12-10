// 02 · quirq infra. The name and the promise. Left: the name draws on "quirq", and the two
// ends of the film sit under it: PR #304 as it opened ("there") and the canary channel this
// Mac just read ("here"). Right: the live docs page (docs.quirq.dev/docs/infrastructure,
// 10 Dec 2026): "13 small repos" ringed on "thirteen", "results flow back" underlined on
// "recording". The counter runs back from the LOCAL RUN to the minute the PR opened.

import { mount } from "./_kit.mjs";

const CROP = { x: 396, y: 322, w: 810, h: 530 };
const M = { x: 870, y: 262, w: 900 };

export default {
  id: "02",
  css: `
#s02 .name { position: absolute; left: 130px; top: 300px; height: 150px; width: 700px; }
#s02 .name svg { width: 100%; height: 100%; overflow: visible; }
#s02 .name text { font-family: var(--display); font-weight: var(--display-w); font-size: 124px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 1900; paint-order: stroke; }
#s02 .sub { position: absolute; left: 134px; top: 490px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .end { position: absolute; left: 134px; width: 600px; display: flex; flex-direction: column; gap: 8px; padding: 18px 24px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); }
#s02 .end b { font: 600 26px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .end span { font: italic var(--serif-w) 27px/1.2 var(--serif); color: var(--ink2); }
#s02 .end i { position: absolute; right: 22px; top: 22px; font: 500 14px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 3px; color: var(--muted); }
#s02 #s02-e2 { border-color: var(--link); }
#s02 #s02-e2 b { color: var(--link); }
#s02 .down { position: absolute; left: 0; top: 0; }
`,
  html(ctx) {
    const m = mount(ctx, "docs-infrastructure@2x.png", CROP, M, { id: "s02-m" });
    const { X, Y } = m;
    const ring = { cx: Math.round((X(456) + X(561)) / 2), cy: Math.round((Y(337) + Y(356)) / 2), rx: Math.round((X(561) - X(456)) / 2 + 14), ry: Math.round((Y(356) - Y(337)) / 2 + 11) };
    const ul = [X(698), Y(507), X(932)];
    return `${ctx.fig(2, "THE THIRTEEN · DOCS.QUIRQ.DEV, LIVE 10 DEC 2026")}
<div class="name" id="s02-name"><svg viewBox="0 0 700 150"><text x="0" y="118">quirq infra</text></svg></div>
<div class="sub" id="s02-sub">QQ · QUIRQ-AI'S CI/CD</div>
<div class="end" id="s02-e1" style="top:560px"><i>THERE</i><b>PR #304</b><span>xo-space, opened 7 Dec, 07:06 UTC</span></div>
<div class="end" id="s02-e2" style="top:724px"><i>HERE</i><b>canary, generation 15</b><span>read on this Mac, 10 Dec</span></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s02-arw" d="M434 672L434 716M424 704L434 716L444 704"/>
</svg>
<div class="rig" id="s02-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s02-c1" cx="${ring.cx}" cy="${ring.cy}" rx="${ring.rx}" ry="${ring.ry}"/>
  <path pathLength="100" id="s02-c2" d="M${ul[0]} ${ul[1]}L${ul[2]} ${ul[1]}"/>
</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "75% 50%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    const began = k.word(seg, "began");
    k.counter(began - 0.05, "MIN SINCE PR #304", 0, 1.4);
    k.rise($("#s02-e1"), k.word(seg, "pull") - 0.1, { y: 14, dur: 0.6 });
    const q = k.word(seg, "quirq");
    const text = $("#s02-name text");
    tl.fromTo(text, { strokeDashoffset: 1900, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, q - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, q + 0.5);
    k.rise($("#s02-sub"), q + 0.6, { y: 8, dur: 0.5 });
    k.draw([$("#s02-c1")], k.word(seg, "thirteen") - 0.1, 0.6, 0, "power2.inOut");
    const there = k.word(seg, "there");
    tl.fromTo($("#s02-e1"), { scale: 1 }, { scale: 1.03, duration: 0.25, ease: "power2.out", immediateRender: false }, there - 0.1);
    tl.fromTo($("#s02-e1"), { scale: 1.03 }, { scale: 1, duration: 0.35, ease: "power2.inOut", immediateRender: false }, there + 0.15);
    k.draw([$("#s02-arw")], there + 0.05, 0.4, 0.1, "power2.out");
    k.rise($("#s02-e2"), k.word(seg, "here") - 0.1, { y: 14, dur: 0.6 });
    k.draw([$("#s02-c2")], k.word(seg, "recording") - 0.05, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("began") - 0.05, vol: 0.2 }];
  },
};
