// 22 · The book has rules for writers too. The book plate of 06 again, at night. The page for browsers
// is dimmed, and the one facing it, for writers, has four rules that the five numbers break: the end
// tag's own name, boxes wholly inside each other (source, line 665), a named letter list (19210), and
// only the listed words (5702). Over it, the checker and its five messages. They are read in its
// source and the checker was not run (FACTS.md, frame 22), so the panel says FROM THE SOURCE.

import { BOOK, LEFT, RIGHT, bookCss } from "./_mount.mjs";
import { disc, discCss } from "./_page.mjs";

const RULES = [[[1], "Close it with its own tag"], [[2], "Never let two boxes cross"], [[3], "Name the letter list"], [[4, 5], "Use only the listed words"]];
const SAYS = { 1: "End tag “h2” seen, but there were open elements.", 2: "End tag “b” violates nesting rules.", 3: "The character encoding was not declared. ...", 4: "Bad value “emial” for attribute “type” on element “input”.", 5: "Bad value “false” for attribute “hidden” on element “p”." };
const RY = (i) => 426 + i * 66, PA = { x: 1004, y: 286, w: 800, h: 520 }, MY = (n) => 470 + (n - 1) * 70;

export default {
  id: "22",
  css: `
${bookCss("#s22")}${discCss("#s22")}
#s22 .ru { position: absolute; left: ${LEFT.x + 112}px; font: var(--display-w) 40px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s22 .all { position: absolute; left: ${LEFT.x - 2}px; top: 680px; font: var(--display-w) 66px/1 var(--display); color: var(--link); white-space: nowrap; }
#s22 .dim { opacity: .34; }
#s22 .pa { position: absolute; left: ${PA.x}px; top: ${PA.y}px; width: ${PA.w}px; height: ${PA.h}px; box-sizing: border-box; background: var(--surface); border: 2px solid var(--line); border-radius: 8px; box-shadow: 0 60px 90px -40px rgba(0,0,0,.85); }
#s22 .ti { position: absolute; left: ${PA.x + 34}px; top: ${PA.y + 32}px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s22 .su { position: absolute; left: ${PA.x + 36}px; top: ${PA.y + 100}px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s22 .fs { position: absolute; right: ${1920 - PA.x - PA.w + 34}px; top: ${PA.y + 56}px; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); white-space: nowrap; }
#s22 .ms { position: absolute; left: ${PA.x + 84}px; font: 500 19.5px/30px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const L = LEFT.x, R = RIGHT.x, p = `pathLength="100"`;
    const rules = RULES.map(([ns, t], i) => `${ns.map((n, j) => disc(n, `s22-d${n}`, L + 24 + j * 48, RY(i), 44)).join("")}<div class="ru" id="s22-u${i}" style="top:${RY(i) - 20}px">${t}</div>`).join("");
    const says = [1, 2, 3, 4, 5].map((n) => `${disc(n, `s22-c${n}`, PA.x + 54, MY(n), 40)}<div class="ms" id="s22-m${n}" style="top:${MY(n) - 15}px">${SAYS[n]}</div>`).join("");
    const lines = [466, 500, 474, 490, 452, 486, 470, 430].map((w, i) => `<path ${p} d="M${R} ${420 + i * 46}h${w - 16}"/>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE HTML STANDARD, AND A CHECKER")}
<div class="pw" id="s22-pw">${ctx.plate("book")}</div>
<div class="dim" id="s22-dm"><div class="pg sec" id="s22-s2" style="left:${R}px;top:262px">SECTION 13.2</div><div class="pg ttl" id="s22-t2" style="left:${R}px;top:296px">What a browser does</div><svg class="wr" viewBox="0 0 1920 1080">${lines}</svg></div>
<div class="pg sec" id="s22-s1" style="left:${L}px;top:262px">FOR WRITERS</div><div class="pg ttl" id="s22-t1" style="left:${L}px;top:296px">What a writer must do</div>
<div class="rl" id="s22-r1" style="left:${L}px;top:376px;width:${LEFT.w - 10}px"></div>
${rules}
<div class="all" id="s22-all">5 of 5 wrong</div>
<div id="s22-pn"><div class="pa"></div><div class="ti">Nu Html Checker</div><div class="su">free, validator.w3.org/nu</div><div class="fs">FROM THE SOURCE</div></div>
${says}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the same book, its other page
    k.drawPlate($("#s22-pw"), S - 0.25, 3.2, { mainSpread: 0.16, detSpread: 0.22, acc: S + 0.8 });
    tl.fromTo($("#s22-pw .L-acc"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.8);
    k.rise([$("#s22-s2"), $("#s22-t2")], S + 0.5, { y: 12, dur: 0.45, stagger: 0.08 });
    k.draw(Array.from(el.querySelectorAll(".wr path")), S + 0.8, 0.5, 0.6);
    const r = w("rules") - 0.12;
    k.rise([$("#s22-s1"), $("#s22-t1")], r, { y: 16, dur: 0.5, stagger: 0.12 });
    k.strike($("#s22-r1"), r + 0.35, 0.6);
    k.rise([0, 1, 2, 3].map((i) => $("#s22-u" + i)), w("writers") + 0.15, { y: 14, dur: 0.45, stagger: 0.2 });
    // all five break them
    const a = w("all") - 0.1;
    k.pop([1, 2, 3, 4, 5].map((n) => $("#s22-d" + n)), a, { from: 0.4, dur: 0.35, stagger: 0.13 });
    k.rise($("#s22-all"), w("wrong") - 0.12, { y: 16, dur: 0.45 });
    // and a checker says so
    const f = w("free") - 0.15;
    tl.fromTo($("#s22-dm"), { opacity: 0.34 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, f + 0.05);
    tl.fromTo($("#s22-pn"), { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, f);
    for (const n of [1, 2, 3, 4, 5]) k.rise([$("#s22-c" + n), $("#s22-m" + n)], w("checker") + 0.02 + (n - 1) * 0.14, { y: 12, dur: 0.35 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("rules") - 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("wrong"), vol: 0.22 },
      { name: "whoosh", at: ctx.word("free") - 0.15, vol: 0.12 },
      { name: "keys", at: ctx.word("checker") + 0.1, vol: 0.12 },
    ];
  },
};
