// 19: where it ends. A list that Codex deletes without opening leaves one command on the thread and
// five empty lines. So: your own copy.
import { FRIENDS, RUN } from "./_lab.mjs";
import { A, art, css, lab, motion, note } from "./_world.mjs";

const L = { x: 740, w: 640, h1: 38, t1: [244, 288, 332, 376], knot: 434, h: 54, t2: [456, 520, 584] };
const CARD = [{ x: 1000, y: 246, w: 300, h: 372 }, { x: 1440, y: 246, w: 300, h: 372 }];
const sheet = (c, name) => A.card(c.x, c.y, c.w, c.h, "friends.txt", FRIENDS, { name, size: 42, pitch: 56, head: 25, top: 46 });
// the five lines that are left when the names are gone
const left = FRIENDS.map((_, i) => `<path class="ac" d="M${CARD[0].x + 16},${CARD[0].y + 46 + 18 + (i + 1) * 56 - 8}H${CARD[0].x + CARD[0].w - 14}"/>`).join("");

export default {
  id: "19",
  css: `${css("#s19")}
#s19 .place { top: 696px; width: 440px; font-size: 66px; line-height: 72px; }
#s19 .lab.b { color: var(--ink); }`,
  html: (ctx) => `${ctx.fig(11, `A FILE IT NEVER OPENED · ${RUN}`)}
${art([A.cord([[L.x, 206], [L.x, 664]], { name: "c0" }), A.fray(L.x, 664), [8, 9, 10, 11].map((n, i) => note(n, { L, y: L.t1[i], h: L.h1, again: true })), A.knot(L.x, L.knot, 0.9),
    [12, 13, 14].map((n, i) => note(n, { L, y: L.t2[i], again: true }))])}
${lab("s19-up", 134, 207, "... 7 NOTES ABOVE")}
<div class="place" id="s19-a" style="left:230px">the command</div>
<div class="full mine">${art([sheet(CARD[0], "theirs"), `<g class="left">${left}</g>`])}
${lab("s19-file", 1002, 210, "YOUR FILE")}${lab("s19-never", 1006, 636, "CODEX NEVER OPENED IT")}
<div class="place" id="s19-b" style="left:930px">not the names</div></div>
${art([sheet(CARD[1], "yours")])}
${lab("s19-copy", 1442, 210, "SAVED BEFORE", "acc")}<div class="place acc" id="s19-c" style="left:1370px">your own copy</div>
${lab("s19-g0", 1000, 802, "A GIT COMMIT, OR A COPY OF THE FOLDER.", "b")}${lab("s19-g1", 1000, 832, "IN A GIT FOLDER, THE APP CAN REVERT FILES FOR YOU.", "b")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    H.engrave(".O-c0", S + 0.05, 0.6);
    H.rise("#s19-up", S + 0.3, { y: 6, dur: 0.3 });
    H.put([".n8", ".n9", ".n10", ".n11"], S + 0.15, { each: 0.1 });
    H.engrave([".O-knot", ".O-fray"], S + 0.6, 0.4);
    H.engrave(".O-theirs", S + 0.2, 0.9);
    H.rise("#s19-file", S + 0.5, { y: 6, dur: 0.3 });
    // what it wrote down, it can put back
    H.show(".n9 .g0 .bx", w("put") - 0.05, 0.15); H.show([".n9 .g1 .bx", ".n9 .g2 .bx"], w("put") + 0.1, 0.15, { each: 0.12 });
    H.hide([".n9 .g0 .bx", ".n9 .g1 .bx", ".n9 .g2 .bx"], w("If") - 0.2, 0.3);
    // a file it deletes without opening it
    H.put(".n12", w("If") - 0.15); H.put(".n13", w("deletes") - 0.1); H.put(".n14", w("friends") + 0.05);
    k.counter(w("If"), "SAME DAY, RUN AGAIN", 12, 0.3); k.counter(w("deletes"), "SAME DAY, RUN AGAIN", 13, 0.3); k.counter(w("friends") + 0.1, "SAME DAY, RUN AGAIN", 14, 0.3);
    H.hide([".O-theirs .fr0", ".O-theirs .fr1", ".O-theirs .fr2", ".O-theirs .fr3", ".O-theirs .fr4"], w("deletes") + 0.15, 0.22, { each: 0.12 });
    H.hide(".O-theirs", w("friends") + 0.1, 0.5, { to: 0.45 });
    H.rise("#s19-never", w("never") - 0.05, { y: 8, dur: 0.3 });
    // the command, and not the names
    H.show(".n13 .cmd .bx", w("holds"), 0.2);
    H.rise("#s19-a", w("command") - 0.05, { y: 18, dur: 0.4 });
    H.draw(".left", w("not") - 0.05, 0.4, 0.5);
    H.rise("#s19-b", w("not") - 0.02, { y: 18, dur: 0.4 });
    // it makes room for your own copy
    tl.fromTo(H.all(".mine"), { x: 220 }, { x: 0, duration: 0.6, ease: "power3.inOut" }, w("So") - 0.45);
    H.engrave(".O-yours", w("So") - 0.1, 0.8);
    H.rise("#s19-copy", w("own") - 0.1, { y: 6, dur: 0.3 });
    H.rise("#s19-c", w("own") - 0.05, { y: 18, dur: 0.4 });
    H.rise(["#s19-g0", "#s19-g1"], w("So") - 0.4, { y: 8, dur: 0.35, stagger: 0.1 });
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("deletes"), vol: 0.2 }, { name: "page", at: ctx.word("keep"), vol: 0.22 }],
};
