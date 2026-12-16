// 10 · Another desk: a worktree. The folder that was there stands next to the cabinet. The one
// command in large type, and the second desk draws itself under the login column: a new folder,
// then its papers, its tray, its sign. Then the note on its edge, which is a real one-line file,
// comes up to be read, and the thread runs from it to the cabinet.

import { JOBS, SHOP, css, floor, lit, motion, note, over, stage, stroke, tags } from "./_room.mjs";

// the slip in the lower zone, and the small one on the table's edge that it grows out of
const SLIP = { x: 112, y: 756, w: 1080, h: 116 }, PIN = { x: 532, y: 507 };

export default {
  id: "10",
  css: `${css("#s10")}${lit("#s10", [SHOP])}
${JOBS.slice(1).map((j) => `#s10 .plate-agents .K-g-${j}, #s10 #s10-t-${j}`).join(", ")} { display: none; }
#s10-agents { clip-path: inset(0 0 640px 0); }
#s10-cmd { position: absolute; left: 120px; top: 666px; white-space: pre; font: 400 54px/70px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s10-cmd i { font-style: normal; color: var(--muted); }
#s10-cmd em { position: relative; font-style: normal; }
#s10-cmd em b { position: absolute; left: 0; right: 0; bottom: 2px; height: 5px; background: var(--link); transform-origin: 0 50%; }
#s10-out { position: absolute; left: 122px; top: 750px; white-space: pre; font: 400 25px/37px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
#s10-word { position: absolute; left: 322px; top: 286px; font: var(--display-w) 104px/104px var(--display); letter-spacing: -0.005em; color: var(--link); white-space: nowrap; }
#s10-slip { position: absolute; left: ${SLIP.x}px; top: ${SLIP.y}px; width: ${SLIP.w}px; height: ${SLIP.h}px; box-sizing: border-box; border: 2.4px solid var(--ink); border-radius: 4px; background: var(--surface); }
#s10-slip p { position: absolute; left: 25px; top: 11px; margin: 0; font: 600 21px/28px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s10-slip i { position: absolute; left: 50%; top: 14px; width: 9px; height: 9px; border: 3.4px solid var(--link); border-radius: 50%; }
#s10-slip div { position: absolute; left: 23px; top: 45px; white-space: pre; font: 400 46px/56px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s10-slip div em { font-style: normal; font-weight: 600; color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(6, "LOCAL RUN · A SECOND DESK BESIDE THE SAME HISTORY")}
${stage(ctx, "s10", "agents")}${over([stroke("M1092,534V598Q1092,610 1104,610H1449", "s10-w0", "thread"), stroke("M532,534V614Q532,626 544,626H1449", "s10-w1", "thread")])}
${stage(ctx, "s10", "pair", "cabinet")}${floor("s10")}${tags("s10")}
<div id="s10-word">a worktree</div>
<div id="s10-cmd"><i>$ </i><span id="s10-type">git <em id="s10-wt">worktree<b></b></em> add ../login</span></div>
<div id="s10-out"><div id="s10-o1">Preparing worktree (new branch 'login')</div><div id="s10-o2">HEAD is now at a1bb046 The shop</div></div>
<div id="s10-slip"><p>login/.git</p><i></i><div id="s10-dir">gitdir: <em>.../shop/.git</em>/worktrees/login</div></div>
${note("s10-note", ["NOT ON A NEW DESK:", "INSTALLED PACKAGES AND", "SECRET FILES, WHICH GIT", "DOESN'T KEEP"], { y: 692 })}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, P = "#s10-pair ", eyes = "#s10-agents .K-g-login .eyes";
    // the command, and the desk it makes
    tl.fromTo("#s10-type", { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% -2% -10% 0%)", duration: 1.1, ease: "steps(25)" }, S + 0.25);
    const go = w("desk") - 0.1;
    H.draw(P + ".K-l-table", go, 1.0);
    H.rise("#s10-t-login", go + 0.1, { y: -14 });
    tl.fromTo($("#s10-agents .K-g-login"), { y: 150 }, { y: 0, duration: 0.7, ease: "back.out(1.2)" }, go + 0.35);
    H.show("#s10-o1", w("beside") + 0.2, 0.15);
    H.show("#s10-o2", w("history") - 0.1, 0.15);
    H.look(eyes, w("history") - 0.2, [0, 0], [6, 0]);
    // its name
    H.rise("#s10-word", w("worktree") - 0.14, { y: 24 });
    k.strike($$("#s10-wt b"), w("worktree"), 0.4, 0);
    // a new folder, with its own papers, tray and sign
    H.draw(P + ".K-l-folder", w("folder") - 0.25, 0.6);
    H.look(eyes, w("own") - 0.1, [6, 0], [5, 5]);
    H.draw(P + ".K-l-papers", w("papers") - 0.2, 0.7);
    H.draw(P + ".K-l-tray", w("tray") - 0.2, 0.6);
    H.draw(P + ".K-l-post", w("sign") - 0.25, 0.4);
    H.draw(P + ".K-l-board", w("sign") - 0.18, 0.5);
    // the note comes up from the table's edge, and says where the history is
    const no = w("note") - 0.35;
    H.draw(P + ".K-l-note", no, 0.4);
    H.hide("#s10-out", no + 0.2, 0.25);
    const { SLIP: s, PIN: p } = D;
    tl.fromTo("#s10-slip", { opacity: 0, x: p.x - s.x - s.w / 2, y: p.y - s.y - s.h / 2, scale: 0.06 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, no + 0.4);
    tl.fromTo("#s10-dir", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: 0.75, ease: "steps(37)" }, w("says") - 0.15);
    H.line("#s10-w1", w("where") - 0.05, 0.9);
    H.rise("#s10-note", w("says") + 0.35, { y: 10 });
  }, { SLIP, PIN }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.3, vol: 0.22 }, { name: "keys", at: ctx.seg.start + 0.8, vol: 0.2 }, { name: "page", at: ctx.word("note") + 0.1, vol: 0.22 }, { name: "seal", at: ctx.word("history", 1), vol: 0.16 }];
  },
};
