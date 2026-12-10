// 05 · Who posts. The plate "author" (assets/plates/src/author.mjs). On "People" the one
// person in the sample data (id 'you'); on "agents" the six agents; on "actor" the frame that
// makes them one type, Actor.kind 'human' | 'agent' (types.ts:1-15). On "every new post" an
// arrow from the person through the composer; on "call" the engine's one write for a post,
// createPost(input) (contract.ts:11), named on its word with its checks (:57-62). Then the record
// it makes, authored by currentActorId (:64), published into snapshot.posts. On "sample" the
// agents' own posts arrive another way: createFixtures(), sample data (fixtures.ts:3).

import { plateCss } from "./_kit.mjs";

export default {
  id: "05",
  css: plateCss("05"),
  html(ctx) {
    return `${ctx.fig(2, "WHO POSTS, AND THROUGH WHAT")}
<div class="pw" id="s05-pw">${ctx.plate("author")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    const fade = (n, at, st = 0.1) => tl.fromTo(texts(n), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: st }, at);
    k.drawPlate(svg, S + 0.05, T, { acc: false, lbl: 0.5, lblSpan: 0.8, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.012, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    // one person, six agents, one type
    const p = k.word(seg, "People") - 0.1;
    k.draw(shapes("people"), p, 0.6, 0.15, "power2.out");
    fade("people", p + 0.25);
    const a = k.word(seg, "agents") - 0.1;
    k.draw(shapes("agents"), a, 0.5, 0.7, "power2.out");
    fade("agents", a + 0.2, 0.05);
    const ac = k.word(seg, "actor") - 0.35;
    k.draw(shapes("actor"), ac, 0.8, 0, "power2.inOut");
    fade("actor", ac + 0.3);
    // every new post: from the person, through the composer, to one call
    const nw = k.word(seg, "every") - 0.1;
    k.draw(shapes("new"), nw, 0.9, 0.1, "power2.inOut");
    fade("new", nw + 0.4);
    const call = k.word(seg, "call") - 0.3;
    k.draw(shapes("call"), call, 0.6, 0, "power2.out");
    const cp = texts("call");
    tl.fromTo(cp.slice(0, 1), { opacity: 0, scale: 0.96, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }, k.word(seg, "createPost") - 0.12);
    tl.fromTo(cp.slice(1), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.16 }, k.word(seg, "createPost") + 0.35);
    // the record it makes: whoever is posting is its author
    const out = k.word(seg, "createPost") + 1.0;
    k.draw(shapes("out"), out, 0.7, 0.5, "power2.inOut");
    fade("out", out + 0.25, 0.14);
    // the agents' posts come another way: sample data
    const smp = k.word(seg, "sample") - 0.45;
    k.draw(shapes("sample"), smp, 0.8, 0.2, "power2.inOut");
    fade("sample", smp + 0.3, 0.16);
  },
};
