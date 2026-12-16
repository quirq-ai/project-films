// The stills the film shows: the lab's own pages again, in a smaller view at a higher resolution.
//   node lab/stills.mjs         writes assets/captures/*.png and lab/h1-settings.txt
// Same rules as run.mjs: a server on a free port of its own, scratch homes, no outside network.
import fs from "node:fs";
import path from "node:path";
import { chrome, firefox } from "./browsers.mjs";
import { serve } from "./server.mjs";

const here = new URL(".", import.meta.url).pathname;
const out = path.join(here, "../assets/captures");
fs.mkdirSync(out, { recursive: true });
const file = fs.readFileSync(path.join(here, "kettle.html"));
const text = file.toString("utf8");
const swap = (t, ...pairs) => pairs.reduce((s, [a, b]) => { if (!s.includes(a)) throw new Error("not in the page: " + a); return s.replace(a, b); }, t);
const FIX = [["</h2>", "</h1>"], ["<i>four</b> minutes.</i>", "<i>four</i></b><i> minutes.</i>"], ["<title>", '<meta charset="utf-8">\n<title>'], ["emial", "email"], [' hidden="false"', ""]];
const pages = {
  "/kettle.html": ["text/html", file],
  "/strict.html": ["application/xhtml+xml", file],
  "/email.html": ["text/html", swap(text, FIX[3])],
  "/shown.html": ["text/html", swap(text, FIX[4])],
  "/meant.html": ["text/html", swap(text, ...FIX)],
};
const server = await serve((u) => pages[u] || (u.startsWith("/notify") ? ["text/html; charset=utf-8", "<!doctype html><title>sent</title>Sent."] : u === "/favicon.ico" ? ["image/x-icon", ""] : null));
const at = (n) => path.join(out, n + ".png");
try {
  const c = await chrome(server, { w: 400, h: 250, scale: 4 });
  for (const n of ["kettle", "shown", "meant"]) { await c.open(`${server.base}/${n}.html`); await c.shot(at(`chrome-${n}`)); }
  for (const [u, n] of [["/kettle.html", "hello"], ["/email.html", "refused"]]) {
    await c.open(server.base + u);
    await c.page.type("input", "hello");
    await c.shot(at(`chrome-${n}-typed`));
    const before = server.log.length;
    await c.page.click("button");
    await new Promise((ok) => setTimeout(ok, 900));
    await c.shot(at(`chrome-${n}`));
    console.log(u, "the shop is sent:", JSON.stringify(server.log.slice(before).filter((l) => l.includes("notify"))));
  }
  await c.open(`${server.base}/kettle.html`);
  const all = await c.run(() => { const s = getComputedStyle(document.querySelector("h1")); return Array.from(s, (n) => `${n}: ${s.getPropertyValue(n)}`); });
  fs.writeFileSync(path.join(here, "h1-settings.txt"), all.join("\n") + "\n");
  const where = await c.run(() => [...document.querySelectorAll("h1,p,input,button")].map((e) => { const r = e.getBoundingClientRect(); return [e.localName, r.x, r.y, r.width, r.height].join(" "); }));
  console.log(c.version, all.length, "settings for the h1\n" + where.join("\n"));
  await c.stop();
  const near = await chrome(server, { w: 400, h: 250, scale: 8 }); // the price alone, sharper (frame 14)
  for (const n of ["kettle", "meant"]) { await near.open(`${server.base}/${n}.html`); await near.page.screenshot({ path: at(`chrome-${n}-price`), clip: { x: 0, y: 110, width: 112, height: 26 } }); }
  await near.stop();
  const hand = await chrome(server, { w: 400, h: 250, scale: 5 }); // the form while "hello" is typed, letter by letter (frame 15)
  const form = { x: 0, y: 138, width: 290, height: 42 }, snap = (n, clip = form) => hand.page.screenshot({ path: at(n), clip });
  await hand.open(`${server.base}/kettle.html`);
  await snap("form-0");
  await hand.page.focus("input");
  await snap("form-1");
  for (const [i, ch] of [..."hello"].entries()) { await hand.page.keyboard.type(ch); await snap(`form-${i + 2}`); }
  await hand.page.click("button");
  await new Promise((ok) => setTimeout(ok, 900));
  await snap("form-sent", { x: 0, y: 0, width: 72, height: 34 });
  await hand.stop();
  const f = await firefox(server, { w: 2400, h: 1500, scale: 4 });
  for (const n of ["kettle", "strict"]) { await f.open(`${server.base}/${n}.html`); await f.shot(at(`firefox-${n}`)); }
  await f.open(`view-source:${server.base}/kettle.html`);
  await f.shot(at("firefox-source"));
  console.log(f.version);
  await f.stop();
} finally { server.stop(); }
