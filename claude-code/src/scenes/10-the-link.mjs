// 10 · The link (night). The CONNECT link from the LOCAL RUN's logs in an address bar, its
// token cut to three characters. The token lights on "token", its bracket and "never sent" on
// "hash", the address's bracket on "browsers", and the request itself, GET /connect, with no
// token in it, on "never" (README.md:37-38; server.mjs:118,134). On "Without" the connect page
// opened with no token, from the LOCAL RUN in its dark scheme (server.mjs:140), rises below;
// "This link is not valid." is underlined on "valid". The bed closes in under this beat.

import { mount, PL } from "./_mount.mjs";

const CROP = { x: 466, y: 34, w: 524, h: 112 };
const M = { x: 600, y: 646, w: 786 };

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .L-lbl .url { fill: var(--ink); }
#s10 .plate-svg .K { color: var(--ink2); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-tok, #s10 .plate-svg .K-bb { color: var(--link); }
#s10 .plate-svg .K-tok text, #s10 .plate-svg .K-bb text { fill: var(--link); }
#s10 .plate-svg .K-rq text { fill: var(--ink); }
#s10 .tag { position: absolute; left: ${M.x}px; top: ${M.y - 50}px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "connect-invalid-dark@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    // capture pixels (1x): "This link is not valid." 480..626 x 112..131
    const u = `<path pathLength="100" id="s10-k0" d="M${X(479)} ${Y(134) + 4}H${X(627)}"/>`;
    return `${ctx.fig(6, "THE CONNECT LINK · THE PAGE FROM A LOCAL RUN")}
<div class="pw" id="s10-pw">${ctx.plate("link")}</div>
<div class="tag" id="s10-tag">OPENED WITHOUT THE TOKEN</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${u}</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.25, lblSpan: 0.3, mainSpread: 0.1, detSpread: 0.1 });
    tl.fromTo($("#s10-pw"), { scale: 1.02, transformOrigin: "50% 25%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (n, at, dur = 0.6) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      const shapes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect"));
      if (shapes.length) k.draw(shapes, at, dur, 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at + (shapes.length ? dur * 0.5 : 0));
    };
    key("tok", k.word(seg, "token") - 0.1, 0.4);
    key("bb", k.word(seg, "hash") - 0.15, 0.5);
    key("ba", k.word(seg, "browsers") - 0.15, 0.6);
    key("rq", k.word(seg, "never") - 0.1, 0.6);
    const without = k.word(seg, "Without") - 0.1;
    tl.fromTo($("#s10-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, without);
    tl.fromTo($("#s10-tag"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, without + 0.3);
    k.draw([$("#s10-k0")], k.word(seg, "valid") - 0.25, 0.45, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("never"), vol: 0.14 }, { name: "page", at: ctx.word("Without") - 0.05, vol: 0.18 }];
  },
};
