// 04 · Five in, three out (LOCAL RUN). Plate "account": the stand-in API's five made-up
// projects and the scratch copy's workspace.json (three made-up repos). The rows and the
// file engrave as the narrator names the account; on "Three come from the workspace" the
// three matches draw into the file and the other two stop (example-blog: its repo is not
// listed; example-sandbox: no Git link). On "page" the way out reaches the page's real
// "Projects 3", ringed on the last "three". The HUD turns to the account's 5 on "five" and
// back to the page's 3 on that last "three". The plate sits at 1:1 with its origin at (160, 130).

import { mount } from "./_mount.mjs";

const CROP = { x: 242, y: 163, w: 200, h: 110 };
const M = { x: 1200, y: 372, w: 440 };

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: 160px; top: 130px; width: 1600px; height: 1000px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-1, #s04 .plate-svg .K-4 { color: var(--link); }
#s04 .plate-svg .K-4 text { fill: var(--link); }
#s04 .lab { position: absolute; left: ${M.x}px; top: ${M.y - 50}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s04 .lab b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // the numeral 3 of "Projects 3" (1x about 261..276, 207..231)
    const r = { cx: X(268), cy: Y(219), rx: 36, ry: 40 };
    return `${ctx.fig(1, "FIVE IN, THREE OUT · LOCAL RUN")}
<div class="pw" id="s04-pw">${ctx.plate("account")}</div>
${m.html}
<div class="lab" id="s04-lab"><b>THE PAGE</b> · /</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s04-c1" cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.22, detSpread: 0.2, lblSpan: 1.4 });
    tl.fromTo($("#s04-pw"), { scale: 1.015, transformOrigin: "30% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.1);
    k.rise($("#s04-lab"), S + 0.4, { y: 8, dur: 0.5 });
    const keyed = (n, at, dur, spread) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at + 0.25);
    };
    const three = k.word(seg, "three", 0);
    keyed(1, three - 0.1, 0.7, 0.35);
    keyed(2, k.word(seg, "workspace") - 0.1, 0.5, 0.15);
    keyed(3, k.word(seg, "workspace") + 0.25, 0.5, 0.15);
    keyed(4, k.word(seg, "page") - 0.2, 0.6, 0.1);
    const last = k.word(seg, "three", 1);
    k.draw([$("#s04-c1")], last - 0.15, 0.6, 0, "power2.inOut");
    k.counter(k.word(seg, "five") - 0.05, "PROJECTS ON THE ACCOUNT", 5, 0.6);
    k.counter(last - 0.05, "PROJECTS ON THE PAGE", 3, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("five") - 0.05, vol: 0.25 },
      { name: "tick", at: ctx.word("workspace") + 0.05, vol: 0.18 },
      { name: "tick", at: ctx.word("three", 1) - 0.05, vol: 0.25 },
    ];
  },
};
