// Sets up one film folder from the explainer-film skill's template:
//
//   node scripts/new-film.mjs <id>
//
// Copies the template into <id>/ (never over an existing folder), switches it to the paper
// look, names the HUD line and the delivered files after the project, installs the engine,
// and shallow-clones the project's repo (read only, gitignored) into <id>/.src/<repo>.
// The writings films share one clone, .sources/writings, linked as <id>/.src/writings.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEMPLATE = path.resolve(root, "../quirq/agent-skills/skills/explainer-film/template");
const id = process.argv[2];
const { projects } = JSON.parse(fs.readFileSync(path.join(root, "projects.json"), "utf8"));
const p = projects.find((x) => x.id === id);
if (!p) {
  console.error(`usage: node scripts/new-film.mjs <id>\nids: ${projects.map((x) => x.id).join(" ")}`);
  process.exit(1);
}
const dir = path.join(root, id);
if (fs.existsSync(dir)) {
  console.error(`${dir} exists; not touching it`);
  process.exit(1);
}
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opts });

run("rsync", ["-a", "--exclude", ".hyperframes", "--exclude", "node_modules", "--exclude", "renders", "--exclude", "previews", TEMPLATE + "/", dir + "/"]);

const filmFile = path.join(dir, "src/film.mjs");
let film = fs.readFileSync(filmFile, "utf8");
const swap = (from, to) => {
  if (!film.includes(from)) throw new Error(`template changed: ${from} not found in src/film.mjs`);
  film = film.replace(from, to);
};
swap('export const THEME = "quirq";', 'export const THEME = "paper";');
const writings = p.cat === "Writings";
const hud = writings ? `WRITINGS · ${p.name.toUpperCase()}` : `${p.name.toUpperCase()} · FIELD GUIDE`;
swap('hud: "PRODUCT · FIELD GUIDE",', `hud: ${JSON.stringify(hud)},`);
swap('slug: "product-explainer",', `slug: ${JSON.stringify(`${id}-explainer`)},`);
fs.writeFileSync(filmFile, film);
// the light sweep of a chapter turn is painted on ::before, or the layout check takes it for a cover
const cssFile = path.join(dir, "src/film.css");
const css = fs.readFileSync(cssFile, "utf8");
const sweep = css.match(/#leak \{ opacity: 0; (background: linear-gradient\([^\n]*?\);) (mix-blend-mode[^}]*)\}/);
if (sweep) fs.writeFileSync(cssFile, css.replace(sweep[0], `#leak { opacity: 0; ${sweep[2]}}\n#leak::before { content: ""; position: absolute; inset: 0; ${sweep[1]} }`));
fs.appendFileSync(path.join(dir, ".gitignore"), ".src/\n");
// every writings film ends on the same row: read more on quirq.xyz, the repository, the writer
if (writings) fs.copyFileSync(path.join(root, "git/src/scenes/_close.mjs"), path.join(dir, "src/scenes/_close.mjs"));
fs.mkdirSync(path.join(root, "out", id), { recursive: true });

run("npm", ["ci", "--prefer-offline", "--no-audit", "--no-fund"], { cwd: dir });

if (p.repo) {
  const [repo, branch] = p.repo.split("#");
  const dest = path.join(writings ? path.join(root, ".sources") : path.join(dir, ".src"), repo.split("/")[1]);
  const extra = ["--depth", "1", "--single-branch", ...(branch ? ["--branch", branch] : [])];
  if (!fs.existsSync(dest)) run("gh", ["repo", "clone", repo, dest, "--", ...extra]);
  if (writings) {
    fs.mkdirSync(path.join(dir, ".src"), { recursive: true });
    fs.symlinkSync(path.relative(path.join(dir, ".src"), dest), path.join(dir, ".src", path.basename(dest)));
  }
  const head = execFileSync("git", ["-C", dest, "log", "-1", "--format=%H %cs"], { encoding: "utf8" }).trim();
  console.log(`source: ${repo}${branch ? `#${branch}` : ""} at ${head} in ${path.relative(root, dest)}`);
}
console.log(`ready: ${path.relative(root, dir)} (paper look, Bella). Deliver to out/${id}/.`);
