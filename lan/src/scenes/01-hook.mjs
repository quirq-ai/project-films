// 01 · Hook. The README's own example, run for real (LOCAL RUN): two terminals, alice sharing
// her dev server and bob connected to it. Bob's curl is typed at once and alice's page comes
// back on "gets"; a leader runs from bob's localhost:8080 to alice's port 3000, and her card
// lights on "Alice". The HUD counts the network's two members.

import { termCss, termCard, geom } from "./_term.mjs";
import { out, log } from "./_run.mjs";

const T = { font: 22, lh: 38, pad: 24, padX: 30, gap: 18 };
const alice = log("alice-up");
const bob = log("bob-up");
const A = {
  x: 120, y: 214, w: 770,
  lines: [["c", "lan up --port web=3000 --dir assets=./build"], ["o", alice[0]], ["o", alice[1]], ["o", alice[4]], ["o", alice[5]]],
};
const B = {
  x: 900, y: 470, w: 900,
  lines: [["c", "lan up --connect alice/web=8080 --connect alice/assets=8081"], ["o", bob[0]], ["o", bob[1]], ["o", bob[2]], ["g", ""], ["c", "curl -s localhost:8080"], ["o", out("05-curl-web")[0]]],
};
const ga = geom({ ...T, ...A }), gb = geom({ ...T, ...B });
// alice's "web → :3000" and bob's reply line, for the leader between them
const webAt = A.lines[2][1].indexOf("web → :3000");
const ax = ga.col(2, webAt + 5), ay = A.y + ga.h; // under alice's card, below "→ :3000"
const bx = B.x - 4, by = gb.mid(6); // just left of bob's reply

export default {
  id: "01",
  css: `${termCss("#s01", T)}
#s01 .lab { left: 150px; top: ${by + 18}px; }
`,
  html(ctx) {
    return `<div class="fig"><span>THE README'S EXAMPLE</span><i></i><span>LOCAL RUN · TWO PEERS ON ONE MAC</span></div>
${termCard(ctx, "s01-a", { ...A, label: "LOCAL RUN · ALICE", under: { 2: "web → :3000" } })}
${termCard(ctx, "s01-b", { ...B, label: "LOCAL RUN · BOB", under: { 6: out("05-curl-web")[0] } })}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s01-k" d="M${bx} ${by}C${bx - 260} ${by} ${ax} ${by - 20} ${ax} ${ay + 14}M${ax - 9} ${ay + 27}L${ax} ${ay + 14}L${ax + 9} ${ay + 27}"/></svg>
<div class="callout-label lab" id="s01-lab">alice's port 3000, on bob's localhost:8080</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const lines = (p, n) => Array.from({ length: n }, (_, i) => $(`#${p}-l${i}`));
    // both terminals are there at once; bob's lan up has run, alice's is waiting in the dim
    tl.fromTo([$("#s01-b"), $("#s01-a")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 }, S + 0.02);
    tl.fromTo(lines("s01-a", 5), { opacity: 0.28 }, { opacity: 0.28, duration: 0.01 }, S);
    tl.fromTo(lines("s01-b", 4), { opacity: 0.55 }, { opacity: 0.55, duration: 0.01 }, S);
    // the curl, typed straight away; the reply on "gets"
    tl.fromTo($("#s01-b-l6"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.typeOn($("#s01-b-c5"), S + 0.2, 0.75);
    const gets = k.word(seg, "gets");
    tl.fromTo($("#s01-b-l6"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, gets - 0.15);
    k.strike($("#s01-b-u6"), gets + 0.1, 0.6, 0);
    // the leader from bob's reply to alice's port, then its label
    k.draw([$("#s01-k")], gets + 0.45, 0.8, 0, "power2.inOut");
    k.rise($("#s01-lab"), gets + 0.9, { y: 10, dur: 0.6 });
    // alice's card lights on her name, her port underlined
    const al = k.word(seg, "Alice");
    tl.fromTo(lines("s01-a", 5), { opacity: 0.28 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.05, immediateRender: false }, al - 0.1);
    tl.fromTo(lines("s01-b", 4), { opacity: 0.55 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, al);
    k.strike($("#s01-a-u2"), al + 0.2, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.2, vol: 0.3 },
      { name: "tick", at: ctx.word("gets") - 0.1, vol: 0.2 },
    ];
  },
};
