// 02 · Follow the password. The name and what it does, the file on the left, and on the right the
// cloud with what the file asks for: all three dashed, because they are only asked for. A block
// lights as its thing is named. Then everything goes faint but the password: sixteen empty places.

import { SIGN } from "../../assets/plates/src/plot-geo.mjs";
import { artCss, bar, cardCss, strip, stripCss } from "./_art.mjs";
import { block } from "./_file.mjs";

export default {
  id: "02",
  css: `${artCss("#s02")}${stripCss("#s02")}${cardCss("#s02", { font: 25, lh: 42, pad: 14, padX: 0 })}
#s02 .nm { position: absolute; left: 116px; top: 146px; font: var(--display-w) 132px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .pr { position: absolute; left: 612px; top: 212px; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .file { left: 120px; top: 304px; width: 664px; height: 560px; }
#s02 .bk { position: relative; padding: 0 30px 0 34px; }
#s02 .bk + .bk { margin-top: 42px; }
#s02 .bk i { position: absolute; left: 12px; top: 5px; bottom: 5px; width: 6px; border-radius: 3px; background: var(--ink); transform-origin: 50% 0; }
#s02 .bk.p i { background: var(--link); }
#s02 .lb { position: absolute; width: 300px; text-align: center; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s02 .lb.p { color: var(--link); }
#s02 .sb { position: absolute; width: 440px; text-align: center; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .go { position: absolute; left: 862px; top: 800px; width: 920px; text-align: center; font: var(--display-w) 66px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const b = (key, cls = "") => `<div class="bk ${cls}" id="s02-${key}"><i id="s02-${key}-i"></i>${block(key)}</div>`;
    return `<div class="nm" id="s02-nm">Terraform</div>
<div class="pr" id="s02-pr">builds things in the cloud, from a text file</div>
<div class="term file" id="s02-file">${bar("main.tf &nbsp;·&nbsp; EXAMPLE, SHORTENED")}<div class="body">${b("db")}${b("photos")}${b("pw", "p")}</div></div>
<div class="pw" id="s02-plate">${ctx.plate("plot")}</div>
${strip("s02-strip", SIGN.x, SIGN.y, SIGN.cw, { state: "plan" })}
<div class="lb" id="s02-ld" style="left:818px;top:404px">a database</div>
<div class="lb" id="s02-lp" style="left:1046px;top:358px">a place<br>for photos</div>
<div class="lb p" id="s02-lw" style="left:1383px;top:430px">a password</div>
<div class="sb" id="s02-sw" style="left:1313px;top:488px">sixteen places, still empty</div>
<div class="go" id="s02-go">Where does it end up?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
      return g;
    };
    for (const x of ["drumB", "pailB", "againD", "againP"]) el.querySelector(".K-" + x).style.display = "none";
    k.rise($("#s02-nm"), S + 0.05, { y: 20, dur: 0.6 });
    tl.fromTo($("#s02-file"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    G("cloud", S + 0.2, 1.0, 0.6);
    G("pegs", S + 1.1, 0.5, 0.6);
    tl.fromTo($("#s02-pr"), { clipPath: "inset(-10% 100% -20% 0)" }, { clipPath: "inset(-10% 0% -20% 0)", duration: 2.1, ease: "none" }, w("builds") - 0.1);
    // the file, written; then each block and its thing, on its word
    const ids = ["db", "photos", "pw"], bk = ids.map((i) => $("#s02-" + i));
    tl.fromTo(el.querySelectorAll(".bk .ln"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.07 }, S + 0.35);
    const t = { db: w("database") - 0.15, photos: w("place") - 0.1, pw: w("password") - 0.15 };
    for (const i of ids) tl.fromTo($("#s02-" + i + "-i"), { scaleY: 0 }, { scaleY: 1, duration: 0.35, ease: "power3.out" }, t[i]);
    G("drumP", t.db, 0.7, 0.3);
    k.rise($("#s02-ld"), t.db + 0.1, { y: 12, dur: 0.5 });
    G("pailP", t.photos, 0.7, 0.3);
    k.rise($("#s02-lp"), t.photos + 0.1, { y: 12, dur: 0.5 });
    G("posts", t.pw - 0.1, 0.4, 0.2);
    tl.fromTo($("#s02-strip"), { opacity: 0, clipPath: "inset(-20% 100% -20% -2%)" }, { opacity: 1, clipPath: "inset(-20% -2% -20% -2%)", duration: 0.7, ease: "power2.inOut" }, t.pw);
    k.rise($("#s02-lw"), t.pw + 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s02-sw"), t.pw + 0.35, { y: 8, dur: 0.5 });
    // follow the password
    const f = w("Follow") - 0.05;
    const faint = [bk[0], bk[1], el.querySelector(".K-drumP"), el.querySelector(".K-pailP"), $("#s02-ld"), $("#s02-lp")];
    tl.fromTo(faint, { opacity: 1 }, { opacity: 0.24, duration: 0.6, ease: "power1.inOut", immediateRender: false }, f);
    tl.fromTo($("#s02-strip"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.07, duration: 0.45, ease: "back.out(2)", immediateRender: false }, w("password", 1) - 0.05);
    k.rise($("#s02-go"), w("watch") - 0.05, { y: 18, dur: 0.6 });
    tl.fromTo($("#s02-plate"), { scale: 1.012, transformOrigin: "72% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("database") - 0.1, vol: 0.15 },
      { name: "pencil", at: ctx.word("place") - 0.05, vol: 0.15 },
      { name: "pencil", at: ctx.word("password") - 0.1, vol: 0.15 },
      { name: "seal", at: ctx.word("password", 1), vol: 0.18 },
    ];
  },
};
