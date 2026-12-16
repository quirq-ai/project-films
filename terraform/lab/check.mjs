// The Terraform film's source check. It does NOT run Terraform: there is none on this Mac and
// nothing may be installed. It reads the public source at fixed tags, plus four public pages,
// and prints the lines the film relies on, frame by frame. No login, no keys.
//
//   node lab/check.mjs > lab/out.txt
//
// A line that is not found prints MISSING and the script ends with code 1.

const TF = "hashicorp/terraform@v1.17.3"; // newest release on 16 Dec 2026
const READ = "hashicorp/terraform@v1.17.0"; // the release the articles read and measured
const AWS = "hashicorp/terraform-provider-aws@v6.75.0";
const RANDOM = "hashicorp/terraform-provider-random@v3.9.1";
const PLUGIN = "hashicorp/go-plugin@v1.8.0";
const TOFU = "opentofu/opentofu@v1.13.11";
const DOCS = "https://developer.hashicorp.com/terraform/";

const headers = { "user-agent": "source-reader" };
const cache = new Map();
async function get(url) {
  if (!cache.has(url)) {
    const r = await fetch(url, { headers });
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    cache.set(url, await r.text());
  }
  return cache.get(url);
}
const raw = (repo, file) => get(`https://raw.githubusercontent.com/${repo.replace("@", "/")}/${file}`);
const entities = { "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&amp;": "&", "&lt;": "<", "&gt;": ">" };
const pageText = (html) =>
  html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&(quot|#x27|#39|amp|lt|gt);/g, (m) => entities[m]).replace(/\s+/g, " ");

let missing = 0;
const say = (s = "") => console.log(s);
const frame = (id, claim) => say(`\n=== ${id}. ${claim}`);

// Source lines that match, with their numbers. `n` is how many lines to print from each match.
async function code(repo, file, re, n = 1) {
  const lines = (await raw(repo, file)).split("\n");
  const i = lines.findIndex((l) => re.test(l));
  if (i < 0) { missing++; return say(`MISSING  ${repo} ${file} ${re}`); }
  say(`${repo} ${file}:${i + 1}`);
  for (let k = i; k < i + n; k++) say(`    ${lines[k].replace(/\t/g, "  ")}`);
}
async function page(url, re) {
  const m = pageText(await get(url)).match(re);
  if (!m) { missing++; return say(`MISSING  ${url} ${re}`); }
  say(url);
  say(`    ${m[0].trim()}`);
}

say(`source check, ${new Date().toISOString().slice(0, 10)}. Nothing here is a run of Terraform.`);
say(`read at: ${[TF, AWS, RANDOM, PLUGIN, TOFU].join(", ")}`);

frame("01", "The plan's last line, and a plan builds nothing");
await code(TF, "internal/command/jsonformat/plan.go", /%d to add, %d to change, %d to destroy/);
await page(`${DOCS}cli/commands/plan`, /The plan command alone does not actually carry out the proposed changes/);

frame("04", "The order of the blocks does not matter");
await page(`${DOCS}language`, /The ordering of blocks and the files they are organized into are generally not significant/);

frame("05", "A mention becomes an arrow");
await code(TF, "internal/terraform/transform_reference.go", /^\/\/ ReferenceTransformer is/, 3);
await page(`${DOCS}language/meta-arguments/depends_on`, /Use the depends_on meta-argument to handle hidden resource or module dependencies that Terraform cannot automatically infer/);

frame("06", "The map is the order, and what can start together does");
await code(TF, "internal/dag/walk.go", /A vertex will only be walked when/, 2);
await code(TF, "internal/command/arguments/extended.go", /const DefaultParallelism/);

frame("08", "Terraform keeps the block it cannot read, and the provider is another program");
await code(TF, "internal/configs/resource.go", /content, remain, moreDiags := block\.Body\.PartialContent\(ResourceBlockSchema\)/, 3);
await code(PLUGIN, "server.go", /This binary is a plugin/, 3);
await page(`${DOCS}plugin/how-terraform-works`, /They are executed as a separate process and communicate with the main Terraform binary over an RPC interface/);
const count = async (tier) => JSON.parse(await get(`https://registry.terraform.io/v2/providers?page%5Bsize%5D=1${tier ? `&filter%5Btier%5D=${tier}` : ""}`)).meta.pagination["total-count"];
say(`registry.terraform.io/v2/providers, counted today: ${await count()} in all, ${await count("official")} official, ${await count("partner")} partner, ${await count("community")} community`);

frame("09", "Three questions, by their names in the plugin protocol");
for (const rpc of ["GetProviderSchema", "ValidateResourceConfig", "PlanResourceChange"]) await code(TF, "docs/plugin-protocol/tfplugin6.proto", new RegExp(`rpc ${rpc}\\b`));

frame("10", "Nothing on record: create");
await code(TF, "internal/terraform/node_resource_abstract_instance.go", /^\tcase priorVal\.IsNull\(\):/, 2);

frame("11", "The gaps: one value unknown, one hidden. Hidden is checked first");
await code(TF, "internal/command/jsonformat/computed/renderers/unknown.go", /\(known after apply\)/);
await code(TF, "internal/command/jsonformat/computed/renderers/sensitive.go", /\(sensitive value\)/);
await code(TF, "internal/command/jsonformat/differ/attribute.go", /if sensitive, ok := checkForSensitiveType/, 7);
await code(AWS, "internal/service/rds/instance.go", /names\.AttrPassword: \{/, 4);
await code(AWS, "internal/service/rds/instance.go", /names\.AttrAddress: \{/, 3);

frame("12", "What apply asks you");
await code(TF, "internal/backend/local/backend_apply.go", /query = "Do you want to perform these actions\?"/, 4);
await code(TF, "internal/command/views/hook_ui.go", /operation = "Creating\.\.\."/);

frame("13", "Apply plans each block again, and refuses a different answer");
await code(TF, "internal/terraform/node_resource_apply_instance.go", /Make a new diff, in case we've learned new values/, 3);
await code(TF, "docs/resource-instance-change-lifecycle.md", /is actually called twice per run/);
await code(TF, "docs/resource-instance-change-lifecycle.md", /Any attribute that had a known value in the \*\*Initial Planned State/, 6);
await code(TF, "internal/terraform/node_resource_apply_instance.go", /"Provider produced inconsistent final plan"/);

frame("15", "One file, by default in your folder");
await code(TF, "internal/backend/local/backend.go", /DefaultStateFilename\s+=/);
await code(TF, "internal/command/views/apply.go", /Apply complete! Resources: %d added, %d changed/);
await code(TF, "internal/states/statefile/version4.go", /^type stateV4 struct/, 9);

frame("16", "Same words, different answer");
await code(TF, "internal/command/jsonformat/plan.go", /Your infrastructure matches the configuration/);
await page(`${DOCS}cli/commands/plan`, /Reads the current state of any already-existing remote objects to make sure that the Terraform state is up-to-date/);

frame("17", "Every value is kept, the password too: where it is made and where it is used");
await code(TF, "internal/states/statefile/version4.go", /AttributesRaw\s+json\.RawMessage/);
await code(TF, "internal/states/statefile/version4.go", /^\tDependencies \[\]string/);
await page(`${DOCS}tutorials/configuration-language/sensitive-variables`, /Terraform needs to store these values in your state so that it can tell if you have changed them since the last time you applied your configuration/);
await code(AWS, "website/docs/r/db_instance.html.markdown", /stored in the raw state as plain-text/);
await code(RANDOM, "docs/resources/password.md", /^- `result` \(String, Sensitive\)/);

frame("18", "Passed along, not kept. And the fork that can encrypt the file");
await code(AWS, "internal/service/rds/instance.go", /"password_wo": \{/, 4);
await page(`${DOCS}language/manage-sensitive-data`, /the aws provider uses the password_wo value to create the database instance, and then Terraform discards that value without storing it in the plan or state file/);
// The provider marks password_wo sensitive, yet the plan prints "(write-only attribute)": the
// printer is handed the whole block's change, and a block as a whole is never sensitive. The
// articles measured the same words.
await code(TF, "internal/command/jsonformat/differ/block.go", /computeDiffForWriteOnlyAttribute\(change, current\)/);
await code(TF, "internal/command/jsonformat/computed/renderers/write_only.go", /"\(write-only attribute\)/);
await code(TOFU, "website/docs/language/state/encryption.mdx", /^OpenTofu supports encrypting state and plan files at rest/);

say("\n=== The articles read v1.17.0. Are the files above the same in v1.17.3?");
for (const f of [
  "internal/command/jsonformat/plan.go", "internal/terraform/transform_reference.go", "internal/dag/walk.go",
  "internal/command/arguments/extended.go", "internal/configs/resource.go", "docs/plugin-protocol/tfplugin6.proto",
  "internal/terraform/node_resource_abstract_instance.go", "internal/command/jsonformat/computed/renderers/unknown.go",
  "internal/command/jsonformat/computed/renderers/sensitive.go", "internal/command/jsonformat/differ/attribute.go",
  "internal/backend/local/backend_apply.go", "internal/terraform/node_resource_apply_instance.go",
  "docs/resource-instance-change-lifecycle.md", "internal/backend/local/backend.go", "internal/states/statefile/version4.go",
  "internal/command/jsonformat/computed/renderers/write_only.go", "internal/command/jsonformat/differ/block.go",
  // the three provider starts of frame 09: read the schemas, validate, plan
  "internal/schemarepo/loadschemas/load.go", "internal/backend/local/backend_local.go", "internal/terraform/context_validate.go",
  "internal/terraform/context_plan.go",
]) say(`    ${(await raw(TF, f)) === (await raw(READ, f)) ? "same   " : "CHANGED"}  ${f}`);

say(missing ? `\n${missing} MISSING` : "\nall found");
process.exitCode = missing ? 1 : 0;
