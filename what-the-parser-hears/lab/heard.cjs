// Reads one file with one JavaScript parser and prints what it heard, as JSON.
//   node heard.cjs <parser> <file>        (MODULES: where the packages are)
const fs = require("node:fs"), path = require("node:path");
const [which, file] = process.argv.slice(2);
const text = fs.readFileSync(file, "utf8");
const find = (p) => path.join(process.env.MODULES, p);
const version = (p) => JSON.parse(fs.readFileSync(path.join(find(p), "package.json"), "utf8")).version;
const say = (name, heard) => console.log(`${name}\t${JSON.stringify(heard, (k, v) => (typeof v === "bigint" ? `${v}n` : v))}`);
(async () => {
  if (which === "js-yaml") say(`js-yaml ${version(process.env.JS_YAML)}`, require(find(process.env.JS_YAML)).load(text));
  if (which === "yaml") say(`yaml ${version(process.env.YAML_JS)}`, require(find(process.env.YAML_JS)).parse(text));
  if (which === "json") say(`JSON.parse, Node ${process.versions.node}`, JSON.parse(text));
  if (which === "jsonc") { const e = []; const v = require(find(process.env.JSONC)).parse(text, e); say(`jsonc-parser ${version(process.env.JSONC)}${e.length ? `, ${e.length} complaints` : ""}`, v); }
  if (which === "smol-toml") say(`smol-toml ${version(process.env.SMOL)}`, (await import(path.join(find(process.env.SMOL), "dist/index.js"))).parse(text));
})().catch((e) => { console.error(`${e.name}: ${e.message}`); process.exit(1); });
