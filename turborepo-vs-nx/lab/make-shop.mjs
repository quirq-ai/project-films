// The example: an online shop made of twelve parts, each its own npm package. Made-up code, a
// line or two per part. The tax is one number in one part, and it reaches six of the twelve.
// A lamp that costs 100 before tax is 120 at 20 percent and 121 at 21.
//
//   node make-shop.mjs <folder>        writes the parts, with no build tool in sight
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

/** part: [the parts it uses, its code] */
export const PARTS = {
  tax: [[], "export const TAX = 20;"],
  money: [[], "export function money(cents) { return (cents / 100).toFixed(2); }"],
  colors: [[], 'export const GREEN = "green";'],
  dates: [[], "export function addDays(day, days) { return day + days; }"],

  price: [["tax", "money"], "export function price(cents) { return money((cents * (100 + TAX)) / 100); }"],
  button: [["colors"], 'export function button(label) { return "[" + label + ", " + GREEN + "]"; }'],
  calendar: [["colors", "dates"], 'export function calendar(day) { return GREEN + " day " + addDays(day, 2); }'],

  product: [["price", "button"], 'export function product() { return "lamp " + price(10000) + " " + button("add"); }'],
  cart: [["price", "button"], 'export function cart() { return "to pay " + price(10000) + " " + button("pay"); }'],
  receipt: [["price", "dates"], 'export function receipt() { return "paid " + price(10000) + " on day " + addDays(1, 0); }'],
  delivery: [["calendar", "button"], 'export function delivery() { return "arrives " + calendar(1) + " " + button("track"); }'],

  shop: [["product", "cart", "receipt", "delivery"], "export function shop() { return [product(), cart(), receipt(), delivery()]; }"],
};

/** What each part offers the others, so the import lines can be written from the list above. */
const OFFERS = { tax: "TAX", money: "money", colors: "GREEN", dates: "addDays" };
const offer = (p) => OFFERS[p] ?? p;

/** A part's package.json: its name, how to build it, and the list of parts it says it uses. */
export const listOf = (part, uses) =>
  JSON.stringify(
    {
      name: `@shop/${part}`,
      version: "1.0.0",
      private: true,
      main: "dist/index.js",
      scripts: { build: "node ../../tools/build.mjs" },
      dependencies: Object.fromEntries(uses.map((u) => [`@shop/${u}`, "*"])),
    },
    null,
    2,
  ) + "\n";

export function makeShop(dir) {
  for (const [part, [uses, code]] of Object.entries(PARTS)) {
    const at = join(dir, "packages", part);
    mkdirSync(join(at, "src"), { recursive: true });
    writeFileSync(join(at, "package.json"), listOf(part, uses));
    writeFileSync(join(at, "src/index.js"), uses.map((u) => `import { ${offer(u)} } from "@shop/${u}";\n`).join("") + code + "\n");
  }
  mkdirSync(join(dir, "tools"), { recursive: true });
  copyFileSync(join(here, "build.mjs"), join(dir, "tools/build.mjs"));
  writeFileSync(join(dir, ".gitignore"), "node_modules\ndist\n.turbo\n.nx\nbuilt.log\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) makeShop(process.argv[2]);
