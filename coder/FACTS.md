# Facts

Checked 16 Dec 2026. The articles (.src/writings/coder/, six parts) read coder/coder at v2.37.8
and name v2.40.1 as the newest. The newest release on the day is v2.40.2 (15 Dec 2026), so every
claim was read in the source or the docs at v2.40.2 and compared with v2.37.8. Paths are in
github.com/coder/coder at v2.40.2 unless a row says otherwise.

Coder is another company's open source project (AGPL-3.0, with a separate licence for the
`enterprise` folder), not ours.

## What ran, and what did not

- Nothing ran for the articles' own story: no Coder server was started for them. None was started
  for this film. The `coder` on this Mac is v2.36.4, the small build: `coder server` answers that
  it "does not support the server subcommand".
- `lab/run.sh` (output in `lab/out.txt`) loads Coder's own schema file, all 127 tables, into a
  plain Postgres 15.3 with no network, and runs nine of Coder's own queries word for word. Ours
  are the made-up person, template and workspace, the clock, the loops that stand in for workers,
  and the one sum Coder does in Go (stop time = build finished + 8 hours). Nothing is built.
- `lab/out.txt` is the output of one run on 16 Dec 2026, as it came. Step 6 also prints how many
  reports it sent (1,020), on the error stream, so that line is not in the file. It is not on
  screen either. `run.sh` was last edited after that run, and the run was not repeated.

## The thesis

Article front page and part 1: one Go program is the server, its workers, the part inside the
workspace and the command line; one Postgres keeps all state. Creating a workspace writes rows, and
a worker picks the job up. The film says it as: one program, one database, and every start and
every stop is a row that somebody picks up.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The button says Create workspace | site/src/pages/CreateWorkspacePage/CreateWorkspacePageView.tsx:846 (:775 at v2.37.8) |
| 02 | Open source software that teams run on their own servers | LICENSE (AGPL-3.0); docs/install/plan/architecture.md |
| 02 | One program | cmd/coder/main.go and enterprise/cmd/coder/main.go; cli/root.go holds `create`, `ssh`, `stop` and the hidden `agent`, and the server and worker commands are added to the same program; scripts/build_go.sh builds the full and the small copy from one main. On this Mac `coder agent --help` and `coder ssh --help` answer from one file |
| 02 | One database | docs/install/plan/architecture.md:26: coderd "stores its state in Postgres and is the only component that communicates with Postgres" |
| 02 | my-ws, the template, the person | made up by us for the lab |
| 04 | Nothing is built when the click arrives; three rows | coderd/workspaces.go:594: one transaction from :712, the workspace :789; the job and the build in coderd/wsbuilder/wsbuilder.go:452 and :515. lab step 1: one new row each in workspaces, workspace_builds and provisioner_jobs |
| 04 | It answers: created | HTTP 201 Created, coderd/workspaces.go:572, sent while the job is still pending (lab step 2) |
| 05 | Three workers wait inside the same program | codersdk/deployment.go:3458, "Provisioner Daemons", default 3; cli/server.go:1297 starts them in the server's own process |
| 05 | A bell wakes them; if it fails nothing is lost | coderd/workspaces.go:865 rings after the rows are saved, and :868 only logs a failure |
| 05 | They look every thirty seconds | coderd/provisionerdserver/acquirer.go:29, backupPollDuration = 30 s, the same at v2.37.8 |
| 06 | The oldest job nobody has started; its name goes on the row in the same moment | AcquireProvisionerJob, coderd/database/queries/provisionerjobs.sql:7, the same text at v2.37.8: one UPDATE sets started_at and worker_id on the row it picks (started_at and completed_at empty, people's jobs before the system's own, then the oldest). lab step 2: worker 1 gets 1, worker 2 gets 0, pending becomes running |
| 07 | Big teams run many workers, and several ask at once | Coder's own sizing pages: 1,000 users, 3 servers and 60 provisioners (docs/install/plan/sizing/1k-users.md:19 and :36); 10,000 users, 10 servers and 600 provisioners (10k-users.md:22 and :53); provisioners outside the server so that they scale on their own (docs/install/validate/scale-coder.md:121). One server's workers take turns: "Only one acquiree from each domain may query the database at a time" (coderd/provisionerdserver/acquirer.go:39). So several asking at once means more servers, or workers of your own, and both are Premium: docs/manifest.json:260 and :1481, enterprise/coderd/provisionerdaemons.go:43. The label on screen says so |
| 07 | The others skip a row that somebody holds | the same query, :33 to :34, FOR UPDATE SKIP LOCKED. lab step 4: while one worker still held job 1, the next got job 2 after 4.0 ms |
| 07 | Twelve asking at once, three hundred jobs, none taken twice | lab step 3: five runs, 300 of 300 taken, 0 taken again |
| 07 | Without that rule, about five | lab step 3, the same query with FOR UPDATE SKIP LOCKED taken out (ours): 720 asks gave out only 142 to 150 different jobs, 4.8 to 5.1 takers a job. The marks in the second grid are drawn evenly, five to a job: the lab counted takers, not which job got how many. The label says so |
| 09 | The template is a text file; Terraform builds a container and a disk | examples/templates/docker/main.tf:174 (container) and :147 (home volume); provisioner/terraform/provision.go runs the separate terraform program |
| 09 | The result goes back into the database, with a time to stop | coderd/provisionerdserver/provisionerdserver.go:2193, one transaction: job :2267, Terraform's state :2280, stop time :2288, resources :2324. Log lines are rows too, :1228 |
| 10 | It opens no door | the template publishes no port (main.tf:174 on); the part inside dials out, codersdk/agentsdk/agentsdk.go:466 |
| 10 | It gets a copy of this same program from the server, starts it and calls home | provisionersdk/scripts/bootstrap_linux.sh:13 to 23 (from the server's own /bin) and :97 (`exec ./coder agent`), set as the container's first command in main.tf:182. That first call is written on a row, and the label says so: coderd/workspaceagentsrpc.go:352 |
| 11 | A terminal, with the same program on your laptop | `coder ssh my-ws`; cli/ssh.go |
| 11 | The server checks that you're allowed | coderd/workspaceagents.go:1381, the ssh permission, before it introduces the two ends |
| 11 | Straight across when it can | docs/admin/networking/index.md:9 to 12: direct when possible, otherwise passed on by the server, encrypted end to end either way |
| 11 | What you type there is never a row | the session runs between the two ends (agent/agentssh/agentssh.go). No table holds it. What can be stored: who connected, when and how many bytes (connection_logs, Premium, docs/admin/monitoring/connection-logs.md:6), and prompts sent through Coder's AI Gateway (aibridge_user_prompts, Premium) or its own chat (chat_messages). The line is about the terminal only |
| 13 | Nothing in the workspace is counting; the stop time is a cell | workspace_builds.deadline; the part inside only reports its open connections, every 30 s by default (codersdk/deployment.go:3924) |
| 13 | Five o'clock at first | lab step 5: finished 09:00:00, stop 17:00:00. Stop time = build finished + the template's time (coderd/schedule/autostop.go:129). Eight hours is the example's; a new template starts at 24 (cli/templatecreate.go:216) |
| 13 | It kept moving ahead while you stayed connected | ActivityBumpWorkspace, coderd/database/queries/activitybump.sql:8, the same at v2.37.8: an hour from now, only when that is later, at most about every three minutes. lab step 6: connected 09:00 to 17:30, the cell moved 25 times, from 16:03:30 to 17:27:30, and ended at 18:27:30. On screen the person leaves at 17:30 and the cell stands at 18:27:30. docs/workspaces/workspace-scheduling.md:66: an open session counts, typing or not |
| 14 | Once a minute: whose time is up? | codersdk/deployment.go:2545, Autobuild Poll Interval, 1 minute; GetWorkspacesEligibleForLifecycleAction, coderd/database/queries/workspaces.sql:799, deadline < now at :840 |
| 14 | More than five hundred times it isn't yours; at 6:28 it is | lab step 7: looks from 09:01, the 568th, at 18:28, finds my-ws (stop time 18:27:30, looks fall on whole minutes). On screen: 567 looks, then the one that finds it |
| 15 | Two more rows; a worker picks it up as in the morning | coderd/autobuild/lifecycle_executor.go builds through the same wsbuilder. lab step 8: one new row each in workspace_builds (build 2, stop, reason autostop) and provisioner_jobs; a worker takes it with the same query. Any worker may: our script asks as worker 1 in the morning and as worker 3 in the evening. The film draws the same bench both times and prints no worker's number, so that the two builds look like the one event they are |
| 15 | The container goes, the disk stays | examples/templates/docker/main.tf: the container has count = start_count (:175), the home volume has no count (:147); examples/templates/docker/README.md: container ephemeral, /home/coder persistent |
| 16 | Last night's copy doesn't know my-ws, and nobody stops it | docs/install/operate/disaster-recovery.md:134 to 139: a workspace made after the backup is unknown to the restored database though it may still run; autostop does not apply to it and Coder can't delete it. lab step 9, on a copy taken before the create: 0 rows, 0 found at 18:28, 0 in the next seven days |
| 17 | Every start and every stop is a row that somebody picks up | coderd/wsbuilder/wsbuilder.go: each start, stop and delete is a workspace_builds row with a provisioner_jobs row |

## Exceptions to put on screen

- 02, 09: Terraform and Postgres are separate programs.
- 04: more rows if the template asks questions. Premium can hand over a workspace built ahead.
- 05: 3 is the default. The bell: pubsub.
- 06: people first, then the oldest; only jobs this worker can do.
- 07: CODER'S OWN QUERY, RUN ON THIS MAC. OUR LOOPS ASKED, NO CODER SERVER. And where many workers
  come from: MANY WORKERS: MORE SERVERS, OR WORKERS OF YOUR OWN (PREMIUM). ONE SERVER'S THREE TAKE
  TURNS.
- 09: other templates make a virtual machine or a pod.
- 10: a smaller copy, without the server. This first call goes on a row too.
- 11: no direct path: the server passes it on, still encrypted. A terminal in the browser goes
  through the server. PREMIUM CAN LOG WHO CONNECTED, AND AI PROMPTS.
- 13: EXAMPLE: THIS TEMPLATE STOPS AFTER 8 H. THE DEFAULT IS 24 H. The part inside only reports that
  somebody is connected.
- 15: files outside /home/coder go with the container.
- 16: EXAMPLE: THE SAME DAY, ANOTHER WAY. The breakdown at lunch is invented; the lab ran the
  evening's queries on a copy of the database from before my-ws.

## Left out

- The articles' limit "five minutes without the database and the whole server exits": true at
  v2.37.8 only, see below.
- The articles' 2,013 direct packets against 16 relayed (a live workspace, 11.7 hours): they do
  not say who was at the other end, so it can't show that what you type goes straight across.
- Prebuilt workspaces, several servers, sign-in, quotas, the AI parts, dry runs, what a template
  can read of your credentials: each needs its own minute.

## Out of date or unclear in the articles

- The bell: v2.40.2 uses a NATS built into the server by default (cli/server.go:883 to 923), not
  Postgres LISTEN/NOTIFY. Coder's own docs page on scaling still describes the old one.
- The five-minute watchdog watches that bell, so by default it no longer stands for the database.
- 112 tables at the pin counts CREATE TABLE lines; 7 more are unlogged. v2.40.2 has 120 and 7.
- The infrastructure docs moved from docs/admin/infrastructure to docs/install.
- The register's row D84 says a fix is in no release yet; part 3 says it shipped in v2.39.0.
