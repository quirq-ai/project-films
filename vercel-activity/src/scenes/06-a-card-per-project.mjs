// 06 · A card per project (LOCAL RUN). The page's three real project cards; under each, the
// aliases the stand-in API gives that project (made-up, FACTS.md "The local run"). On
// "custom domain" the card's domain is ringed and the custom aliases appear (the shortest
// one is the card's, activity.ts:194-201, 279). On "Vercel's own addresses" the *.vercel.app
// aliases appear, the team's slug in them is underlined on "team's slug", and they are
// struck on "left out" (activity.ts:192-193: they carry the team slug). example-app has no
// custom alias, so its card has no domain.

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 588, w: 1128, h: 172 };
const M = { x: 240, y: 226, w: 1440 };
// one column per card: [left x of the card in 1x, aliases]
const COLS = [
  [245, [["example.com", "card"], ["www.example.com", "custom"], ["example-site-|example-team|.vercel.app", "own"], ["example-site-git-main-|example-team|.vercel.app", "own"]]],
  [619, [["example-app-|example-team|.vercel.app", "own"], ["example-app-git-main-|example-team|.vercel.app", "own"]]],
  [994, [["docs.example.com", "card"], ["example-docs-|example-team|.vercel.app", "own"]]],
];

export default {
  id: "06",
  css: `
#s06 .hd { position: absolute; left: 251px; top: 476px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s06 .hd b { font-weight: 500; color: var(--ink); }
#s06 .rule { position: absolute; left: 251px; width: 1418px; top: 506px; height: 1.5px; background: var(--line); transform-origin: 0 50%; }
#s06 .al { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s06 .al.own { color: var(--ink2); }
#s06 .al .pill { display: inline-block; margin-left: 12px; padding: 4px 9px; border: 1.5px solid var(--link); border-radius: 999px; font: 500 12px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); vertical-align: 1px; }
#s06 .al .why { margin-left: 12px; font: italic var(--serif-w) 19px/1 var(--serif); color: var(--muted); }
#s06 .slug { position: relative; }
#s06 .slug u { position: absolute; left: 0; right: 0; bottom: -5px; height: 2.5px; background: var(--link); transform-origin: 0 50%; }
#s06 .st { position: absolute; left: -4px; right: -4px; top: 8px; height: 2px; background: var(--link); transform-origin: 0 50%; }
#s06 .none { position: absolute; font: italic var(--serif-w) 24px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s06 .ref { position: absolute; left: 251px; top: 760px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const e = ctx.esc;
    // the domains on the cards: example.com (1x 261..340) and docs.example.com (1010..1126), y 698
    const d1 = { cx: X(300), cy: Y(698), rx: 58, ry: 17 };
    const d3 = { cx: X(1068), cy: Y(698), rx: 80, ry: 17 };
    let als = "";
    COLS.forEach(([cx, list], c) => {
      const x = X(cx) + 16;
      list.forEach(([a, kind], i) => {
        const y = 534 + i * 44;
        const parts = a.split("|");
        const text = parts.length === 3 ? `${e(parts[0])}<span class="slug">${e(parts[1])}<u></u></span>${e(parts[2])}` : e(a);
        const tail = kind === "card" ? `<span class="pill">ON THE CARD</span>` : kind === "custom" ? `<span class="why">custom, longer</span>` : "";
        const st = kind === "own" ? `<b class="st"></b>` : "";
        als += `<div class="al ${kind}" id="s06-a${c}${i}" style="left:${x}px;top:${y}px"><span style="position:relative">${text}${st}</span>${tail}</div>`;
      });
    });
    return `${ctx.fig(3, "PROJECT CARDS · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s06-d1" cx="${d1.cx}" cy="${d1.cy}" rx="${d1.rx}" ry="${d1.ry}"/>
  <ellipse pathLength="100" id="s06-d3" cx="${d3.cx}" cy="${d3.cy}" rx="${d3.rx}" ry="${d3.ry}"/>
</svg>
<div class="hd" id="s06-hd"><b>ALIASES</b> · WHAT THE STAND-IN API GIVES EACH PROJECT</div>
<div class="rule" id="s06-rule"></div>
${als}
<div class="none" id="s06-none" style="left:${X(619) + 16}px;top:640px">no custom domain,<br>so the card shows none</div>
<div class="ref" id="s06-ref">customDomains(): drop *.vercel.app, keep the shortest · src/lib/activity.ts:192-201</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m-cam"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("#s06-hd"), S + 0.7, { y: 8, dur: 0.5 });
    k.strike($("#s06-rule"), S + 0.8, 0.9, 0);
    k.rise($("#s06-ref"), S + 1.1, { y: 6, dur: 0.5 });
    const cu = k.word(seg, "custom") - 0.15;
    k.draw([$("#s06-d1"), $("#s06-d3")], cu, 0.6, 0.25, "power2.inOut");
    k.rise([$("#s06-a00"), $("#s06-a01"), $("#s06-a20")], cu + 0.3, { y: 10, dur: 0.5, stagger: 0.12 });
    const own = $$("#s06 .al.own");
    k.rise(own, k.word(seg, "Vercel's") - 0.1, { y: 10, dur: 0.5, stagger: 0.1 });
    k.rise($("#s06-none"), k.word(seg, "addresses") + 0.1, { y: 8, dur: 0.5 });
    k.strike($$("#s06 .slug u"), k.word(seg, "team's") - 0.1, 0.4, 0.08);
    const left = k.word(seg, "left") - 0.1;
    k.strike($$("#s06 .st"), left, 0.4, 0.08);
    tl.fromTo(own, { opacity: 1 }, { opacity: 0.5, duration: 0.5, ease: "none", immediateRender: false }, left + 0.45);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("left") - 0.05, vol: 0.22 }];
  },
};
