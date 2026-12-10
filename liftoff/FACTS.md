# Liftoff: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/liftoff at 4f2c068, 2026-11-13, "Add the
MIT licence", a public repo with two commits, read only in `.src/liftoff/`), its README, or a
local run of that code in a scratch folder. Each fact names where it was checked (`path:line`
in `.src/liftoff/`, or a command and its output). Liftoff is not on the portfolio; the README
and the code are the only sources. No number in the film rests on the README alone, and no
README number was found to disagree with the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| What it needs | Node 20.12 or newer and Docker; no dependencies, no build step | README:5; `package.json` (`"engines": {"node": ">=20.12"}`, no `dependencies`) |
| Where the console runs | `serve` on port 5438 by default, listening on 127.0.0.1 only | `src/cli.js:14,121`; `src/server.js:492`; README:13 ("served to this computer only") |
| Who may talk to it | loopback host names only, same-origin requests only, no CORS headers | `src/server.js:83-100`; README:193-195 |
| Key file | `vault.key`, 32 random bytes, mode 0600, created once (`flag: 'wx'`) | `src/vault.js:71-82` (:77, :79) |
| Cipher | AES-256-GCM | `src/vault.js:94,99` |
| IV | 12 random bytes, new for every save | `src/vault.js:93` |
| Auth tag | 16 bytes | `src/vault.js:96,100` (`subarray(12, 28)`) |
| Sealed blob | IV, then tag, then ciphertext, stored base64 in `vault.json` with `backend` and `savedAt` | `src/vault.js:96,99-101,128,151` |
| Default protection | Windows: DPAPI for the signed-in account; elsewhere: the AES key file | `src/vault.js:8-17,86,91,112` |
| Steps of a deploy | Checks, Login, Build, Push, Verify | `public/app.js:137`; README:168-174 |
| CLI exit code | 0 when the deploy succeeded, 130 when cancelled, 1 otherwise | `src/cli.js:282`; README:29 ("exit code 0 only when it worked") |
| Private Docker config | `liftoff-docker-<pid>-…` in the temp folder, `config.json` mode 0600, deleted after its one command | `src/docker.js:145,161-176` |
| Output scrubbing | the password, base64 of it, base64 of `user:password`, each replaced by `[hidden]` | `src/pipeline.js:38-45`; README:162 |
| Tests | 96 tests: 94 pass, 0 fail, 2 skipped (both Windows only) | `npm test` in the scratch copy, 10 Dec 2026: `tests 96, pass 94, fail 0, skipped 2` (logs/npm-test.txt); the film gives no count |
| Code | 3004 lines in `src/*.js` (10 files) | `wc -l src/*.js` → `3004 total` |

## What it is

"A local deploy console for XO Launchpad docker apps. It stores each app's push password
encrypted on your computer and runs the whole sequence for you: login, build, push, then a
check that the registry really holds the image you pushed. Every deploy is kept in a history
with its output." (README:3). The CLI's own line: "Liftoff: deploy XO Launchpad docker apps
without typing the registry password." (`src/cli.js:12`). The page's headline: "Deploy to
Launchpad without typing the password" (`public/app.js:234`), and its three steps end "Press
Deploy. From then on it is one click, or one command in a terminal." (`public/app.js:240`).
MIT licence (`LICENSE`).

## Adding an app (README:15-23)

- "To add an app, paste the three commands Launchpad shows for it" (README:15). The README's
  example: `docker login registry.xo.builders -u xo-my-app-xo-abc123+push`, `docker build
  --platform linux/amd64 -t registry.xo.builders/my-app-xo-abc123/app:latest .`, `docker push
  registry.xo.builders/my-app-xo-abc123/app:latest` (README:18-20).
- "Liftoff reads the registry, username, image and platform from them. Add the push password
  and the folder that holds the Dockerfile, and press Deploy." (README:23).
- The password hint in the dialog: "Kept on this computer, obscured with a key file. It is
  never shown again and never written to a log." (`public/app.js:943-944`, key-file wording
  because the run was on macOS).
- Every Launchpad app has its own push account on the same host, and Docker keeps a single
  login per host (README:154; `src/docker.js:149-157`).

## The deploy, step by step (README:166-176, `src/pipeline.js`)

| Step | What happens | Stops the deploy when |
| --- | --- | --- |
| Checks | source folder and Dockerfile, a stored password, Docker running; notes branch and commit (`src/pipeline.js:270-300`) | anything is missing (README:170) |
| Login | `docker login <registry> -u <user> --password-stdin`, the password piped in from the vault (`src/pipeline.js:89-100,302-311`) | the registry rejects it; nothing is built (README:171) |
| Build | `docker build --platform <platform> -t <image> .` (`src/pipeline.js:313-341`) | it fails, or the image is for the wrong platform; nothing is pushed (README:172) |
| Push | `docker push <image>`, its digest read from docker's output (`src/pipeline.js:343-370`) | the registry refuses it (README:173) |
| Verify | asks the registry what the tag points to and compares digests (`src/pipeline.js:372-396`) | the tag is missing or points to another image (README:174) |

A verified deploy ends "Done. Launchpad picks up the new image from here."
(`src/pipeline.js:398-401`; README:176).

## Where the password is (README:156-162, `src/vault.js`, `src/docker.js`)

- At rest, per app, in `vault.json` (`src/vault.js:128,151`). Windows: sealed with DPAPI for
  the signed-in account, no master password, no key file (`src/vault.js:10-12,86`).
  Elsewhere: AES-256-GCM with `vault.key` beside the vault, "which only keeps the password out
  of plain sight (anyone who can read both files can read the password)"
  (`src/vault.js:12-14`); the page calls it "obscured, not OS-protected" (`src/vault.js:91`)
  and "obscured with a key file" (`public/app.js:205`).
- In use: "The plain password exists only in memory, only while a command needs it, and it
  travels to PowerShell and to docker over stdin, never on a command line."
  (`src/vault.js:16-17`).
- Login: its own throwaway Docker config folder; `docker login` gets the password on stdin;
  the folder is deleted when the command ends (`src/pipeline.js:89-100`). The step prints
  "The password is piped in from the vault. Docker holds it unencrypted in a private config
  folder only while this step runs; the folder is deleted right after. The login saved in
  your own Docker is not touched." (`src/pipeline.js:305`).
- Push: another throwaway folder, its `config.json` written with the login directly
  (`src/pipeline.js:347`; `src/docker.js:163-166`), deleted after the push
  (`src/pipeline.js:361`; `src/docker.js:172-174`).
- Your own `docker login` state is never changed (README:154). The build uses your normal
  Docker settings (README:164).
- Never on a command line, in a log, a deploy record, the app's settings, or anything the page
  receives; output is scrubbed in all its encoded forms (README:162; `src/pipeline.js:38-45`).

## The proof (`src/pipeline.js:372-396`, `src/registry.js:62-131`)

- `HEAD /v2/<repository>/manifests/<tag>`, signed in as the same push account: Basic, or a
  token with `repository:<repo>:pull` scope where the registry uses tokens
  (`src/registry.js:62-95,118-120`; `src/pipeline.js:376`). The digest is the
  `Docker-Content-Digest` header, or the SHA-256 of the manifest when the header is missing
  (`src/registry.js:123-129`).
- Same digest as docker reported: "Verified: <registry> serves <digest> as <repo>:<tag>"
  (`src/pipeline.js:395`).
- Another digest: fails at verify, "Something else pushed to this tag in between."
  (`src/pipeline.js:391-393`).
- No such tag: fails at verify, "does not exist, right after the push" (`src/pipeline.js:388-389`).
- Cannot read it back: the deploy still counts, marked "Pushed, not confirmed"
  (`src/pipeline.js:377-385`; README:176; `public/app.js:184,505`).

## From a terminal (README:25-42,125)

- `node bin/liftoff.js deploy my-app` runs "login, build, push, verify; exit code 0 only when
  it worked" (README:29; `src/cli.js:282`).
- "Because the password comes from the store, a script, a scheduled task or an AI coding agent
  can run `deploy` without ever seeing it." (README:125).
- The page and the terminal share their data (README:42); the deploy panel says where a
  deploy was started ("started from a terminal", "started from this app", `public/app.js:415`).

## The local run (made-up apps, real code)

LOCAL RUN, 10 Dec 2026, 20:19 to 20:23 UTC (11 Dec 01:49 to 01:53 on the Mac's clock, the
time the console shows). Nothing was logged in to or pushed to any real registry; no real
password was entered; the requester's own Liftoff data, Docker config and keys were never
read.

- Code: a scratch copy, `git -C .src/liftoff archive 4f2c068 | tar -x -C <scratch>/app`.
- Environment for every command (`bin/env.sh`): `HOME=<scratch>/home` (so `~/.liftoff` is
  the scratch one), `TMPDIR=<scratch>/tmp`, `GIT_CONFIG_NOSYSTEM=1`, `NO_COLOR=1`,
  `LIFTOFF_DOCKER=<scratch>/bin/docker-standin` (runs the repo's own
  `test/fixtures/fake-docker.mjs`, no Docker involved).
- Three stand-in registries on loopback (`bin/registry.mjs`, the repo's `startRegistry` from
  `test/helpers.js:58`, token mode): ports 54391, 54392, 54393, one per made-up app.
- Three made-up apps, each a tiny git repo with a Dockerfile (author "Demo",
  demo@example.invalid): My App (`my-app-xo-abc123`), Demo Shop (`demo-shop-xo-def456`),
  Status Board (`status-board-xo-ghi789`); their Launchpad-style commands name the loopback
  registries (`bin/commands-*.txt`); made-up passwords stored with `set-password --stdin`
  (`Stored the password for My App, encrypted (AES-256 with a key file in the Liftoff folder
  (obscured, not OS-protected)).`). The passwords appear on no screen.
- `node bin/history.mjs` (log: `logs/history.log`) ran six CLI deploys of My App, one of Demo
  Shop, one of Status Board. My App #3 was made to fail its check: the stand-in registry was
  set to serve another image, so the run printed "The registry's latest is 0629ed6f76f3, but
  this deploy pushed 80d23e8605be. Something else pushed to this tag in between." Status
  Board was made to fail its build (`FAKE_DOCKER_BUILD_FAIL`). This history is made up, and
  the film says so on screen ("MADE-UP HISTORY").
- `bin/serve.sh`: `node bin/liftoff.js serve --port 54381`. Captures of
  `http://127.0.0.1:54381` with `scripts/shoot.mjs` (headless, 2x): `local-empty`,
  `local-paste` (the README's three commands pasted into Add an app; never saved: parsing
  runs in the page), `local-d6` (after #6), `local-d7-build` and `local-d7-done` (Deploy #7,
  started by clicking Deploy, commit b382598 "Add a contact page", verified, digest
  2429044da5e5, 4 s), `local-app7-tall` (the History table, 7 deploys).
- `bin/cli-deploy.sh` (output: `logs/cli-deploy-8.txt`): `node bin/liftoff.js deploy
  my-app`, deploy #8, commit d63116b, `Deployed localhost:54391/my-app-xo-abc123/app:latest
  in 3s`, `sha256:0cd91d70e25ca0cf9acc888dc662963b66c183208dc4d2041c0e143d23ac7036`, `verified
  in the registry`; `echo $?` → `0`.
- The vault after the run: `vault.json` entries all `"backend": "keyfile"`; My App's blob
  `XWq/KGOKLrgdoa49DAdwGxfd8rc3/tiITyATR31Mw9bYv5fDadh/SJ981XdG0YmY9D/BcUI=`, 53 bytes: IV
  `5d6abf28638a2eb81da1ae3d` (12), tag `0c07701b17ddf2b737fed8884f201347` (16), ciphertext
  25 bytes starting `7d4cc3d6`; `"savedAt": "2026-12-10T20:19:57.990Z"`; `vault.key` 32 bytes,
  `-rw-------` (`ls -la home/.liftoff`).
- Checks after the run: no `liftoff-docker-*` folder left in the scratch temp folder (`ls`
  → 0); the made-up password, its base64 and base64 of `user:password` appear in no file under
  the scratch `~/.liftoff` (`grep -rl` → 0 for each); the stand-in docker's call log shows
  `"passwordOnCommandLine":false` for every login and a fresh `liftoff-docker-<pid>-…` config
  for each login and each push (`logs/docker-calls.jsonl`); the stand-in registry log shows
  `GET /service/token auth=Basic` then `HEAD /v2/my-app-xo-abc123/app/manifests/latest
  auth=Bearer` for each verify (`logs/registry-54391.log`).
- `npm test` in the scratch copy: 96 tests, 94 pass, 2 skipped (Windows only).
- Stopped afterwards: the three registries and the console (the PIDs in `logs/pids`).

## Frame by frame: where each claim comes from

- F01 "Every Launchpad app comes with three docker commands": README:15,18-20 (the card is
  the README's example, labelled README). "a push password of its own": README:154. The slip's
  dots are a drawing, not a password.
- F02 "keeps those passwords encrypted on your computer, and runs login, build and push for
  you, then checks the registry": README:3. The dek is README:3's first sentence. The pills:
  README:3, 168-174.
- F04 "Liftoff reads the registry, the push account and the image": README:23 and the capture
  (Image and Push username filled from the paste). "asks for the password once": the hint
  (`public/app.js:943-944`), `public/app.js:239`, and every deploy after reads it from the
  vault (`src/pipeline.js:286-288`).
- F05 "every step runs in order: checks, login, build, push, and verify": `public/app.js:137`,
  README:166-174, captures of deploy #7. "one click": `public/app.js:240`. The HUD counts the
  deploys kept: 6 before, 7 once #7 starts (its history row reads "Deploying" while it runs,
  `public/app.js:179`).
- F06 "Every deploy is kept on your computer, with its commit and its image": README:3,178-191;
  the History table's columns (`public/app.js:473-486`). "even the one the registry check
  caught": the made-up #3 (above).
- F07 "deploy from a terminal": README:25-31. "A script, or an AI agent, can run it without
  ever seeing the password": README:125. The card is the real output of `cli-deploy.sh`,
  abridged with "…". "exit code 0 only when it worked": README:29, `src/cli.js:282`.
- F09 "At rest, each password is sealed with AES": `src/vault.js:91-97` (on macOS and Linux;
  on Windows it is DPAPI, said in the same line). "The key sits in a file beside it":
  `src/vault.js:12-14,71-82`; README:160. "on Windows, your account guards it":
  `src/vault.js:10-12,86`; README:160. "OBSCURED, NOT OS-PROTECTED": `src/vault.js:91`. The
  blob's bytes and the `vault.json` lines are the local run's.
- F10 "the password is piped into docker, inside a throwaway folder that is deleted right
  after": `src/pipeline.js:89-100,305,347,361`; `src/docker.js:149-176`; README:154,161. Stop
  conditions: README:170-174. "YOUR OWN DOCKER LOGIN NEVER CHANGED": README:154,
  `src/pipeline.js:305`. Scrubbing: `src/pipeline.js:38-45`, README:162.
- F11 "it asks the registry what the tag points to now. Only the digest it pushed counts as
  verified": `src/pipeline.js:372-396`, `src/registry.js:118-131`, README:174-176. Digests:
  the local run's deploy #8. The three other outcomes: `src/pipeline.js:377-394`, README:176.
- F12 "Three commands, pasted once" calls back F01 and F04. "one click to deploy":
  `public/app.js:240`. "proof that it landed": the verify step (F11), README:3. Address:
  github.com/quirq-ai/liftoff. Credit "MADE BY QuirqAI" per SERIES.md.

## Not in the film

- The queue file and its HTTP endpoint (README:46-125) and the queue on spacehub
  (README:127-142): they need a second process or a hub; not shown.
- `npm run test:e2e` (real Docker against a throwaway registry, README:197-204): not run here.
- The test count: not given.
- DPAPI was not run (Windows only); its facts come from the code and README:160 alone.

## Words the narrator must say right

- Liftoff: Kokoro says it as "lift off"; the hearing check accepts that (`src/script.mjs`
  ACCEPT). AES: said as letters. Launchpad, docker: as written.
