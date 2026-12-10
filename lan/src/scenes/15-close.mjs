// 15 · Close. Dawn returns (the engine blends night back to paper) over the opening's reply, a
// ghost this time: bob's localhost:8080 and alice's page. The name draws its outline on "lan"
// and fills; the tagline lands on its words ("port", "folder", "team", then "no one else");
// the repository's address settles under it, then the maker's credit (Made by QuirqAI, with
// the quirq mark). Then stillness while the music resolves.

import { termCss, termCard } from "./_term.mjs";
import { out, log } from "./_run.mjs";

// the opening's two terminals, where they stood (01-hook.mjs), as a ghost
const T = { font: 22, lh: 38, pad: 24, padX: 30, gap: 18 };
const alice = log("alice-up"), bob = log("bob-up");
const GA = { x: 120, y: 214, w: 770, lines: [["c", "lan up --port web=3000 --dir assets=./build"], ["o", alice[0]], ["o", alice[1]], ["o", alice[4]], ["o", alice[5]]] };
const GB = { x: 900, y: 470, w: 900, lines: [["c", "lan up --connect alice/web=8080 --connect alice/assets=8081"], ["o", bob[0]], ["o", bob[1]], ["o", bob[2]], ["g", ""], ["c", "curl -s localhost:8080"], ["o", out("05-curl-web")[0]]] };

export default {
  id: "15",
  css: `${termCss("#s15", T)}
#s15 .ghost { position: absolute; inset: 0; filter: blur(0.8px); }
#s15 .ghost .term { box-shadow: none; }
#s15 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s15 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s15 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s15 .tag { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s15 .tag span { display: inline-block; }
#s15 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s15 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s15 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s15 .credit svg { width: 30px; height: 30px; }
#s15 .credit .tile { fill: var(--ink); }
#s15 .credit .q { fill: var(--bg); }
#s15 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s15 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const term = `<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 10l3 2.5L7 15M12.5 15h4.5"/></svg>`;
    return `<div class="ghost" id="s15-ghost">${termCard(ctx, "s15-ga", { ...GA, label: "LOCAL RUN · ALICE" })}${termCard(ctx, "s15-gb", { ...GB, label: "LOCAL RUN · BOB" })}</div>
<div class="wm" id="s15-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">lan</text></svg></div>
<div class="tag" id="s15-tag"><span id="s15-t1">Your port,</span> <span id="s15-t2">your folder,</span> <span id="s15-t3">your team,</span> <span id="s15-t4">and no one else.</span></div>
<div class="url" id="s15-url">${term}github.com/quirq-ai/lan</div>
<div class="credit" id="s15-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the opening's reply returns as a ghost, drifting back
    tl.fromTo($("#s15-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s15-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const lan = k.word(seg, "lan");
    const text = $("#s15-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, lan - 0.45);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, lan + 0.5);
    tl.fromTo($("#s15-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, lan - 0.45);
    k.rise($("#s15-t1"), k.word(seg, "port") - 0.12, { y: 14, dur: 0.7 });
    k.rise($("#s15-t2"), k.word(seg, "folder") - 0.12, { y: 14, dur: 0.7 });
    k.rise($("#s15-t3"), k.word(seg, "team") - 0.12, { y: 14, dur: 0.7 });
    k.rise($("#s15-t4"), k.word(seg, "no") - 0.12, { y: 14, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s15-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, end - 0.1);
    tl.fromTo($("#s15-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("lan") - 0.4, vol: 0.14 }, { name: "seal", at: ctx.seg.voStart + ctx.seg.vo.duration - 0.05, vol: 0.2 }];
  },
};
