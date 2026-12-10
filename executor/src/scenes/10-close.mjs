// 10 · Close. Dawn returns (the engine blends night back to paper) over the open's plate,
// which now gets its answers on the narrator's words (README.md:3-5, 57-58): ONE CHAT under
// the turns, the box drawn solid and named EXECUTOR with ONE CONTAINER, and UNPRIVILEGED ·
// UID 1000 at the user. Then the plate sinks to a ghost, the name draws on "Executor" and
// fills, the tagline lands on "sandbox", the public repository's address follows, and the
// maker's credit settles under it (MADE BY QuirqAI, with the q mark). Stillness to the end.

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink); }
#s10 .plate-svg .K-box { color: var(--link); }
#s10 .plate-svg .K-box text { fill: var(--link); }
#s10 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s10 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s10 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 240px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s10 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s10 .url { position: absolute; left: 50%; top: 620px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s10 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s10 .credit { position: absolute; left: 50%; top: 770px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s10 .credit svg { width: 30px; height: 30px; }
#s10 .credit .tile { fill: var(--ink); }
#s10 .credit .q { fill: var(--bg); }
#s10 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s10 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const branch = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3.4-11.2 6.6"/></svg>`;
    return `<div class="pw" id="s10-pw">${ctx.plate("turns")}</div>
<div class="wm" id="s10-wm" data-layout-allow-overlap><svg viewBox="0 0 1920 300" data-layout-allow-overlap><text x="960" y="236" text-anchor="middle" data-layout-allow-overlap>Executor</text></svg></div>
<div class="tag" id="s10-tag">The sandbox an AI coding agent works in.</div>
<div class="url" id="s10-url">${branch}github.com/quirq-ai/executor</div>
<div class="credit" id="s10-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const pw = $("#s10-pw");
    // the open's plate comes back whole
    tl.fromTo(pw, { opacity: 0, scale: 1.03, transformOrigin: "50% 85%" }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, S + 0.02);
    const keyed = (key, at, dur) => {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line")), at, dur, 0.1, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.3 }, at + 0.2);
    };
    keyed("chat", k.word(seg, "chat") - 0.15, 0.6);
    const box = k.word(seg, "container") - 0.2;
    tl.fromTo(svg.querySelector(".K-q text"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, box);
    keyed("box", box, 0.9);
    keyed("user", k.word(seg, "unprivileged") - 0.1, 0.7);
    // then it sinks to a ghost under the name
    const ex = k.word(seg, "Executor");
    tl.fromTo(pw, { opacity: 1, scale: 1 }, { opacity: 0.09, scale: 1.05, duration: 1.2, ease: "power2.inOut", immediateRender: false }, ex - 0.45);
    tl.fromTo(pw, { scale: 1.05 }, { scale: 1.07, duration: Math.max(0.2, S + T - (ex + 0.75)), ease: "none", immediateRender: false }, ex + 0.75);
    const text = $("#s10-wm text");
    tl.fromTo($("#s10-wm"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, ex - 0.36);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, ex - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, ex + 0.6);
    tl.fromTo($("#s10-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out", immediateRender: false }, ex - 0.35);
    k.rise($("#s10-tag"), k.word(seg, "sandbox") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s10-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "works") - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s10-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.35);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("container") - 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("Executor") - 0.3, vol: 0.14 },
    ];
  },
};
