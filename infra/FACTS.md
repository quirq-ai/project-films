# quirq infra (qq): the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 (UTC; 11 Dec on this Mac's clock) against the shallow
clones in `.src/`, public data branches read without an account, the live sites, or a LOCAL
RUN on this Mac. Each fact names where it was checked. Times are UTC.

`gh` was used only for public, read-only API reads and clones. No account, token or key of
the requester was used by any tool the film ran; every LOCAL RUN used `env -i` with
`HOME` set to a scratch folder.

## Sources

Shallow clones (`gh repo clone quirq-ai/<name> .src/<name> -- --depth 1`), read only:

| Repo | Commit | Commit date |
| --- | --- | --- |
| infra-config | 36fdd2b566004b680712a2209be34edec99eddce | 2026-10-31 |
| gate | 766b94b54786b7821e3a14ac380508c0e021e3af | 2026-10-31 |
| test-pipelines | b26a369800ed9ac4d9d9041374736889a773e539 | 2026-10-21 |
| gardener | 8681a0562de4197aec801371ed18f9ab75686e0f | 2026-10-21 |
| perf | d2d594b6464ffbf0802f66f88265e916975c554c | 2026-10-21 |
| release | b3f6ee5622fa3dc60745fcd71c9a790501146147 | 2026-10-07 |
| installer | d7087aaa6f2fdf63fa7d01fcee45a698c90ad787 | 2026-10-21 |
| recipes | c72b0846bb54ffbbc596b48132c11d8b2fec96f2 | 2026-10-21 |
| remote-build | e0fb71cbb16f390e839e6868524da9345c8ac3a0 | 2026-10-21 |
| sync | 5b12be6458e99be4e9e7dff178574c003666a2aa | 2026-10-21 |
| rollers | 70972dfcd7504a95fc567376c79f4f8efc75892d | 2026-10-21 |
| toolchains | c401fb18fa87af18910349442f0846444a884143 | 2026-10-21 |
| qq | af16f390a8b88ed7f4aa2dd50f1b683d2bc8c749 | 2026-10-22 |
| setup | ef23f28700f61c499b024042676fd0c49a18a174 | 2026-11-01 |

Public data branches, cloned without an account into the scratch folder
(`git clone --depth 300 --branch <b> --single-branch https://github.com/quirq-ai/<repo>`):

| Branch | Head on 10 Dec 2026 | Holds |
| --- | --- | --- |
| gardener `tree-status` | cd0a606, 2026-12-10T00:54:36Z | `status/<repo>.json`, `groups/groups.json` |
| perf `perf-data` | 36a8e3f, 2026-12-07T23:00:49Z | `<repo>/<metric>.jsonl` |
| test-pipelines `results` | 7ebb29c, 2026-12-10T03:19:41Z | `runs/<bundle>/run.json, results.jsonl, verdict.json` |
| release `release-state` | f24e3f5, 2026-12-10T00:24:23Z | `channels.json`, `pointers/`, `canary/`, `reports/`, `ops/` |

release-state files were read with `curl -sS https://raw.githubusercontent.com/quirq-ai/release/refs/heads/release-state/<path>`.

## The thirteen

- The org's own list: `config/org.toml` in infra-config has 13 `[[infra_repo]]` entries
  (`grep -c '^\[\[infra_repo\]\]'` gives 13): qq, sync, recipes, infra-config,
  test-pipelines, gate, toolchains, remote-build, gardener, rollers, release, installer, perf
  (`.src/infra-config/config/org.toml:70` to `:178`).
- docs.quirq.dev says the same: "The 13 repos behind qq in four stages"
  (`docs/.src/docs/content/docs/infrastructure.mdx:3`, live page captured 10 Dec 2026
  20:25 UTC), and "Two more repos are not part of the 13" (`infrastructure.mdx:185`): setup
  and monitoring.
- The request listed 12 repos plus setup, with qq for context. The film follows the org's
  definition for "thirteen" (qq in, setup out) and shows setup as the tool that brings a
  machine in.

## The change the film follows: xo-space PR #304

All public; read with `gh api` (read only) on 10 Dec 2026 20:31 UTC.

| Step | Fact | Where checked |
| --- | --- | --- |
| PR opened | #304 "fix(openclaw): write openclaw.json through the CLI so the gateway starts again", 1 file, +152 / -251, head 41511eb, opened 2026-12-07T07:06:20Z | `gh api repos/quirq-ai/xo-space/pulls/304` |
| PR check | run 47769130376 "qq xo-space-presubmit", event `pull_request`, 07:06:23Z to 07:19:08Z, success | `gh api .../actions/runs/47769130376` |
| PR results | 4,380 results, all EXPECTED, `passed: true`, kind `presubmit`, base 1fa79245 | results branch `runs/qq-results-github_quirq-ai_xo-space_47769130376_1_xo-space-presubmit/verdict.json`, `run.json`, `wc -l results.jsonl` = 4380 |
| Main moved | 2fa1de4 "Install the agents the template lists at boot (#305)" landed 2026-12-07T08:37:37Z; it changed `tests/test_runtime_lifecycle.py` and `tests/test_runtime_surfaces.py` | `gh api repos/quirq-ai/xo-space/commits/2fa1de4...` |
| Queue check | run 47785625759, same workflow, event `merge_group`, head 1d90251, queued 09:00:04Z, 09:00:25Z to 09:13:20Z, success | `gh api .../actions/runs/47785625759`; `run.json` `queued_at` |
| Queue results | 4,383 results, all EXPECTED, `passed: true`, kind `gate`, commit 1d90251, base 2fa1de4 | results branch bundle `..._47785625759_1_xo-space-presubmit` |
| Three new tests | the queue run has 3 test ids the PR run lacks, all from #305's two files: `test_boot_installs_the_rest_of_the_templates_list_in_the_background`, `test_no_list_or_an_unreadable_one_lists_nothing`, `test_the_listed_agents_follow_the_named_one_before_they_are_installed` | set difference of `test_id` over both `results.jsonl` files (python, scratch) |
| Merged | 2026-12-07T09:13:53Z as 1d902511201b73f0a1dcd87587945c182107abe3 (the commit the queue tested) | `gh api .../pulls/304` `merged_at`, `merge_commit_sha` |
| Post-submit | run 47787838983 "xo-space-postsubmit 1d90251...", event `push`, 09:13:55Z to 09:27:59Z, success; 4,383 EXPECTED, kind `postsubmit` | `gh api .../actions/runs/47787838983`; results bundle `..._47787838983_1_xo-space-postsubmit` |
| Gardener | `tree-status` commit f81ffde at 2026-12-07T09:30:22Z: `status/xo-space.json` state `open`, head and green 1d902511201b, `xo-space-postsubmit` green; at 09:16:47Z green was still 2fa1de4 with 1d90251 pending | `git show f81ffde:status/xo-space.json`, `git show e224973:status/xo-space.json` |
| Coverage | 36 commits checked since d70c48a; 1 missing: 9397fd6 xo-space-postsubmit | same file, `coverage` |
| lkgr | `pointers/xo-space/lkgr.json`: commit 1d90251, generation 21, op a4e86a97e554cb6cae2260743864cabc, updated 2026-12-07T16:15:28Z (previous: 1fa7924, generation 20) | release-state raw file |
| perf | `xo-space/xo-space-server-start.jsonl` record for 1d90251: target `server`, measure startup on `/health`, 5 samples, p50 2.0642 s, recorded 2026-12-07T23:00:36Z, runner ubuntu-24.04 x86_64, toolchains python 3.14.8, status ok | perf-data branch |
| Canary | `canary/xo-space/runs/2026-12-08.json`: outcome `shipped`, previous 1fa7924, run 47976786856, finished 2026-12-08T03:41:44Z | release-state raw file |
| Canary stages | build 19.8 s (sha256:5c27f946...); verify 855.2 s "full test suites passed"; fuzz-smoke 839.5 s "property tests passed with 1000 examples, seed 2412379154"; deploy-probe 20.2 s "1 probe path(s) passed on 1 deployment(s)"; promote "channels/canary -> 1d902511201b (pushed)" | same file, `stages` |
| Operation recorded | release-state commit 76ff820 at 2026-12-08T03:41:44Z "record promote xo-space channels/canary -> 1d902511201b (b34be05f2c60)": adds `ops/b34be05f2c6001b1e758ea39325b1ccc.json` (kind `promote`, reason "daily canary 2026-12-08", from 1fa7924 to 1d90251) and sets the pointer's `pending` to that key while it still names 1fa7924, generation 14. Then 3e1bfc3 (next row) moves the pointer, clears `pending` and marks the op `applied`. | `gh api repos/quirq-ai/release/commits/76ff820` and `/3e1bfc3` (files changed); `pointers/xo-space/channels/canary.json` at 76ff820 |
| Promote record | release-state commit 3e1bfc3 at 2026-12-08T03:41:47Z: "promote xo-space channels/canary 1fa79245b9af -> 1d902511201b (b34be05f2c60)" | `gh api "repos/quirq-ai/release/commits?sha=release-state&path=channels.json"` |
| Pointer | `pointers/xo-space/channels/canary.json`: commit 1d90251, digest sha256:5c27f946915a0bd5a5615e9e4e1f4466c78e18c353765b25b105d32e793cc787, generation 15, op b34be05f2c6001b1e758ea39325b1ccc, updated 2026-12-08T03:41:44Z; previous generation 14 was 1fa7924 (2026-12-05T08:04:40Z) | release-state raw file |
| Daily report | `reports/2026-12-08.md`: "1 shipped, 0 held, 1 no-op." | release-state raw file |
| Live dashboard | monitoring.quirq.dev/release on 10 Dec 2026 20:25 UTC: xo-space canary green, "1d90251 gen 15", "2 d ago"; 14-day strip 2026-11-27 to 2026-12-10 shows shipped on 11-30, 12-05, 12-08 | capture `assets/captures/monitoring-release@2x.png` |

### The running counter (minutes since PR #304 opened, 07:06:20Z)

| Moment | Time (UTC) | Minutes |
| --- | --- | --- |
| LOCAL RUN `qqinstall resolve` | 2026-12-10 20:24:00 | 5,117.7 → 5,118 |
| PR opened | 2026-12-07 07:06:20 | 0 |
| PR check finished | 07:19:05 (`run.json`) | 12.75 → 13 |
| Main moved (#305 landed) | 08:37:37 | 91.3 → 91 |
| Merged | 09:13:53 | 127.55 → 128 |
| Post-submit finished | 09:27:56 (`run.json`) | 141.6 → 142 |
| Gardener green | 09:30:22 | 144.0 → 144 |
| lkgr moved | 16:15:28 | 549.1 → 549 |
| perf record | 23:00:36 | 954.3 → 954 |
| Canary promoted | 2026-12-08 03:41:44 | 1,235.4 → 1,235 |
| LOCAL RUN `qqinstall checkout` | 2026-12-10 20:31:25 | 5,125.1 → 5,125 |

## LOCAL RUNs on this Mac (10 Dec 2026)

Each ran the repo's own code from `git archive HEAD` copies in the scratch folder, with
`env -i HOME=<scratch>/home PATH=<scratch>/bin:/usr/bin:/bin:/opt/homebrew/bin
GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0`. `qqinstall` is a wrapper that runs
`qqinstall.cli:main` from the installer copy (d7087aa) with Python 3.13; it has no
dependencies (`.src/installer/pyproject.toml:9`).

1. 20:24:00Z, `qqinstall resolve --repo xo-space --channel canary`, exit 0:
   `xo-space canary: commit 1d902511201b73f0a1dcd87587945c182107abe3 digest sha256:5c27f946915a0bd5a5615e9e4e1f4466c78e18c353765b25b105d32e793cc787 (generation 15)`
   (one line; the film soft-wraps it).
2. 20:31:25Z to 20:31:42Z, in an empty scratch folder, `R=https://github.com/quirq-ai/xo-space.git`:
   - `qqinstall checkout --repo xo-space --channel canary --remote $R --dest xo-space`, exit 0:
     `ok: xo-space is xo-space canary at 1d902511201b (generation 15)`
   - `qqinstall verify --repo xo-space --channel canary --checkout xo-space`, exit 0:
     `ok: xo-space is xo-space canary at 1d902511201b (generation 15)`
   - `qqinstall checkout --repo xo-space --channel canary --remote $R --dest xo-space --at cbb7eb2ea35f4800b5ef30d486f16ce73e7f4a8a`
     (release-state commit cbb7eb2, whose `channels.json` names generation 14), exit 2:
     `error: xo-space canary manifest is generation 14, older than generation 15 already installed in xo-space; refusing to go back`
   - The checkout's git config afterwards: `qqinstall.xo-space/canary.generation 15`.
3. About 20:26Z, setup (ef23f28): `node cli/bin.mjs --no-browser --port 47613` from the scratch
   copy, with a PATH holding only node, git and python3 (no `gh`, so no GitHub login can be
   used). It printed "qq-setup 0.1.0: sets up quirq infra (qq) for a GitHub org, or installs
   qq and xo on this machine.", one FAIL line for the missing `gh`, "The form opens for this
   machine only (install, update or remove qq and xo).", and a one-time link
   `http://127.0.0.1:47613/#key=...` (the key is not shown in the film). Captured with
   `node scripts/capture.mjs` at 20:26:21Z, then the server (pid 97223, started by this run)
   was stopped with `kill`. Nothing was installed: the form starts at "Don't install" and
   runs nothing until Run is pressed.

## What each repo does (as shown in the film)

- **infra-config** generates every repo's workflows from its config. xo-space's
  `.github/workflows/qq-xo-space-presubmit.yml` at 1d90251 starts: "GENERATED by qqcfg
  (tools/qqcfg.py generate) from quirq-ai/infra-config. Do not edit by hand." / "Source:
  config/pipelines.toml builder "xo-space-presubmit". The job name is the required check." /
  "qq-digest: sha256:c5669804721bea225ec7560c9c8ace326e219e4b30e284863086d3f6b995f59d"
  (`gh api repos/quirq-ai/xo-space/contents/.github/workflows/qq-xo-space-presubmit.yml?ref=1d90251`,
  lines 1 to 3); it runs on `pull_request` and `merge_group` (lines 5 to 8) and checks that no
  `qq-*.yml` was edited by hand (lines 24 to 37). The builder entry: name
  "xo-space-presubmit", triggers ["change", "queue"], kinds ["python-service", "pytest"],
  pool "untrusted", `blocking = true  # a required check in the landing gate`,
  `generate = true` (`.src/infra-config/config/pipelines.toml:40` to `:50`).
- **gate** computes the required checks: every blocking builder is a required check named
  after it, and each must run on the change and on the exact merge result
  (`.src/gate/README.md:31` to `:35`). "Today: `xo-space` requires `xo-space-presubmit`"
  (`.src/gate/README.md:51`). The merge queue "verifies the exact merge result before it
  reaches `main`" (`.src/gate/README.md:5` to `:6`).
- **test-pipelines** stores results: the sink action keeps `run.json`, `results.jsonl` and
  `verdict.json`; the kind comes from the event (`merge_group` is `gate`, `pull_request` is
  `presubmit`, a push is `postsubmit`); "A job with no reports still stores a run, marked as
  having no results and failing, because a missing signal is not a pass"
  (`.src/test-pipelines/README.md:44` to `:49`); "What the sink publishes is permanent", and the
  `results` branch is write-once (`.src/test-pipelines/README.md:53` to `:54`): the narrator's
  "kept the results permanently". xo-space's workflows call
  `quirq-ai/test-pipelines/sink` ("qq result sink", presubmit lines 51 to 56).
- **gardener** publishes tree status every 5 minutes to its `tree-status` branch
  (`.src/gardener/README.md:67` to `:69`); a missing or cancelled result "is a hole a
  culprit can hide in" (`:47`); "Today it reports only" (`:7`).
- **perf** "records performance on every post-submit commit" (`.src/perf/README.md:3` to
  `:4`); "v0 only records numbers; it does not alert or bisect" (`:6` to `:7`); every number
  stored raw with its unit and runner type (`:11`).
- **release**: "`lkgr` is the newest main commit whose required post-submit builders are all
  green" (`.src/release/README.md:29`); a channel is a pointer to a commit and an artifact
  digest, moved only by the executor, "recording an operation key before it does" (`:4` to
  `:5`); the canary stages select, build, verify, fuzz smoke (property tests with 1,000
  examples), deploy and probe, promote (`:139` to `:145`).
- **recipes**: the canary's build stage runs "every target through its adapter (recipes,
  pinned); the artifact digest names the build actions and their outputs"
  (`.src/release/README.md:141`; `.src/release/src/qqrelease/canary.py:7` to `:8`).
  "Product CI does not run them yet" (`.src/recipes/README.md:22` to `:23`).
- **remote-build**: an action is a command, an input root digest and a platform; its cache
  is keyed by the action digest (`.src/remote-build/README.md:7`, `:16`). "Nothing outside
  this repo calls it yet" (`:74`).
- **installer**: `checkout` detaches the checkout at the manifest's commit by its id and
  verifies it (`.src/installer/README.md:42`); it records the generation and refuses a lower
  one (`:53` to `:55`). Shown by the LOCAL RUN above.
- **toolchains**: builds and publishes toolchains as OCI artifacts on
  `ghcr.io/quirq-ai/toolchains/<name>`, addressed by digest (`.src/toolchains/README.md:4`,
  `:13`); CPython 3.14.8 (`.src/toolchains/promoted.toml:17`). xo-space pins it:
  `[toolchains.python] version = "3.14.8"`, source
  `oci://ghcr.io/quirq-ai/toolchains/python@sha256:32c0b762...`, with the comment "Rollers
  move this pin; never edit it by hand." (xo-space `infra/repo.toml` at 1d90251, lines 9 to 14).
- **sync** owns `infra/repo.toml` and is its only parser (`.src/sync/README.md:3`, `:61`);
  the xo-space manifest says "owned by quirq-ai/sync" (line 1).
- **rollers** reads the digests toolchains promoted and edits the manifest only through
  `qqsync` (`.src/rollers/README.md:15`, `:96`); its rotation runs weekly (`:126`), and
  "Auto-merge (`--auto-merge`) stays off ... so for now a roll stops at an open PR" (`:130` to
  `:131`). The last weekly run, 47903531716 (schedule, 2026-12-07T19:47:56Z, with the bot
  token, so not a dry run), printed `innernet: toolchain pins are current` and
  `xo-space: toolchain pins are current` (`gh run view 47903531716 --repo quirq-ai/rollers --log`,
  public, read 11 Dec). No `qq-roll/toolchains` pull request exists in xo-space or innernet
  (`gh pr list --head qq-roll/toolchains --state all`, empty): no toolchain roll has opened yet.
  The film says what rollers does, shows that record, and claims no roll. The docs say "nothing
  lands on its own. Every roll stops at an open pull request" (`docs/.src/docs/content/docs/infrastructure.mdx:144`). PR #304's
  checks included rollers' `qq-roll-land`, skipped (it was not a roll).
- **qq** is the command line: "It fetches toolchains, builds and tests through recipes, runs
  commands, and sends changes through the gate" (`infrastructure.mdx:41` to `:42`, live);
  every repo pins the qq version it runs (`.src/qq/README.md:3` to `:5`; xo-space
  `infra/repo.toml` `[qq] version = "0.1.0"`). F13's qq card is `.src/qq/README.md:137` to `:138` (`qq build`,
  `qq test`) and `:213` to `:215` (`qq upload`, `qq try`, `qq land`), at af16f39; the try and
  land comments are cut with "…" after their first clause. The narration says qq "sends
  changes to the gate", which is what `qq try` and `qq land` do; the README also says "A live
  `qq try` or `qq land` on xo-space or innernet is not shown here yet" (`:260`), so the film
  shows no such run, and PR #304 went through the gate by GitHub's own merge queue.
- **setup** (not one of the 13): "One command to install, update or remove qq and xo on your
  machine" (`.src/setup/README.md:3`); opens a form on 127.0.0.1 (`:38`); without `gh` "the
  form still opens, for this machine only" (`:36`). F13's command card is `.src/setup/README.md:8` at ef23f28 (with `<commit>`
  as written there). It is in the film but not in the thirteen (see "The thirteen" above).

## Today, said plainly

- recipes adapters run in the canary, not yet in product CI (`recipes/README.md:22`).
- remote-build is not called by anything yet (`remote-build/README.md:74`). The canary plate's
  note: every build action is named by its digest, "`Action.digest()` is the cache key"
  (`recipes/README.md:48`), and the artifact digest is made from those action digests
  (`release/src/qqrelease/canary.py:343` to `:352`).
- gardener reports only; it opens no revert (`gardener/README.md:7`).
- perf records; it does not alert (`perf/README.md:7`).
- Rolls stop at an open pull request, for now (`infrastructure.mdx:144`; `rollers/README.md:131`);
  no toolchain roll has been needed yet (the 7 Dec rotation: "toolchain pins are current").
- The canary deploys and probes on the CI runner in v0 (`release/README.md:144`).

## Words the narrator must say right

| Written | Said |
| --- | --- |
| quirq | "kwirk" (the transcriber writes "quirk") |
| qq | "Q Q" |
| xo-space | "X O space" |
| infra-config | "infra config" |
| test-pipelines | "test pipelines" |
| lkgr | not said; the line says "last known good" |

## Dropped

- The PR author: public, but a person's name is not needed; not shown.
- Why lkgr moved at 16:15 and not minutes after the tree went green: not found in the
  records; the film says only that release named it.
- perf's 2.06 s against the parent commit's 1.36 s: one run each on shared runners, which
  perf itself says not to compare in v0 (`perf/README.md:11`, `:20`); not shown as a change.
- `qqgate required`: not run (it needs the pinned qqsync and infra-config); the gate frame
  uses README line 51 and the generated workflow header instead.
