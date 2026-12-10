// 05 · The same tree (FIG. 2, LOCAL RUN). Real output of ./library at 39b1c59 on a scratch
// clone with a new empty HOME, the network denied and LIBRARY_UPSTREAM pointing at a made-up
// local project, acme/tool (FACTS.md: method, card-tool, card-tree). The dry run prints its
// line; the commit it built (3e7d942, unreferenced, found with git fsck, never pushed) is
// shown with git cat-file; then upstream's own tree. "…" marks left-out lines: the author and
// committer lines (made-up name and address) and the Upstream URL line. The three tree ids
// are underlined as the narration names them, and bracketed on "own".

import { termCss, termBody, bar, geometry } from "./_term.mjs";

const ID = "2119d9ca4fc311ac319c9e1ebdbc4dde8e025107";
const LINES = [
  ["c", "./library add acme/tool --dry-run"],
  ["o", "  acme/tool                            would add      copy, 3 files, 1 KB"],
  ["g", ""],
  ["o", "Dry run: nothing was written or pushed."],
  ["g", ""],
  ["c", "git cat-file -p 3e7d942"],
  ["o", `tree ${ID}`],
  ["m", "…"],
  ["g", ""],
  ["o", "Add acme/tool at 2fed92f"],
  ["g", ""],
  ["o", "Exact copy of acme/tool at 2fed92f078e984761db6ae7c8592ac12da869894: 3 files, 1 KB."],
  ["g", ""],
  ["m", "…"],
  ["o", "Upstream-Commit: 2fed92f078e984761db6ae7c8592ac12da869894"],
  ["o", `Upstream-Tree: ${ID}`],
  ["o", "Library-Mode: copy"],
  ["o", "License: MIT"],
  ["o", "Library-Tool: library/1"],
  ["g", ""],
  ["c", "git -C ../upstream/acme/tool.git rev-parse HEAD^{tree}"],
  ["o", ID],
];
const TM = { x: 118, y: 204, w: 1044, lh: 30, pad: 18, gap: 12 };
const { top, mid, H } = geometry(TM, LINES);
const BX = TM.x + TM.w + 16;

export default {
  id: "05",
  css: `${termCss("#s05", { font: 19, lh: TM.lh, pad: TM.pad, padX: 28, gap: TM.gap })}
#s05 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s05 .lab { left: ${BX + 54}px; }
`,
  html(ctx) {
    const yA = mid(5), yB = Math.round((mid(6) + mid(21)) / 2);
    return `${ctx.fig(2, "THE SAME TREE · LOCAL RUN")}
<div class="term" id="s05-term">${bar("LOCAL RUN · ./library AT 39b1c59 · MADE-UP PROJECT · <b>NOTHING PUSHED</b>")}<div class="body">${termBody(ctx, "s05", LINES, { 6: ID, 11: "Exact copy", 15: ID, 21: ID })}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s05-kA" d="M${BX - 8} ${yA}H${BX + 42}"/>
  <path pathLength="100" id="s05-bB" d="M${BX - 8} ${top(6) + 5}H${BX}V${top(21) + TM.lh - 5}H${BX - 8}"/>
  <path pathLength="100" id="s05-tB" d="M${BX - 8} ${mid(15)}H${BX}"/>
  <path pathLength="100" id="s05-kB" d="M${BX + 4} ${yB}H${BX + 42}"/>
</svg>
<div class="callout-label lab" id="s05-nA" style="top:${yA - 18}px">the commit the dry run built</div>
<div class="callout-label lab" id="s05-nB" style="top:${yB - 18}px">one tree id, three times</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s05-l" + i);
    tl.fromTo($("#s05-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    // the dry run
    k.typeOn($("#s05-c0"), S + 0.15, 0.7);
    tl.fromTo([L(1), L(3)], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.12 }, S + 0.9);
    // the commit it built
    const c5 = k.word(seg, "commit") - 0.3;
    tl.fromTo(L(5), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, c5 - 0.05);
    k.typeOn($("#s05-c5"), c5, 0.45);
    const out = [6, 7, 9, 11, 13, 14, 15, 16, 17, 18].map(L);
    tl.fromTo(out, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.035 }, c5 + 0.55);
    const cm = k.word(seg, "commits");
    k.draw([$("#s05-kA")], cm, 0.3, 0, "power2.out");
    k.rise($("#s05-nA"), cm + 0.15, { y: 8, dur: 0.5 });
    k.strike($("#s05-u6"), k.word(seg, "tree") - 0.05, 0.5, 0);
    k.strike($("#s05-u11"), k.word(seg, "unchanged") - 0.05, 0.4, 0);
    // upstream's own tree
    const c20 = k.word(seg, "so") - 0.1;
    tl.fromTo(L(20), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, c20 - 0.05);
    k.typeOn($("#s05-c20"), c20, 0.6);
    tl.fromTo(L(21), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, c20 + 0.75);
    k.strike($("#s05-u15"), k.word(seg, "id") - 0.05, 0.5, 0);
    k.strike($("#s05-u21"), k.word(seg, "upstream's") - 0.05, 0.5, 0);
    const own = k.word(seg, "own");
    k.draw([$("#s05-bB"), $("#s05-tB"), $("#s05-kB")], own - 0.2, 0.45, 0.2, "power2.inOut");
    k.rise($("#s05-nB"), own + 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.26 },
      { name: "keys", at: ctx.word("commit") - 0.3, vol: 0.2 },
      { name: "keys", at: ctx.word("so") - 0.1, vol: 0.22 },
    ];
  },
};
