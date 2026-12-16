// 01 · The question. A real page made for the film (lab/page.html), in two real pictures of it: the
// cursor clicks the first question and its answer opens. What we see gets a picture's frame and a
// loupe that shows its dots; then the page's own text comes in beside it, words and rules, and the
// film's question stands over the two.

import { act } from "./_act.mjs";
import { cursor, pageCss, picture, ring, sheets } from "./_page.mjs";

const title = "How does a page become a picture?".split(" ");
export default {
  id: "01",
  css: `${pageCss("#s01")}
#s01 .say { position: absolute; left: 120px; top: 168px; width: 520px; }
#s01 .say b { display: block; font: var(--display-w) 128px/1 var(--display); color: var(--ink); }
#s01 .say i { display: block; margin-top: 14px; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s01 .loupe { position: absolute; left: 150px; top: 470px; width: 330px; height: 330px; border-radius: 50%; overflow: hidden; border: 5px solid var(--ink); box-sizing: border-box; background: #fff; box-shadow: 0 30px 60px -26px rgba(28,27,24,.6); }
#s01 .loupe img { position: absolute; left: -24px; top: 18px; width: 500px; height: auto; filter: grayscale(1) contrast(1.9) brightness(0.6); }
#s01 .many { position: absolute; left: 120px; top: 826px; width: 520px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    return `<div id="s01-mv" style="position:absolute;left:0;top:0;width:1920px;height:1080px">
${sheets(ctx, "s01").replace(/<em id="s01-open">.*?<\/em>/, "")}
${picture(ctx, "s01")}
<svg class="go" id="s01-go"><path pathLength="100" d="M958 566H1046"/><path pathLength="100" d="M1026 548L1048 566L1026 584"/></svg>
</div>
<div class="say" id="s01-say"><b>1,000</b><i>questions on one web page,<br>made for this film</i></div>
<svg class="go" id="s01-ln"><path pathLength="100" d="M796 293H848V325H796Z"/><path pathLength="100" d="M796 318L462 560"/></svg>
<div class="loupe" id="s01-loupe"><img src="${ctx.capture("dots.png")}" alt=""></div>
<div class="many" id="s01-many">1,920,000 DOTS</div>
${ring("s01-ring")}${cursor("s01-cur")}
<div class="ttl" id="s01-ttl">${title.map((x) => `<span>${x}</span>`).join(" ")}</div>`;
  },
  motion: act(({ S, k, w, $, $$, tw, ping, el, seg }) => {
    const big = { x: 690, y: 176, scale: 0.9 }, side = { x: 1096, y: 300, scale: 688 / 960 };
    // the page, with everything closed
    tw($("#s01-shot"), { opacity: 0 }, { opacity: 1 }, S, 0.5, "none");
    tw($("#s01-shot"), { ...big, y: 196 }, big, S, 0.9, "power3.out");
    tw($("#s01-low"), { y: 0 }, { y: 0 }, S, 0.05, "none");
    tw($("#s01-say"), { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, S + 0.15, 0.6, "power3.out");
    // the click, where the lab clicked: 400, 60
    tw($("#s01-mv"), { y: 0 }, { y: 0 }, S, 0.05, "none");
    tw($("#s01-cur"), { x: 1480, y: 790 }, { x: 1122, y: 241 }, S + 0.2, 1.6, "power2.inOut");
    tw($("#s01-cur"), { opacity: 0 }, { opacity: 1 }, S + 0.2, 0.2, "none");
    const c = w("its") - 0.12;
    ping($("#s01-ring"), 1122, 241, c);
    tw($("#s01-low"), { y: 0 }, { y: 120 }, w("answer") + 0.02, 0.45, "power2.inOut");
    tw($("#s01-cur"), { opacity: 1 }, { opacity: 0 }, w("opens") + 0.3, 0.3, "none");
    // what you see is a picture: its dots, and its frame
    k.draw([$("#s01-ln path")], w("What") - 0.15, 0.3, 0);
    k.draw([$("#s01-ln path:nth-child(2)")], w("What") + 0.05, 0.25, 0);
    k.pop($("#s01-loupe"), w("What") + 0.1, { from: 0.5, dur: 0.55 });
    k.draw(Array.from(el.querySelectorAll("#s01-pf path")), w("picture") - 0.25, 0.7, 0.5);
    k.rise($("#s01-many"), w("What") + 0.05, { y: 12, dur: 0.35 });
    // but the page is only text
    const m = w("page", 1) - 0.15;
    tw("#s01-say, #s01-loupe, #s01-many, #s01-ln", { opacity: 1 }, { opacity: 0 }, m, 0.35, "none");
    tw($("#s01-shot"), big, side, m + 0.1, 1.0, "power3.inOut");
    tw($("#s01-mv"), { y: 0 }, { y: -84 }, m + 0.1, 1.0, "power3.inOut");
    tw($("#s01-words"), { opacity: 0, x: -90 }, { opacity: 1, x: 0 }, w("page", 1) + 0.15, 0.7, "power3.out");
    tw($("#s01-rules"), { opacity: 0, x: -90 }, { opacity: 1, x: 0 }, w("page", 1) + 0.35, 0.7, "power3.out");
    tw("#s01-words .cl", { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)" }, w("text") - 0.1, 0.45, "power1.inOut", { stagger: 0.09 });
    tw("#s01-words .hd", { opacity: 0 }, { opacity: 1 }, w("words") - 0.1, 0.3, "none");
    tw("#s01-rules .hd", { opacity: 0 }, { opacity: 1 }, w("rules") - 0.1, 0.3, "none");
    tw("#s01-rules .cl", { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)" }, w("rules") - 0.15, 0.45, "power1.inOut", { stagger: 0.09 });
    // the question
    tw($("#s01-mv"), { y: -84 }, { y: 0 }, w("How") - 0.35, 0.7, "power3.inOut");
    ["How", "does", "a", "page", "become", "a", "picture"].forEach((x, i) => {
      const n = { 2: 3, 3: 2, 5: 4, 6: 1 }[i] ?? 0; // these words come earlier in the line too
      tw($$("#s01-ttl span")[i], { opacity: 0, y: 34 }, { opacity: 1, y: 0 }, k.word(seg, x, n) - 0.12, 0.5, "power3.out");
    });
    k.draw(Array.from(el.querySelectorAll("#s01-go path")), w("become") - 0.05, 0.4, 0.3);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("its") - 0.12, vol: 0.3 },
      { name: "page", at: ctx.word("answer") + 0.05, vol: 0.2 },
      { name: "pencil", at: ctx.word("picture") - 0.2, vol: 0.14 },
      { name: "keys", at: ctx.word("text") - 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("rules") - 0.1, vol: 0.14 },
    ];
  },
};
