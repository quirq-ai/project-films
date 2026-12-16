// The lab behind the film: one broken page, opened by the three browsers already on this Mac.
//   node lab/run.mjs            writes lab/out.txt and lab/shots/*.png   (about 3 minutes)
// Everything is local: a server on a free port of its own, scratch homes under .hyperframes/
// (removed at the end), no outside network. The page and the shop in it are made up.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { chrome, firefox, webkit } from "./browsers.mjs";
import { damage } from "./damage.mjs";
import { serve } from "./server.mjs";
import { soup } from "./soup.mjs";
import { trees } from "./trees.mjs";

const here = new URL(".", import.meta.url).pathname;
const at = (f) => path.join(here, f);
fs.mkdirSync(at("shots"), { recursive: true });
const lines = [];
const say = (s = "") => { console.log(s); lines.push(s); };
const COPIES = Number(process.env.COPIES || 10000), SOUP = Number(process.env.SOUP || 4000), HITS = 10, BATCH = 500;

const file = fs.readFileSync(at("kettle.html"));
const text = file.toString("utf8");
const swap = (t, ...pairs) => pairs.reduce((s, [a, b]) => { if (!s.includes(a)) throw new Error("not in the page: " + a); return s.replace(a, b); }, t);
const FIX = {
  heading: ["</h2>", "</h1>"],
  crossing: ["<i>four</b> minutes.</i>", "<i>four</i></b><i> minutes.</i>"],
  encoding: ["<title>", '<meta charset="utf-8">\n<title>'],
  email: ["emial", "email"],
  hidden: [' hidden="false"', ""],
};
const built = (end) => `<!DOCTYPE html>\n<html lang="en">\n<title>Trail Kettle</title>\n<body>\n<script>\ndocument.body.append("Trail Kettle 1.2 L"${end};\n</script>\n`; // a page that a script builds
const script = (end) => text + `<script>\ndocument.title = ("On sale"${end};\n</script>\n`;
const pages = {
  "/kettle.html": ["text/html", file],
  "/strict.html": ["application/xhtml+xml", file],
  "/email.html": ["text/html", swap(text, FIX.email)],
  "/two-fixed.html": ["text/html", swap(text, FIX.heading, FIX.crossing)],
  "/all-fixed.html": ["text/html", swap(text, ...Object.values(FIX))],
  "/script-broken.html": ["text/html", script("")],
  "/script-whole.html": ["text/html", script(")")],
  "/built-broken.html": ["text/html", built("")],
  "/built-whole.html": ["text/html", built(")")],
  "/empty.html": ["text/html", ""],
};
for (const k of Object.keys(FIX)) pages[`/fix-${k}.html`] = ["text/html", swap(text, FIX[k])];
const LAB = `<!doctype html><meta charset="windows-1252"><title>lab</title><body>`; // a frame takes its parent's encoding, so the parent has the one the page itself falls back to
const server = await serve((u) => {
  if (pages[u]) return pages[u];
  if (u.startsWith("/lab")) return ["text/html", LAB];
  if (u.startsWith("/copy/")) return ["text/html", damage(text, HITS, Number(u.slice(6)))];
  if (u.startsWith("/soup/")) return ["text/html", soup(Number(u.slice(6)))];
  if (u.startsWith("/plain/")) return ["text/html", soup(Number(u.slice(7)), ["select"])];
  if (u === "/favicon.ico") return ["image/x-icon", ""];
  if (u.startsWith("/notify")) return ["text/html; charset=utf-8", "<!doctype html><title>sent</title>Sent."];
  return null;
});
const clean = (s) => s.replaceAll(server.base, "http://127.0.0.1").trim();

// What one browser makes of the page it has open: its own tree, and the answers it fell back on.
const look = () => {
  const write = (n, d) => {
    const pad = "  ".repeat(d);
    if (n.nodeType === 3) return n.data.trim() ? pad + JSON.stringify(n.data.trim()) + "\n" : "";
    if (n.nodeType !== 1) return "";
    return pad + n.localName + [...n.attributes].map((a) => ` ${a.name}="${a.value}"`).join("") + "\n" + [...n.childNodes].map((c) => write(c, d + 1)).join("");
  };
  const q = (s) => document.querySelector(s);
  const input = q("input");
  if (input) input.value = "hello";
  const r = {
    encoding: document.characterSet, boxes: document.querySelectorAll("*").length, tree: write(document.documentElement, 0), seen: document.body ? document.body.innerText : "", title: document.title,
    settings: q("h1") && getComputedStyle(q("h1")).length, size: q("h1") && getComputedStyle(q("h1")).fontSize, sheets: document.styleSheets.length,
    input: input && input.type, hello: input && input.checkValidity(), why: input && input.validationMessage, button: q("button") && q("button").type, line: q("[hidden]") && getComputedStyle(q("[hidden]")).display,
    error: q("parsererror") && q("parsererror").textContent,
  };
  if (input) input.value = "";
  return r;
};

const started = [];
const results = {}, big = {}, mix = {}, plain = {};
for (const start of [chrome, firefox, webkit]) {
  const b = await start(server);
  started.push(b.version);
  const r = (results[b.name] = { version: b.version });
  const errors = [];
  if (b.page) b.page.on("pageerror", (e) => errors.push(e.message));
  for (const u of Object.keys(pages)) {
    errors.length = 0;
    await b.open(server.base + u);
    if (b.name !== "webkit") await b.shot(at(`shots/${b.name}-${u.slice(1).replace(".html", "")}.png`));
    r[u] = await b.run(look);
    r[u].errors = [...errors];
  }
  await b.open(pathToFileURL(at("kettle.html")).href); // the same file opened from the disk, with no server to name its type
  r.disk = await b.run(look);
  if (b.send) { // only Firefox has a source view that marks mistakes, and a console that can be read from here
    await b.open(`${server.base}/kettle.html`);
    await b.send("Marionette:SetContext", { value: "chrome" });
    r.console = [...new Set((await b.send("WebDriver:ExecuteScript", { script: `return Services.console.getMessageArray().map((m) => { try { return m.QueryInterface(Ci.nsIScriptError); } catch (e) { return null; } }).filter((m) => m && /\\/kettle\\.html$/.test(m.sourceName)).map((m) => m.errorMessage);`, args: [], sandbox: "system" })).value)];
    await b.send("Marionette:SetContext", { value: "content" });
    await b.open(`view-source:${server.base}/kettle.html`);
    r.marked = await b.run(() => [...document.querySelectorAll(".error")].map((e) => [e.textContent, e.title]));
    await b.shot(at("shots/firefox-source-view.png"));
  }
  if (b.page) { // everything Chrome says about the page: its console, its log and its Issues panel
    const c = await b.page.createCDPSession();
    r.says = [];
    c.on("Log.entryAdded", (e) => r.says.push(`${e.entry.level}: ${e.entry.text}`));
    c.on("Runtime.consoleAPICalled", (e) => r.says.push(`${e.type}: ${JSON.stringify(e.args)}`));
    c.on("Audits.issueAdded", (e) => r.says.push(`issue: ${Object.values(e.issue.details).map((d) => d.errorType || "").join("") || e.issue.code}`));
    for (const d of ["Log", "Runtime", "Audits"]) await c.send(`${d}.enable`);
    await b.open(`${server.base}/kettle.html`);
    await new Promise((ok) => setTimeout(ok, 1500));
    await c.detach();
  }
  if (b.page) { // type hello, press the button, see what the shop is sent
    for (const u of ["/kettle.html", "/email.html"]) {
      await b.open(server.base + u);
      await b.page.type("input", "hello");
      const n = server.log.length;
      await b.page.click("button");
      await new Promise((ok) => setTimeout(ok, 800));
      r["sent " + u] = server.log.slice(n).filter((l) => l.includes("notify"));
      await b.shot(at(`shots/chrome-hello-${u.slice(1).replace(".html", "")}.png`));
    }
  }
  const run = async (count, from) => {
    const all = [];
    for (let i = 0; i < count; i += BATCH) {
      await b.open(`${server.base}/lab?${from}${i}`);
      const part = await b.run(trees, i, Math.min(BATCH, count - i), 8, from);
      if (!Array.isArray(part)) throw new Error(`${b.name}: ${part}`);
      all.push(...part);
    }
    return all;
  };
  big[b.name] = await run(COPIES, "/copy/");
  mix[b.name] = await run(SOUP, "/soup/");
  plain[b.name] = await run(SOUP, "/plain/");
  if (b.page) { // the frames stand in for real pages: the same copies again, each opened as the whole page
    let same = 0;
    for (let i = 0; i < 200; i++) {
      await b.open(`${server.base}/copy/${i}`);
      same += (await b.run(() => document.documentElement.outerHTML)) === (await b.run(async (u) => { const f = document.createElement("iframe"); const l = new Promise((ok) => (f.onload = ok)); f.src = u; document.documentElement.append(f); await l; const h = f.contentDocument.documentElement.outerHTML; f.remove(); return h; }, `/copy/${i}`)) ? 1 : 0;
    }
    r.frames = same;
  }
  await b.stop();
}
server.stop();

const names = Object.keys(results);
const each = (f) => names.map((n) => `  ${results[n].version.padEnd(32)} ${f(results[n], n)}`).forEach((l) => say(l));
const agree = (set, count) => { let n = 0; for (let i = 0; i < count; i++) if (names.every((x) => set[x][i].tree === set[names[0]][i].tree)) n++; return n; };
const pair = (set, a, b, count) => { let n = 0; for (let i = 0; i < count; i++) if (set[a][i].tree === set[b][i].tree) n++; return n; };
const num = (n) => n.toLocaleString("en-US");

say(`$ node lab/run.mjs`);
say(`${new Date().toLocaleDateString("sv-SE")}, macOS ${execFileSync("/usr/bin/sw_vers", ["-productVersion"]).toString().trim()}, ${started.join(" · ")}`);
say(`local server, scratch homes, no outside network`);
say();
say(`1. THE FILE: kettle.html, ${file.length} bytes, ${text.trimEnd().split("\n").length} lines`);
text.trimEnd().split("\n").forEach((l, i) => say(`${String(i + 1).padStart(4)}  ${l}`));
say();
say("2. OPENED AS text/html");
each((r) => { const k = r["/kettle.html"]; return `opens, ${k.boxes} boxes, encoding ${k.encoding}`; });
say(`  the same tree in all three: ${new Set(names.map((n) => results[n]["/kettle.html"].tree)).size === 1 ? "yes" : "NO"}`);
say(`  boxes the file opens itself: ${(text.match(/<[a-z][a-z0-9]*/g) || []).length}`);
results.chrome["/kettle.html"].tree.trimEnd().split("\n").forEach((l) => say("    " + l));
say("  what the page shows:");
results.chrome["/kettle.html"].seen.split("\n").filter((l) => l.trim()).forEach((l) => say("    " + l.trim()));
say("  the same file opened from the disk instead of a server: encoding and price");
each((r) => `${r.disk.encoding}, ${(r.disk.seen.match(/Price: .*/) || ["no price"])[0]}`);
say();
say("3. THE SAME BYTES, MARKED STRICT (application/xhtml+xml)");
each((r) => clean(r["/strict.html"].error).replace(/\s*\n\s*/g, " | "));
say();
say(`4. BROKEN AGAIN, AT RANDOM: ${num(COPIES)} copies, ${HITS} random hits each (a character lost, doubled, swapped or changed)`);
each((r, n) => `opened ${num(big[n].filter((x) => x.whole && x.type === "text/html").length)}, refused ${big[n].filter((x) => !x.whole || x.type !== "text/html").length}, blank ${num(big[n].filter((x) => !x.seen).length)}, late ${big[n].filter((x) => x.late).length}`);
say(`  different pages among the copies: ${num(new Set(big.chrome.map((x) => x.tree)).size)}`);
say(`  copies where all three browsers built the same page: ${num(agree(big, COPIES))} of ${num(COPIES)}`);
say(`  the blank copies are the same ones in all three: ${big.chrome.every((x, i) => names.every((n) => !big[n][i].seen === !x.seen)) ? "yes" : "NO"}`);
say(`  of the blank ones, the title was never closed in ${num(big.chrome.filter((x) => !x.seen && /^ *<title>\n *".*Boils|^ *<title>\n *".*Price/m.test(x.tree)).length)}`);
say(`  first 200 copies opened as a whole page and in a frame, same result in Chrome: ${results.chrome.frames} of 200`);
say();
say(`5. WHERE THEY STILL DIFFER: ${num(SOUP)} pages of random tags, nearly every element there is`);
say(`  all three the same: ${num(agree(mix, SOUP))} of ${num(SOUP)}`);
say(`  with the drop-down (select) left out: ${num(agree(plain, SOUP))} of ${num(SOUP)}; Chrome and WebKit alone ${num(pair(plain, "chrome", "webkit", SOUP))} of ${num(SOUP)}`);
say(`  pages that differ without it, and have a <search> or a <dialog>: ${Array.from({ length: SOUP }, (_, i) => i).filter((i) => !names.every((x) => plain[x][i].tree === plain.chrome[i].tree) && /<(search|dialog)>/.test(soup(i, ["select"]))).length} of ${SOUP - agree(plain, SOUP)}`);
say();
say("6. THE GAPS, FILLED");
say("  settings the browser holds for the heading; style sheets on the page");
each((r) => `${r["/kettle.html"].settings}, text ${r["/kettle.html"].size}; ${r["/kettle.html"].sheets}`);
say('  type="emial": what the box is, and whether it accepts "hello"');
each((r) => `${r["/kettle.html"].input}, ${r["/kettle.html"].hello ? "accepts it" : "refuses it"}`);
say('  type="email", spelled right');
each((r) => `${r["/email.html"].input}, ${r["/email.html"].hello ? "accepts it" : "refuses it"}: ${r["/email.html"].why}`);
say(`  pressed in Chrome after typing hello: emial sends ${JSON.stringify(results.chrome["sent /kettle.html"])}, email sends ${JSON.stringify(results.chrome["sent /email.html"])}`);
say('  hidden="false": how the line is displayed');
each((r) => r["/kettle.html"].line);
say("  a button that does not say what it does");
each((r) => r["/kettle.html"].button);
say();
say("7. WHO NOTICES");
say("  marked in Firefox's source view:");
results.firefox.marked.forEach(([t, w]) => say(`    ${t}   ${w}`));
say("  in Firefox's console:");
(results.firefox.console.length ? results.firefox.console : ["nothing"]).forEach((m) => say(`    ${m}`));
const shot = (n) => fs.readFileSync(at(`shots/chrome-${n}.png`));
say("  in Chrome's console, log and Issues panel:");
(results.chrome.says.length ? [...new Set(results.chrome.says)] : ["nothing"]).forEach((m) => say(`    ${m}`));
say("  put one mistake right, and does the picture in Chrome change by even one pixel?");
for (const k of Object.keys(FIX)) say(`    ${k.padEnd(10)} ${shot("kettle").equals(shot(`fix-${k}`)) ? "no" : "yes"}`);
say(`    heading and crossing together: ${shot("kettle").equals(shot("two-fixed")) ? "no" : "yes"}`);
say();
say("8. A SCRIPT IN THE PAGE, WITH ONE BRACKET LEFT OUT");
each((r) => `page opens with ${r["/script-broken.html"].boxes} boxes; the script ran: ${r["/script-broken.html"].title === "On sale" ? "YES" : "no"}; with the bracket: ${r["/script-whole.html"].title === "On sale" ? "yes" : "NO"}`);
say(`  Chrome's console: ${results.chrome["/script-broken.html"].errors.join(" ")}`);
say("  a page that a script builds, one bracket left out: what it shows");
each((r) => `${JSON.stringify(r["/built-broken.html"].seen.trim())}; with the bracket: ${JSON.stringify(r["/built-whole.html"].seen.trim())}`);
say();
say("9. AN EMPTY FILE, 0 BYTES");
each((r) => `opens, ${r["/empty.html"].boxes} boxes: ${r["/empty.html"].tree.trim().split(/\s+/).join(", ")}`);
say();
say("10. AN OLD CHECKER THAT COMES WITH macOS (not used in the film: it also complains about the page put right)");
say(`  $ tidy -e -q kettle.html      (${execFileSync("/usr/bin/tidy", ["-v"]).toString().trim()})`);
const tidy = (page) => spawnSync("/usr/bin/tidy", ["-e", "-q"], { input: page }).stderr.toString().trim().split("\n").forEach((l) => say("  " + l));
tidy(file);
say("  the same command on the page with all five put right");
tidy(pages["/all-fixed.html"][1]);
fs.writeFileSync(at("out.txt"), lines.join("\n") + "\n");
