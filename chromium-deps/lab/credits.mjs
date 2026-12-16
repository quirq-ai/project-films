// How many outside projects does the Chrome on this Mac credit? It has a page for that:
// type chrome://credits in the address bar. This opens it in a throwaway profile, with no
// network, counts the entries, and closes only the program it started.
//
//   node credits.mjs <path to Chrome> <scratch folder>
import puppeteer from "puppeteer-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const [exe, dir] = process.argv.slice(2);
const profile = path.join(path.resolve(dir), "profile-" + process.pid);
fs.mkdirSync(path.join(dir, "home"), { recursive: true });
const b = await puppeteer.launch({ executablePath: exe, headless: true, userDataDir: profile, env: { ...process.env, HOME: path.resolve(dir, "home") },
  args: ["--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--use-mock-keychain", "--password-store=basic", "--host-resolver-rules=MAP * ~NOTFOUND"] });
const version = await b.version();
const p = await b.newPage();
await p.goto("chrome://credits", { waitUntil: "load", timeout: 120000 });
const names = await p.evaluate(() => [...document.querySelectorAll(".product .title")].map((x) => x.textContent.trim()));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 4000))]);
try { execFileSync("/usr/bin/pkill", ["-f", profile]); } catch {} // a helper that stayed behind; the path is this run's own
fs.rmSync(profile, { recursive: true, force: true });
console.log(`${version} on this Mac, chrome://credits: ${names.length} entries, ${new Set(names).size} different names`);
console.log("among them:", names.filter((x) => /^(PDFium|V8 JavaScript Engine|Skia|ffmpeg|WebRTC|sqlite|harfbuzz|ANGLE)$/i.test(x)).join(", "));
process.exit(0);
