# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/terraform/). The articles read Terraform v1.17.0 (018a99c83c5d, 21 Oct 2026) and
measured it on 23 Oct 2026, on a two-core Linux machine. The newest release on the day is
v1.17.3 (2 Dec 2026), so each claim was also checked there: the 21 source files the film leans
on are the same, byte for byte, in both. The AWS provider was read at v6.75.0, the random
provider at v3.9.1, OpenTofu at v1.13.11, all the newest on the day.

There is no Terraform on this Mac, and nothing may be installed, downloaded or built, so
**nothing in this film is a run of ours**. `lab/check.mjs` reads the public source and prints
every line the film relies on, with its number; `lab/out.txt` is its output. `lab/shop.tf` is the
example, made up for the film.

## The thesis

Article hub (terraform/index.html): "Terraform is a compiler whose intermediate representation is
a dependency graph and whose back end is somebody else's process." The film says it as: your
words say what needs what, other programs say what to do, and one file says what is already
there.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | `Plan: 3 to add, 0 to change, 0 to destroy.` and nothing is built | command/jsonformat/plan.go:254. The plan command's page: it "does not actually carry out the proposed changes" |
| 02 | Terraform builds things in the cloud from a text file | the language page: the file describes the goal, not the steps. It manages more than clouds, which the line does not deny |
| 04 | The file gives no order, and shuffling the blocks changes nothing | the language page: the order of blocks is "generally not significant". HashiCorp's dependencies tutorial says it flatly: the order in the file "has no effect on the order in which Terraform creates or destroys them" |
| 05 | One mention, one arrow: the database needs the password first | terraform/transform_reference.go:119-121 and :123 (ReferenceTransformer). The arrow points from the block that needs to the block it needs, and `terraform graph` prints it that way (command/graph.go:306) |
| 05 | Screen: `depends_on` adds an arrow by hand | the depends_on page: for dependencies Terraform "cannot automatically infer" |
| 06 | The map is the order; what needs nothing can start together | dag/walk.go:18-19. At most ten at a time unless you say otherwise: command/arguments/extended.go:21. HashiCorp's tutorial shows the same shape run for real: three to add, two created at once, the third after the one it names |
| 06 | Screen: Terraform calls it a graph | `terraform graph` prints it; internal/dag |
| 08 | Terraform has no idea what a database is | configs/resource.go:136-138: it reads the few settings it owns (ResourceBlockSchema) and keeps the rest of the block unread until the provider says what the fields are. Its own built-in pieces, such as terraform_data, are the exception |
| 08 | It starts another program, a provider | "executed as a separate process", plugin/how-terraform-works. Run by hand it says it is a plugin and stops: go-plugin server.go:261-263, seen by the article with the random provider |
| 08 | Anyone can write one | the registry's own page. Counted on 16 Dec 2026 with the registry's public API: 8,019 providers, 34 official, 396 partner, 7,572 community. The article counted 7,536 on 23 Oct 2026 |
| 09 | Three questions: what can you make, is this written right, what would you do | docs/plugin-protocol/tfplugin6.proto:362, 364, 380: GetProviderSchema, ValidateResourceConfig, PlanResourceChange |
| 09 | One plan started its provider three times | **measured for the article**, Oct 2026: a traced plan of one random resource, three starts one after another, to read the schema, to validate, to plan (engine-and-providers, "A process per configuration, per walk"). The code behind it is unchanged: schemarepo/loadschemas/load.go, backend/local/backend_local.go:143, context_validate.go, context_plan.go. One start each is for one set of provider settings; a second set adds two more |
| 10 | Nothing on record means new | terraform/node_resource_abstract_instance.go:3066-3067: no earlier value, so Create. The provider proposes the values; Terraform itself picks the action |
| 11 | The address is `(known after apply)`, the password `(sensitive value)` | renderers/unknown.go:35 and sensitive.go:31. The hidden check comes first (differ/attribute.go:75-81), so a value that is both hidden and unknown prints as hidden. In the AWS provider `password` is Sensitive and `address` is Computed: rds/instance.go:509 and :99. `random_password.result` is Sensitive too |
| 12 | Say yes, and it builds in the order of the map | backend/local/backend_apply.go:172-175, the question and "Only 'yes' will be accepted to approve." The order is dag/walk.go again |
| 12 | Screen: `Creating...` beside what is being built | command/views/hook_ui.go:111, the word Terraform prints while a provider works. "made" beside it is ours |
| 13 | It asks about the database again, and refuses a different answer | terraform/node_resource_apply_instance.go:232-234 ("in case we've learned new values") and :446, the error "Provider produced inconsistent final plan". docs/resource-instance-change-lifecycle.md:160: the plan question is asked twice per run. Work that does not need the database goes on, so the voice says "refuses to build", not "stops" |
| 13 | Screen: "Gaps may be filled. Nothing else may change." | docs/resource-instance-change-lifecycle.md: a value known in the first plan must be the same in the final one; an unknown one may be filled or stay unknown. `address` stays unknown until the database exists. The `"postgres"` sheet is an invented case and is headed "if it were another answer" |
| 15 | It writes down what it made, in one file | backend/local/backend.go:31: `terraform.tfstate`, in your folder unless you say otherwise. states/statefile/version4.go:668: one JSON document. Teams keep the same document on a server |
| 15 | Without it the next plan says three to add again | the same line as frame 10: no earlier value, so Create. HashiCorp's "Purpose of Terraform State": state is required, to tie a block to the real thing |
| 16 | Same words, and now: `No changes. Your infrastructure matches the configuration.` | command/jsonformat/plan.go:152. The plan also looks at the real things first, through the provider: the plan command's page |
| 17 | To notice a change it has to keep every value | HashiCorp's sensitive-variables tutorial says it in these terms: it stores the values "so that it can tell if you have changed them". version4.go:710: each thing's attributes are written whole |
| 17 | The password is in the file, in plain text, sixteen characters | **measured for the article**, Oct 2026: a lab's state file held `"value": "xdcJMevxyoflqcL6"` next to `"sensitive": true` (state-and-features, "The v4 file") |
| 17 | Twice | from the provider's own pages, **not from a run**: `password` on the database "will be stored in the raw state as plain-text" (aws db_instance page, line 27), and `result` on the random password is stored the same way (its page names the state file and offers the variant that avoids it). So: once where it is made, once where it is used |
| 18 | The screen hides it, the file does not | the manage-sensitive-data page: hidden values are still stored in state and plan files, and anyone who can read the files can read them |
| 18 | Newer versions can pass a password along and keep no copy | `password_wo`, write-only, rds/instance.go:515. The manage-sensitive-data page: Terraform "discards that value". From Terraform 1.11, and only on fields a provider offers it for. The article planned such a database and searched the saved plan for the password: 0 matches |
| 18 | Screen: `password_wo_version`, you count the changes yourself | the same page. It is the proof of frame 17: what is not kept cannot be compared |
| 18 | Screen: OpenTofu, the open-source fork, can encrypt the file | OpenTofu's state encryption page at v1.13.11. Terraform cannot read such a file afterwards (three-clouds, "Door two") |
| 19 | A plan is not a promise | the plan command's page warns that the final effect can differ from an earlier plan |
| 19 | With a made-up login, one plan still said thirty-six to add | **measured for the article**, Oct 2026: `Plan: 36 to add, 0 to change, 0 to destroy. Actions: 1 to invoke.` for AWS, Google Cloud and Azure together (three-clouds, §06). The conditions must be on screen: made-up keys, and the providers' own login checks switched off. Left alone, the AWS provider checks your login and refuses |
| 19 | Screen: "The test switched the login checks off. By default, the AWS provider checks first." | the conditions of the run above, and the provider's `skip_credentials_validation` page. "Nothing was built": the article only planned |
| 20 | The three sources of a plan | frames 05 to 06, 08 to 10, 15 to 16 |

## Exact text for the screen

Label each of these EXAMPLE, FROM THE SOURCE. `...` marks a cut.

The file, shortened from lab/shop.tf (the real one needs a few more lines for the database):

```
resource "aws_db_instance" "shop" {
  engine   = "mysql"
  password = random_password.db.result
}

resource "aws_s3_bucket" "photos" {}

resource "random_password" "db" {
  length  = 16
  special = false
}
```

`terraform graph`, worked out by hand from command/graph.go:226-311 for these three blocks:

```
digraph G {
  rankdir = "RL";
  node [shape = rect, fontname = "sans-serif"];
  "aws_db_instance.shop" [label="aws_db_instance.shop"];
  "aws_s3_bucket.photos" [label="aws_s3_bucket.photos"];
  "random_password.db" [label="random_password.db"];
  "aws_db_instance.shop" -> "random_password.db";
}
```

The plan, the question, the second plan:

```
  # aws_db_instance.shop will be created
  + resource "aws_db_instance" "shop" {
      + address  = (known after apply)
      + engine   = "mysql"
      + password = (sensitive value)
      ...
Plan: 3 to add, 0 to change, 0 to destroy.

Do you want to perform these actions?
  Only 'yes' will be accepted to approve.

No changes. Your infrastructure matches the configuration.
```

terraform.tfstate, the two places and the arrow it keeps (shape from version4.go:697-722; things
are sorted by type and name, so the database comes first):

```
"type": "aws_db_instance", "name": "shop", ...
    "password": "xdcJMevxyoflqcL6",
  "dependencies": [ "random_password.db" ]

"type": "random_password", "name": "db", ...
    "result": "xdcJMevxyoflqcL6",
```

The write-only line, as the article measured it: `+ password_wo = (write-only attribute)`. The
provider marks the field sensitive, and the code has a second wording for that, but it is never
reached here: differ/block.go:123 hands the printer the whole block, not the field.

## Left out

- What happens when a step fails (only what needs it is skipped; nothing is rolled back), state
  locks, modules, workspaces, importing, moved blocks, destroying: each is a good minute of its
  own, and none of it happens to these three blocks.
- The plan file, the saved-plan check, serial and lineage: the film never saves a plan.
- The compiler picture (tokens, trees, templates) from part 1. The thesis is kept, the word is not.
- Process times (the article says they do not reproduce), provider sizes and memory.
- The licence change and the fork's story. OpenTofu appears once, small, in frame 18.
- "Other people's programs", the lead's words, is said as "other programs" plus "anyone can write
  one": the two providers in this file are HashiCorp's own.
- "No account": the article says no credentials, so the voice says "a made-up login".

## In the articles

- three-clouds §06, the last paragraph: "aws checks credentials only if asked to" reads the wrong
  way round. The provider checks by default, and `skip_credentials_validation` turns it off (its
  own page, and internal/conns/config.go:145-198 at v6.75.0). The table just above is right.
- Out of date since October, as dated counts are: the registry (7,536 then, 8,019 now); the newest
  releases (Terraform 1.17.3, OpenTofu 1.13.11, AWS provider 6.75.0).
- Nothing else used here was found wrong.

## Words the narrator must say right

All plain words; the hearing check is clean with no respellings. On screen only, never spoken:
`aws_db_instance`, `terraform.tfstate`, `password_wo`, `depends_on`, OpenTofu.
