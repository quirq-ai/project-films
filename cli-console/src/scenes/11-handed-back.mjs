// 11 · Handed back. Opening Review for python3 in the local run (11 Dec 2026; FACTS.md):
// the console refuses to run it and offers Copy for terminal. Left, the programs and
// commands the runner hands back (src/lib/runner.ts:17-22), in three groups on
// "Interpreters", "sign-ins" and "interactive"; the message is ringed on "never", the
// button on "exact".

import { mount } from "./_mount.mjs";

const CROP = { x: 521, y: 275, w: 558, h: 450 };
const M = { x: 690, y: 222, w: 700 };

const GROUPS = [
  ["INTERPRETERS AND SHELLS", ["python · node · ruby · perl", "php · osascript · npx", "bash · sh · zsh · fish"]],
  ["SIGN-INS", ["gh auth · npm login", "git credential"]],
  ["INTERACTIVE", ["vim · vi · nano · less · more", "man · open · ssh · sudo · su"]],
];

export default {
  id: "11",
  css: `
#s11 .list { position: absolute; left: 120px; top: 262px; width: 520px; }
#s11 .grp { margin-bottom: 30px; }
#s11 .gh { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); padding-bottom: 12px; border-bottom: 1.5px solid var(--line); margin-bottom: 14px; }
#s11 .li { font: 400 22px/36px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .callout-label { left: 1432px; }
`,
  html(ctx) {
    const m = mount(ctx, "c-handoff@2x.png", CROP, M, { id: "s11-m" });
    const { X, Y } = m;
    const py = { cx: Math.round((X(562) + X(616)) / 2), cy: Math.round((Y(444) + Y(461)) / 2), rx: Math.round(40 * m.s), ry: 20 };
    const msg = [X(546) - 6, Y(573) - 6, X(1054) + 6, Y(636) + 6];
    const btn = [X(922) - 7, Y(662) - 7, X(1054) + 7, Y(700) + 7];
    const my = Math.round((msg[1] + msg[3]) / 2), by = Math.round((btn[1] + btn[3]) / 2);
    const list = GROUPS.map(([h, ls], i) => `<div class="grp" id="s11-g${i}"><div class="gh">${ctx.esc(h)}</div>${ls.map((l) => `<div class="li">${ctx.esc(l)}</div>`).join("")}</div>`).join("");
    return `${ctx.fig(7, "HANDED BACK · LOCAL RUN")}
<div class="list">${list}</div>
<div class="rig" id="s11-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s11-c0" cx="${py.cx}" cy="${py.cy}" rx="${py.rx}" ry="${py.ry}"/>
  <rect pathLength="100" id="s11-c1" x="${msg[0]}" y="${msg[1]}" width="${msg[2] - msg[0]}" height="${msg[3] - msg[1]}" rx="10"/>
  <path pathLength="100" id="s11-l1" d="M${msg[2] + 4} ${my}L1422 ${my}"/>
  <rect pathLength="100" id="s11-c2" x="${btn[0]}" y="${btn[1]}" width="${btn[2] - btn[0]}" height="${btn[3] - btn[1]}" rx="10"/>
  <path pathLength="100" id="s11-l2" d="M${btn[2] + 4} ${by}L1422 ${by}"/>
</svg>
<div class="callout-label" id="s11-t1" style="top:${my - 19}px">not run here</div>
<div class="callout-label" id="s11-t2" style="top:${by - 19}px">copied, for your terminal</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s11-rig"), { scale: 1, transformOrigin: "60% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const w = [k.word(seg, "Interpreters") - 0.1, k.word(seg, "signins") - 0.1, k.word(seg, "interactive") - 0.1];
    w.forEach((t, i) => k.rise($("#s11-g" + i), t, { y: 14, dur: 0.6 }));
    k.draw([$("#s11-c0")], w[0] + 0.1, 0.55, 0, "power2.inOut");
    const nv = k.word(seg, "never") - 0.15;
    k.draw([$("#s11-c1")], nv, 0.6, 0, "power2.inOut");
    k.draw([$("#s11-l1")], nv + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s11-t1"), nv + 0.5, { y: 10, dur: 0.5 });
    const ex = k.word(seg, "exact") - 0.15;
    k.draw([$("#s11-c2")], ex, 0.6, 0, "power2.inOut");
    k.draw([$("#s11-l2")], ex + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s11-t2"), ex + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("never") - 0.1, vol: 0.2 }];
  },
};
