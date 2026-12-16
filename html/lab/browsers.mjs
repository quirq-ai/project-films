// The three browsers already on this Mac, each with a scratch home and no way out to the network.
// chrome: the installed Chrome, through puppeteer-core. firefox: the installed Firefox, through its
// own Marionette port. webkit: the system WebKit (Safari's engine) in a web view with no window.
// Every one is started here and stopped here.
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";
import puppeteer from "puppeteer-core";

const room = new URL("../.hyperframes/lab-homes/", import.meta.url).pathname;
const scratch = (tag) => { fs.mkdirSync(room, { recursive: true }); return fs.mkdtempSync(path.join(room, `${tag}-`)); };
// macOS marks a home's Library folder "do not delete", in a scratch home too: take the mark off ours first.
const gone = (dir) => { execFileSync("/bin/chmod", ["-RN", dir]); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); };
const env = (home) => ({ PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" });
const freePort = () => new Promise((ok) => { const s = net.createServer(); s.listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });

// `look` is the view to open: the lab's own runs use the sizes given here, lab/stills.mjs asks for sharper ones.
export async function chrome(_, look = { w: 800, h: 520, scale: 2 }) {
  const home = scratch("chrome");
  const b = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, userDataDir: path.join(home, "profile"), env: env(home), protocolTimeout: 600000,
    args: ["--no-first-run", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--lang=en-US", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
  });
  const p = await b.newPage();
  await p.setViewport({ width: look.w, height: look.h, deviceScaleFactor: look.scale });
  return {
    name: "chrome", version: (await b.version()).replace("Chrome/", "Chrome "), page: p,
    open: (url) => p.goto(url, { waitUntil: "load", timeout: 600000 }),
    run: (fn, ...a) => p.evaluate(fn, ...a),
    shot: (file) => p.screenshot({ path: file }),
    stop: async () => { await b.close(); gone(home); },
  };
}

export async function firefox(_, look = null) {
  const home = scratch("firefox");
  const profile = path.join(home, "profile");
  const port = await freePort();
  fs.mkdirSync(profile);
  const dead = { type: 1, http: "127.0.0.1", http_port: 9, ssl: "127.0.0.1", ssl_port: 9, no_proxies_on: "127.0.0.1", allow_hijacking_localhost: false, failover_direct: false, allow_bypass: false };
  const prefs = {
    "marionette.port": port, "browser.shell.checkDefaultBrowser": false, "browser.startup.page": 0, "browser.startup.homepage": "about:blank", "browser.startup.homepage_override.mstone": "ignore",
    "app.update.enabled": false, "app.update.auto": false, "app.update.service.enabled": false, "app.update.staging.enabled": false, "app.update.url": "http://127.0.0.1:9/", "app.normandy.enabled": false,
    "datareporting.policy.dataSubmissionEnabled": false, "datareporting.healthreport.uploadEnabled": false, "toolkit.telemetry.unified": false, "toolkit.telemetry.server": "http://127.0.0.1:9/", "extensions.update.enabled": false,
    "browser.topsites.contile.enabled": false, "browser.newtabpage.enabled": false, "browser.newtabpage.activity-stream.feeds.topsites": false, "browser.newtabpage.activity-stream.showSponsoredTopSites": false, "services.settings.server": "http://127.0.0.1:9/", "browser.safebrowsing.malware.enabled": false, "browser.safebrowsing.phishing.enabled": false, "browser.safebrowsing.downloads.enabled": false, "security.OCSP.enabled": 0, "network.trr.mode": 5,
    "network.captive-portal-service.enabled": false, "network.connectivity-service.enabled": false, "layout.css.devPixelsPerPx": look ? look.scale.toFixed(1) : "2.0",
    ...Object.fromEntries(Object.entries(dead).map(([k, v]) => [`network.proxy.${k}`, v])),
  };
  fs.writeFileSync(path.join(profile, "user.js"), Object.entries(prefs).map(([k, v]) => `user_pref(${JSON.stringify(k)}, ${JSON.stringify(v)});`).join("\n") + "\n");
  const child = spawn("/Applications/Firefox.app/Contents/MacOS/firefox", ["--headless", "--marionette", "--no-remote", "--profile", profile, "about:blank"], { env: { ...env(home), MOZ_CRASHREPORTER_DISABLE: "1", ...(look ? { MOZ_HEADLESS_WIDTH: String(look.w), MOZ_HEADLESS_HEIGHT: String(look.h) } : {}) }, stdio: "ignore" });
  let sock;
  for (let i = 0; i < 150 && !sock; i++) {
    await new Promise((r) => setTimeout(r, 200));
    sock = await new Promise((ok) => { const s = net.connect(port, "127.0.0.1", () => ok(s)); s.on("error", () => ok(null)); });
  }
  if (!sock) throw new Error("firefox did not open its port");
  let buf = Buffer.alloc(0), id = 0;
  const wait = new Map();
  let hello; const ready = new Promise((ok) => (hello = ok));
  sock.on("data", (d) => {
    buf = Buffer.concat([buf, d]);
    for (;;) {
      const c = buf.indexOf(58); if (c < 0) return;
      const n = Number(buf.subarray(0, c)); if (buf.length < c + 1 + n) return;
      const m = JSON.parse(buf.subarray(c + 1, c + 1 + n)); buf = buf.subarray(c + 1 + n);
      if (!Array.isArray(m)) { hello(m); continue; }
      const w = wait.get(m[1]); wait.delete(m[1]);
      m[2] ? w.no(new Error(m[2].error + ": " + m[2].message)) : w.ok(m[3]);
    }
  });
  await ready;
  const send = (cmd, params = {}) => new Promise((ok, no) => { const i = ++id; wait.set(i, { ok, no }); const s = JSON.stringify([0, i, cmd, params]); sock.write(Buffer.byteLength(s) + ":" + s); });
  const ses = await send("WebDriver:NewSession", { capabilities: { alwaysMatch: { pageLoadStrategy: "normal" } } });
  await send("WebDriver:SetTimeouts", { script: 600000, pageLoad: 600000 });
  return {
    name: "firefox", version: "Firefox " + ses.capabilities.browserVersion, send,
    open: (url) => send("WebDriver:Navigate", { url }),
    run: async (fn, ...args) => (await send("WebDriver:ExecuteAsyncScript", { script: `const a = [...arguments], done = a.pop(); Promise.resolve((${fn})(...a)).then(done, (e) => done("ERROR " + e));`, args })).value,
    shot: async (file) => fs.writeFileSync(file, Buffer.from((await send("WebDriver:TakeScreenshot", { full: false })).value, "base64")),
    stop: async () => {
      const left = new Promise((r) => child.on("exit", r));
      await send("Marionette:Quit", { flags: ["eForceQuit"] }).catch(() => {});
      sock.destroy();
      const late = setTimeout(() => child.kill(), 15000);
      await left; clearTimeout(late);
      await new Promise((r) => setTimeout(r, 1000));
      gone(home);
    },
  };
}

// WebKit has no port to talk to, so the function to run travels as a user script, which WebKit runs
// when the page has been read, and its answer comes back to the lab's own server.
export async function webkit(server) {
  const home = scratch("webkit");
  let url, n = 0;
  return {
    name: "webkit", version: "WebKit " + execFileSync("/usr/bin/defaults", ["read", "/System/Library/Frameworks/WebKit.framework/Versions/A/Resources/Info", "CFBundleShortVersionString"]).toString().trim() + ", Safari " + execFileSync("/usr/bin/defaults", ["read", "/Applications/Safari.app/Contents/Info", "CFBundleShortVersionString"]).toString().trim(),
    open: async (u) => { url = u; },
    run: async (fn, ...args) => {
      const key = `wk${++n}`;
      const js = `(async () => { let v; try { v = await (${fn})(...${JSON.stringify(args)}); } catch (e) { v = "ERROR " + e; } const x = new XMLHttpRequest(); x.open("POST", "${server.base}/answer/${key}"); x.send(JSON.stringify({ v })); })()`;
      const answer = server.answer(key);
      const child = spawn("/usr/bin/osascript", ["-l", "JavaScript", new URL("webkit.js", import.meta.url).pathname, url, js], { env: env(home), stdio: ["ignore", "ignore", "inherit"] });
      const out = new Promise((_, no) => child.on("exit", () => setTimeout(() => no(new Error("webkit stopped without an answer")), 500)));
      const r = await Promise.race([answer, out]);
      out.catch(() => {}); child.kill();
      return r.v;
    },
    shot: async () => {},
    stop: async () => gone(home),
  };
}
