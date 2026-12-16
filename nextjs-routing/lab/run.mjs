// The lab behind the film: one small site (lab/site), built once, and one click on it.
//   node lab/run.mjs               every part (about eight minutes), writes out.txt, out.json and the film's pictures
//   node lab/run.mjs table click   only those parts, printed and not saved
//
// It uses the copy of Next.js that is already on this Mac. Where that is goes in NEXT_FROM (a
// node_modules folder), or in the first line of .hyperframes/next-from.txt; an older copy to
// compare with goes in NEXT_OLDER, or in the second line. Nothing is installed. The work happens in
// .hyperframes/lab-work with a scratch home folder, and nothing leaves this Mac: Next.js runs under a
// macOS rule (RULE, below) that refuses every other address, and Chrome is given no way to look one up.
import puppeteer from "puppeteer-core";
import crypto from "node:crypto";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const here = new URL(".", import.meta.url).pathname;
const work = path.resolve(here, "../.hyperframes/lab-work");
const home = path.join(work, "home");
fs.mkdirSync(home, { recursive: true });
const pictures = path.resolve(here, "../assets/captures");
fs.mkdirSync(pictures, { recursive: true });
const RULE = '(version 1)(allow default)(deny network-outbound)(allow network-outbound (remote ip "localhost:*") (remote unix-socket))'
  + '(deny network-outbound (literal "/private/var/run/mDNSResponder"))';
const guard = (more = "") => ["/usr/bin/sandbox-exec", "-p", RULE + more];
// The only programs on the path are node and the system's own, so no package manager can be found and asked.
const bin = path.join(work, "bin");
fs.rmSync(bin, { recursive: true, force: true });
fs.mkdirSync(bin);
fs.symlinkSync(process.execPath, path.join(bin, "node"));
const [from, older] = (() => {
  const f = path.resolve(here, "../.hyperframes/next-from.txt");
  const kept = fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim().split("\n") : [];
  return [process.env.NEXT_FROM ?? kept[0], process.env.NEXT_OLDER ?? kept[1]];
})();
if (!from) throw new Error("say where Next.js is: NEXT_FROM=/path/to/node_modules");

const only = process.argv.slice(2);
const on = (part) => !only.length || only.includes(part);
const TRIES = Number(process.env.TRIES || 25), AWAY = 100; // clicks of each kind; the far server, in thousandths of a second
const NOW = "2026-12-16T21:00:00Z"; // the moment the "tonight" page is asked for
const lines = [], kept = {};
const say = (s = "") => { lines.push(s); console.log(s); };
const n = (x) => Math.round(x).toLocaleString("en-US");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const middle = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const spread = (a) => `${middle(a).toFixed(0)} ms (${Math.min(...a).toFixed(0)} to ${Math.max(...a).toFixed(0)}, ${a.length} clicks)`;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const hash = (b) => crypto.createHash("sha256").update(b).digest("hex").slice(0, 12);
const version = (p) => JSON.parse(fs.readFileSync(path.join(p, "next/package.json"))).version;

// ------------------------------------------------------------------------------------ the site
const shared = (a, b) => { const A = a.split("/"), B = b.split("/"); let i = 0; while (A[i] === B[i]) i++; return A.slice(0, i).join("/"); };
const env = {
  PATH: bin + ":/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8",
  NEXT_TELEMETRY_DISABLED: "1", NO_COLOR: "1", NODE_NO_WARNINGS: "1", STARS_NOW: NOW,
};
const NEW = "cacheComponents: true, partialPrefetching: true"; // what create-next-app writes since 16.4
/** A working copy of lab/site. `settings` goes in next.config.mjs, `change` edits files: { file: (text) => text }. */
function site(name, { settings = "", change = {}, packages = from } = {}) {
  const dir = path.join(work, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.cpSync(path.join(here, "site"), dir, { recursive: true });
  fs.mkdirSync(path.join(dir, "node_modules"));
  for (const p of ["next", "react", "react-dom"]) fs.symlinkSync(fs.realpathSync(path.join(packages, p)), path.join(dir, "node_modules", p));
  // turbopack.root only tells the build that the packages live in another folder of this Mac
  fs.writeFileSync(path.join(dir, "next.config.mjs"), `export default { ${settings}${settings && ", "}turbopack: { root: ${JSON.stringify(shared(dir, fs.realpathSync(path.join(packages, "next"))))} } };\n`);
  for (const [f, fn] of Object.entries(change)) {
    const file = path.join(dir, f), before = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "", after = fn(before);
    if (after === before) throw new Error(`${name}: nothing changed in ${f}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, after);
  }
  return dir;
}
const next = (dir) => path.join(dir, "node_modules/next/dist/bin/next");
function build(dir, ...more) {
  const t = performance.now();
  const [cmd, ...args] = [...guard(), process.execPath, next(dir), "build", ...more];
  const r = spawnSync(cmd, args, { cwd: dir, env, encoding: "utf8" });
  if (r.status) throw new Error(r.stdout + r.stderr);
  return { text: r.stdout, ms: performance.now() - t };
}
const running = new Set();
process.on("exit", () => running.forEach((s) => s.stop()));
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => r(port)); }); });
async function serve(dir, mode = "start", more = [], under = guard()) {
  const port = await freePort();
  const [cmd, ...args] = [...under, process.execPath, next(dir), mode, "-p", String(port), "-H", "127.0.0.1", ...more];
  const child = spawn(cmd, args, { cwd: dir, env, detached: true });
  const s = { base: `http://127.0.0.1:${port}`, log: "", alive: () => child.exitCode === null && child.signalCode === null, stop: () => { running.delete(s); try { process.kill(-child.pid, "SIGTERM"); } catch {} } };
  running.add(s);
  child.stdout.on("data", (d) => (s.log += d));
  child.stderr.on("data", (d) => (s.log += d));
  for (let i = 0; !/Ready in/.test(s.log); i++) { if (i > 600) throw new Error("no server: " + s.log); await wait(100); }
  return s;
}
const get = async (url) => { const r = await fetch(url, { redirect: "manual" }); return { status: r.status, body: Buffer.from(await r.arrayBuffer()), type: r.headers }; };

// ------------------------------------------------------------------------------------ the browser
let chrome;
// Chrome keeps its own sandbox, which cannot start inside another (and without it a click takes 25 ms longer).
// An empty file where its updater would unpack itself keeps the updater away.
const google = path.join(home, "Library/Application Support/Google");
fs.mkdirSync(google, { recursive: true });
fs.writeFileSync(path.join(google, "GoogleUpdater"), "");
const browser = async () => (chrome ??= await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true, timeout: 180000, protocolTimeout: 180000,
  userDataDir: fs.mkdtempSync(path.join(home, "chrome-")),
  env: { PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" },
  args: ["--no-first-run", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--lang=en-US", "--hide-scrollbars",
    "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
}));
const WIDE = { width: 1440, height: 810, deviceScaleFactor: 2 }, PHONE = { width: 390, height: 844, deviceScaleFactor: 3 };
const FILM = { width: 960, height: 600, deviceScaleFactor: 3 }; // the film's pictures: a smaller window, so that its words can be read
/** Runs in every page: when the last click was, what the page showed after it, and when each title was painted. */
function watch() {
  const now = () => performance.timeOrigin + performance.now(), put = (k, v) => sessionStorage.setItem(k, JSON.stringify(v));
  const add = (k, v) => put(k, [...JSON.parse(sessionStorage.getItem(k) ?? "[]"), v]);
  addEventListener("click", (e) => { put("clicked", performance.timeOrigin + e.timeStamp); put("shown", []); put("painted", []); }, true);
  let last = "";
  const look = () => { const t = document.querySelector("main")?.innerText.split("\n")[0] ?? ""; if (t && t !== last) { last = t; if (sessionStorage.getItem("clicked")) add("shown", [t, now()]); } };
  addEventListener("DOMContentLoaded", () => { look(); new MutationObserver(look).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true }); });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => add("painted", [e.element?.textContent, performance.timeOrigin + e.renderTime]))).observe({ type: "element", buffered: true });
}
/** One visitor: opens the list, waits until it is quiet, and clicks one link. Everything asked of the server is kept. */
async function visit(base, { link = "/stars/orion", title = "Orion", size = WIDE, away = 0, type = "", shots = {}, scroll = false } = {}) {
  const room = await (await browser()).createBrowserContext(), p = await room.newPage(), asked = [], by = new Map();
  const picture = (name, more) => name && p.screenshot({ path: path.join(pictures, name), ...more });
  try {
    await p.setViewport(size);
    await p.evaluateOnNewDocument(watch);
    const cdp = await p.createCDPSession();
    await cdp.send("Network.enable");
    if (away) await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: away, downloadThroughput: -1, uploadThroughput: -1 });
    let when = "load", t0;
    cdp.on("Network.requestWillBeSent", (e) => {
      t0 ??= e.timestamp;
      const h = Object.fromEntries(Object.entries(e.request.headers).map(([k, v]) => [k.toLowerCase(), v]));
      const r = { when, at: Math.round((e.timestamp - t0) * 1000), url: e.request.url.replace(base, "").replace(/\?_rsc=.*/, ""), kind: e.type, part: h["next-router-segment-prefetch"] ?? "", early: !!h["next-router-prefetch"], data: !!h.rsc };
      if (r.url === "/favicon.ico" || r.url.startsWith("data:")) return; // Chrome's own question, and nothing at all
      by.set(e.requestId, r); asked.push(r);
    });
    // a file that Chrome already has is not a question to the server
    const own = (id) => { const i = asked.indexOf(by.get(id)); if (i >= 0) asked.splice(i, 1); };
    cdp.on("Network.requestServedFromCache", (e) => own(e.requestId));
    cdp.on("Network.responseReceived", (e) => { const r = by.get(e.requestId); if (r) r.status = e.response.status; if (e.response.fromDiskCache) own(e.requestId); });
    cdp.on("Network.loadingFinished", (e) => { const r = by.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
    await p.goto(base + "/", { waitUntil: "networkidle0", timeout: 120000 });
    await wait(700 + away * 3);
    await picture(shots.list);
    if (scroll) {
      when = "scroll";
      await p.evaluate(() => scrollTo({ top: 1e6 }));
      await wait(900 + away * 3);
      await picture(shots.whole, { fullPage: true });
      return { asked };
    }
    if (type) await p.type("input", type);
    await picture(shots.typed);
    await p.evaluate(() => { for (const e of [document.documentElement, document.querySelector("header"), document.querySelector("input")]) e.markedByLab = true; });
    when = "hover";
    const a = await p.waitForSelector(`a[href="${link}"]`);
    await a.hover();
    await wait(250);
    when = "click";
    await a.click();
    if (shots.waiting) {
      await p.waitForFunction(() => document.querySelector("main").innerText.startsWith("Opening"), { timeout: 60000 });
      await picture(shots.waiting);
    }
    await p.waitForFunction((t) => JSON.parse(sessionStorage.getItem("painted") ?? "[]").some(([x]) => x === t), { timeout: 60000, polling: 50 }, title);
    await wait(250);
    const r = await p.evaluate(() => {
      const get = (k) => JSON.parse(sessionStorage.getItem(k)), t = get("clicked");
      return { shown: get("shown").map(([x, at]) => [x, at - t]), painted: get("painted").map(([x, at]) => [x, at - t]), word: document.querySelector("input").value,
        same: [document.documentElement, document.querySelector("header"), document.querySelector("input")].map((e) => e.markedByLab === true) };
    });
    await picture(shots.page);
    return { asked, ...r, at: r.painted.find(([x]) => x === title)[1] };
  } finally { await room.close(); }
}
const clicks = async (base, o) => { const all = []; for (let i = 0; i < TRIES; i++) all.push(await visit(base, o)); return all; };
const after = (v) => v.asked.filter((r) => r.when === "click");
const same = (a) => (new Set(a).size === 1 ? String(a[0]) : `${Math.min(...a)} to ${Math.max(...a)}`);
/** The early questions that one visit asked about the twelve star pages. */
const early = (v, when = "load") => v.asked.filter((r) => r.when === when && r.early && r.url.startsWith("/stars/") && r.url !== "/stars/tonight");
const about = (v) => { const e = early(v), pages = e.filter((r) => r.part !== "/_tree"); return { requests: e.length, pages: pages.length, shapes: e.length - pages.length, bytes: sum(e.map((r) => r.bytes)), list: v.asked[0].bytes }; };

try {
  const SLUGS = [...fs.readFileSync(path.join(here, "site/lib/stars.js"), "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  const ADDRESSES = ["/", ...SLUGS.map((s) => "/stars/" + s), "/stars/tonight"];
  say(`Next.js ${version(from)}, Node ${process.version}, ${(await (await browser()).version()).replace("Chrome/", "Chrome ")}, ${os.cpus()[0].model}, macOS ${spawnSync("sw_vers", ["-productVersion"], { encoding: "utf8" }).stdout.trim()}`);
  say(`A made-up star guide: ${fs.readdirSync(path.join(here, "site"), { recursive: true }).filter((f) => /page\.js$|layout\.js$/.test(f)).sort().join("  ")}`);

  // ------------------------------------------------------------------------------ built once
  const star = site("star");
  const built = build(star);
  const manifest = JSON.parse(fs.readFileSync(path.join(star, ".next/routes-manifest.json")));
  if (on("table")) {
    say("\n== 1. The build\n");
    say(built.text.slice(built.text.indexOf("Route (app)")).trimEnd());
    say("\nThe table it wrote (.next/routes-manifest.json), in the order it is kept:");
    for (const r of [...manifest.staticRoutes, ...manifest.dynamicRoutes]) say(`  ${r.page.padEnd(18)} ${r.regex}`);
    const fits = [...manifest.staticRoutes, ...manifest.dynamicRoutes].filter((r) => new RegExp(r.regex).test("/stars/tonight")).map((r) => r.page);
    say(`  /stars/tonight fits ${fits.length} of them: ${fits.join(" and ")}. The first one is the right one.`);
    say("\nThe files it made for /stars/orion (.next/server/app/stars):");
    const at = path.join(star, ".next/server/app/stars");
    for (const f of fs.readdirSync(at, { recursive: true }).filter((f) => f.startsWith("orion") && fs.statSync(path.join(at, f)).isFile()).sort()) say(`  ${n(fs.statSync(path.join(at, f)).size).padStart(6)} bytes  ${f}`);
    const ready = SLUGS.filter((s) => fs.existsSync(path.join(at, s + ".html")));
    say(`  ${ready.length} of ${SLUGS.length} star pages are files already. tonight.html: ${fs.existsSync(path.join(at, "tonight.html")) ? "made" : "not made, nobody has asked yet"}`);
    kept.table = [...manifest.staticRoutes, ...manifest.dynamicRoutes].map((r) => [r.page, r.regex]);
  }

  // ------------------------------------------------------------------------------ the folders go
  let server = await serve(star);
  const before = {};
  for (const a of ADDRESSES) before[a] = await get(server.base + a);
  server.stop();
  fs.rmSync(path.join(star, "app"), { recursive: true });
  fs.rmSync(path.join(star, "lib"), { recursive: true });
  server = await serve(star);
  if (on("folders")) {
    say("\n== 2. The folders are deleted, then the server is started\n");
    say(`  left in the site's folder: ${fs.readdirSync(star).sort().join("  ")}`);
    say(`  ${server.log.match(/Ready in \S+/)[0]}`);
    let ok = 0, alike = 0;
    for (const a of ADDRESSES) { const r = await get(server.base + a); ok += r.status === 200; alike += hash(r.body) === hash(before[a].body); }
    say(`  ${ok} of ${ADDRESSES.length} addresses answer 200, and ${alike} of them send the same bytes as before the folders went`);

    fs.mkdirSync(path.join(star, "app/planets"), { recursive: true });
    fs.writeFileSync(path.join(star, "app/planets/page.js"), "export default function Page() { return <h1>Planets</h1>; }\n");
    say(`  a new folder, app/planets, while the server runs:  /planets answers ${(await get(server.base + "/planets")).status}`);
    const again = site("star-again", { change: { "app/planets/page.js": () => "export default function Page() { return <h1>Planets</h1>; }\n" } });
    build(again);
    const s2 = await serve(again);
    say(`  the same folder, after building again:             /planets answers ${(await get(s2.base + "/planets")).status}`);
    s2.stop();
    fs.rmSync(path.join(star, "app"), { recursive: true });

    // The folders are back, under a macOS rule: a program that so much as looks at them is killed.
    const whole = site("whole"), real = fs.realpathSync(whole);
    build(whole);
    const rule = guard(`(deny file-read* (subpath "${real}/app") (subpath "${real}/lib") (with send-signal SIGKILL))`);
    const peek = spawnSync(rule[0], [...rule.slice(1), "/bin/ls", path.join(real, "app")], { env });
    const s3 = await serve(whole, "start", [], rule);
    let fine = 0;
    for (const a of ADDRESSES) fine += (await get(s3.base + a)).status === 200;
    say(`  the folders are back, and whatever looks at them is killed: ls is stopped by ${peek.signal}; the server answers ${fine} of ${ADDRESSES.length} and ${s3.alive() ? "is still running" : "was killed too"}`);
    s3.stop();

    // one name is missing from the list of pages to make
    const short = site("short", { change: { "app/stars/[name]/page.js": (s) => s.replace("return SKY.map(", 'return SKY.filter((c) => c.slug !== "orion").map(') } });
    build(short);
    const made = fs.existsSync(path.join(short, ".next/server/app/stars/orion.html")), s4 = await serve(short), cache = [];
    for (let i = 0; i < 2; i++) { cache.push((await get(s4.base + "/stars/orion")).type.get("x-nextjs-cache")); await wait(400); }
    say(`  orion left off the list of names: ${made ? "made anyway" : "not made by the build"}; first visit ${cache[0]} (made then), second visit ${cache[1]} (the saved copy)`);
    s4.stop();

    // for comparison: a plain file server, where the address really is a folder
    const files = path.join(work, "files");
    fs.rmSync(files, { recursive: true, force: true });
    fs.mkdirSync(path.join(files, "stars/orion"), { recursive: true });
    fs.writeFileSync(path.join(files, "stars/orion/index.html"), before["/stars/orion"].body);
    const port = await freePort(), py = spawn("/usr/bin/python3", ["-I", "-m", "http.server", String(port), "--bind", "127.0.0.1", "-d", files], { env, stdio: "ignore" });
    for (let i = 0; i < 100; i++) { try { await get(`http://127.0.0.1:${port}/`); break; } catch { await wait(100); } }
    const one = (await get(`http://127.0.0.1:${port}/stars/orion/`)).status;
    fs.rmSync(path.join(files, "stars"), { recursive: true });
    say(`  a plain file server, for comparison: /stars/orion/ answers ${one}, and ${(await get(`http://127.0.0.1:${port}/stars/orion/`)).status} once the folder is deleted`);
    py.kill();
  }

  // ------------------------------------------------------------------------------ links in view
  if (on("view")) {
    say("\n== 3. Links come into view (the folders are still deleted)\n");
    const v = await visit(server.base, { away: AWAY }), e = about(v);
    say(`  twelve star links in view: ${e.pages} pages fetched early, plus ${e.shapes} small questions about the shape of a page`);
    say(`  together ${e.requests} requests, ${n(e.bytes)} bytes on the wire; the list page itself is ${n(e.list)}`);
    say(`  nobody has clicked. When each was asked, with the server ${AWAY} ms away:`);
    for (const r of early(v)) say(`    ${String(r.at).padStart(5)} ms  ${n(r.bytes).padStart(6)} bytes  ${r.url}${r.part === "/_tree" ? "  (its shape)" : ""}`);
    kept.view = early(v).map(({ at, bytes, url, part }) => ({ at, bytes, url, shape: part === "/_tree" }));
    const code = v.asked.filter((r) => r.kind === "Script");
    say(`  before any of that, the first visit loads ${code.length} script files, ${n(sum(code.map((r) => r.bytes)))} bytes on the wire`);
    const ph = await visit(server.base, { size: PHONE, scroll: true, shots: { whole: "phone.png" } }), page = (w) => early(ph, w).filter((r) => r.part !== "/_tree").map((r) => r.url.split("/")[2]);
    say(`  a window the size of a phone (${PHONE.width} by ${PHONE.height}): ${page("load").length} pages at first (${page("load").join(", ")})`);
    say(`  after scrolling down, the other ${page("scroll").length} (${page("scroll").join(", ")})`);
  }

  // ------------------------------------------------------------------------------ the click
  if (on("click")) {
    say("\n== 4. The click on Orion (the folders are still deleted)\n");
    const one = await visit(server.base, { size: FILM, type: "rigel", away: AWAY, shots: { list: "list.png", typed: "list-rigel.png", page: "orion.png" } });
    say(`  "rigel" was typed in the search box before the click. After it: ${JSON.stringify(one.word)}, page title ${JSON.stringify(one.painted.at(-1)[0])}`);
    say(`  the same document: ${one.same[0]}, the same header: ${one.same[1]}, the same search box: ${one.same[2]}`);
    say(`  (this one in the window of the film's pictures, ${FILM.width} by ${FILM.height}: ${about(one).pages} pages fetched early, ${after(one).length} requests after the click; the clicks below in ${WIDE.width} by ${WIDE.height})`);
    for (const away of [0, AWAY]) {
      const all = await clicks(server.base, { away });
      say(`  server ${away} ms away: requests after the click ${same(all.map((v) => after(v).length))}, from the pointer resting on the link ${same(all.map((v) => v.asked.filter((r) => r.when === "hover").length))}; new title on screen after ${spread(all.map((v) => v.at))}`);
      kept["click" + away] = middle(all.map((v) => v.at));
    }
    const plain = site("plain", { change: Object.fromEntries(["app/page.js", "app/layout.js"].map((f) => [f, (s) => s.replace(/import Link.*\n/, "").replaceAll("<Link ", "<a ").replaceAll("</Link>", "</a>")])) });
    build(plain);
    const p = await serve(plain), v = await visit(p.base, { type: "rigel", away: AWAY });
    say(`  ordinary web links on the same site: the same document: ${v.same[0]}; the typed word after the click: ${JSON.stringify(v.word)}`);
    for (const away of [0, AWAY]) {
      const all = await clicks(p.base, { away });
      say(`    server ${away} ms away: requests after the click ${same(all.map((v) => after(v).length))} (${[...new Set(all.flatMap((v) => after(v).map((r) => r.url)))].join(", ")}); new title on screen after ${spread(all.map((v) => v.at))}`);
      kept["plain" + away] = middle(all.map((v) => v.at));
    }
    p.stop();
    const late = site("late", { change: Object.fromEntries(["app/page.js", "app/layout.js"].map((f) => [f, (s) => s.replaceAll("<Link ", "<Link prefetch={false} ")])) });
    build(late);
    const l = await serve(late), slow = await clicks(l.base, { away: AWAY });
    say(`  Next.js links with the early asking turned off: ${about(slow[0]).requests} early requests, after the click ${same(slow.map((v) => after(v).length))}; new title after ${spread(slow.map((v) => v.at))}`);
    kept.late = middle(slow.map((v) => v.at));
    l.stop();
  }

  // ------------------------------------------------------------------------------ a page for this moment
  if (on("tonight")) {
    say("\n== 5. The page that depends on the time: /stars/tonight\n");
    const all = await clicks(server.base, { link: "/stars/tonight", title: "Tonight", away: AWAY }), v = await visit(server.base, { size: FILM, link: "/stars/tonight", title: "Tonight", away: AWAY, type: "rigel", shots: { page: "tonight.png" } });
    say(`  requests after the click ${same(all.map((v) => after(v).length))}; on screen after ${spread(all.map((v) => v.at))}, server ${AWAY} ms away`);
    say(`  the typed word after it: ${JSON.stringify(v.word)}`);
    say(`  fetched early for it: ${v.asked.filter((r) => r.early && r.url === "/stars/tonight").map((r) => n(r.bytes) + " bytes").join(" and ")}, without the list of stars`);
    kept.tonight = middle(all.map((v) => v.at));
  }

  // ------------------------------------------------------------------------------ a picture on the page
  if (on("photo")) {
    const photo = site("photo", { change: {
      "app/stars/[name]/page.js": (s) => s.replace("<Sky {...c} />", '<img src="/sky.svg" alt="" width="460" height="460" />'),
      "public/sky.svg": () => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#14213d"/></svg>\n' } });
    build(photo);
    const s = await serve(photo), v = await visit(s.base, { away: AWAY });
    const asks = v.asked.filter((r) => r.url === "/sky.svg");
    say("\n== 6. The same page with a picture in a file of its own\n");
    say(`  the picture was asked for ${asks.length ? asks.map((r) => `${r.when === "click" ? "after the click" : "before the click"} (${r.at} ms after the visit began)`).join(", ") : "never"}; requests after the click: ${after(v).map((r) => r.url).join(", ") || "none"}`);
    s.stop();
  }
  server.stop();

  // ------------------------------------------------------------------------------ what a new project gets
  if (on("new")) {
    say(`\n== 7. The same site with the two settings of a new project (${NEW})\n`);
    const fresh = site("new", { settings: NEW }), b = build(fresh);
    say(b.text.slice(b.text.indexOf("Route (app)")).trimEnd());
    for (const d of ["app", "lib"]) fs.rmSync(path.join(fresh, d), { recursive: true });
    const s = await serve(fresh), all = await clicks(s.base, { away: AWAY }), v = all[0], e = about(v);
    say(`\n  twelve star links in view: ${e.pages} page fetched early (${early(v).filter((r) => r.part !== "/_tree").map((r) => r.url).join(", ")}), plus ${e.shapes} small questions; ${e.requests} requests, ${n(e.bytes)} bytes`);
    say(`  the click on Orion: ${same(all.map((v) => after(v).length))} request, ${n(after(v)[0].bytes)} bytes`);
    say(`  the shared part ${JSON.stringify(v.shown[0][0])} shows after ${spread(all.map((v) => v.shown[0][1]))}; Orion's own title after ${spread(all.map((v) => v.at))}, server ${AWAY} ms away`);
    await visit(s.base, { size: FILM, type: "rigel", away: 2000, shots: { waiting: "orion-shared.png" } }); // a picture of the moment between the two, with a server two seconds away
    const t = await clicks(s.base, { link: "/stars/tonight", title: "Tonight", away: AWAY });
    say(`  the click on Tonight: ${same(t.map((v) => after(v).length))} request; ${JSON.stringify(t[0].shown[0][0])} after ${spread(t.map((v) => v.shown[0][1]))}, the list of stars after ${spread(t.map((v) => v.at))}`);
    kept.new = { shared: middle(all.map((v) => v.shown[0][1])), own: middle(all.map((v) => v.at)), ...e };
    s.stop();
  }

  // ------------------------------------------------------------------------------ while you write the site
  if (on("dev")) {
    say("\n== 8. While the site is being written (next dev)\n");
    const dev = site("dev"), s = await serve(dev, "dev", ["--webpack"]);
    const first = (await get(s.base + "/planets")).status;
    fs.mkdirSync(path.join(dev, "app/planets"));
    fs.writeFileSync(path.join(dev, "app/planets/page.js"), "export default function Page() { return <h1>Planets</h1>; }\n");
    let then = 0;
    for (let i = 0; i < 60 && then !== 200; i++) { await wait(250); then = (await get(s.base + "/planets")).status; }
    say(`  /planets answers ${first}; the folder app/planets is added while it runs; /planets answers ${then}`);
    const v = await visit(s.base, {});
    say(`  star pages fetched early in this mode: ${about(v).pages}`);
    s.stop();
  }

  // ------------------------------------------------------------------------------ the article's version
  if (on("older") && older) {
    say(`\n== 9. The same site on Next.js ${version(older)}\n`);
    const old = site("older", { packages: older });
    build(old);
    for (const d of ["app", "lib"]) fs.rmSync(path.join(old, d), { recursive: true });
    const s = await serve(old), v = await visit(s.base, { away: AWAY, type: "rigel" }), e = about(v);
    say(`  folders deleted; ${e.pages} pages fetched early, ${e.requests} requests, ${n(e.bytes)} bytes; requests after the click ${after(v).length}; the typed word after it ${JSON.stringify(v.word)}`);
    s.stop();
  }
  if (!only.length) {
    fs.writeFileSync(path.join(here, "out.txt"), lines.join("\n").replaceAll(os.homedir(), "~") + "\n");
    fs.writeFileSync(path.join(here, "out.json"), JSON.stringify(kept, null, 1) + "\n");
  }
} finally {
  await chrome?.close();
  running.forEach((s) => s.stop());
}
