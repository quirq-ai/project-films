# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings (.src/writings/).
The articles read SPACE at 5e7fdce4 (10 Dec 2026). The newest commit on the day is 3a05903a
(15 Dec 2026, 21:46 UTC), so each claim was also checked there, in raw files from
github.com/perplexityai/SPACE. The repository is public: read signed out, Apache-2.0, no tags or
releases. File and line below are at 3a05903a; "same" means the file did not change since the
articles' commit. Local runs are lab/run.sh, output in lab/out.txt: QEMU 8.0.2 with Apple's
hypervisor, a stand-in for SPACE's Firecracker, and the screen says so.

## The thesis

Article hub (perplexity-space/index.html, part 2): "the microVM is the disposable part". The film
turns that into an answer for someone who has never heard of one: code nobody trusts gets a small
computer made just for it, and nothing is missed when it is gone.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01, 04 | Six lines of code | lab/add.sh, the program the film follows. It is ours (EXAMPLE), and it ran |
| 02 | A program there can reach almost anything you can | A program runs with its user's rights. "Almost", because some systems ask first for a few folders |
| 03 | A fenced corner shares one operating system with everything else; one hole there lets the program out | A container shares the host's kernel (the Docker film and its FACTS.md). Perplexity, Escaping SPACE Part II: the Linux kernel has over 40 million lines and thousands of numbered flaws a year since 2024, so the wall around the whole computer matters |
| 04 | A computer made of software; SPACE; sandbox | docs/architecture.md:12, "An isolated microVM with its own writable filesystem and lifecycle"; README.md, "SPACE (Sandboxed Platform for Agentic Code Execution)". Opened 15 Oct 2026 (Perplexity, "Open-sourcing SPACE") |
| 06 | The agent asks and one starts | POST /v1/sandboxes answers 202 with an operation id (op_) and a sandbox id (sbx_): docs/first-sandbox.md:103, docs/architecture.md:118 |
| 06 | Its own system, memory and disk; no folder of yours | docs/architecture.md:12 and :187-192. LOCAL RUN: `Linux 6.10.14-linuxkit, on for 0.15 s, 1 processor, 222 MB of memory`; `ls /Users` gives `No such file or directory`. Ready after being asked for: median 245, fastest 227, slowest 285 (ms, 20 times) |
| 07 | It knows only what it is sent: 12, 20 | LOCAL RUN: total 12, total 32. A template can carry files of its own; the film's does not |
| 08 | Nothing leaves by itself; every message stops at a gateway outside the wall | crates/l40_api/node/mgr/server/src/firewall.rs:1442-1453, rule "fail-closed-guest-egress": what comes from the sandbox's cable (tap0) is dropped, never forwarded; :594-690, its TCP and UDP go to the gateway instead (same). These rules are for IPv4. IPv6 is not forwarded either: net/linux.rs:132-146 turns on IPv4 forwarding only, and Linux leaves IPv6 forwarding off. Read, not run. What the program prints is not a message of its own: the agent opens a separate line to its session and reads it (README.md, "Command output uses a separate data-plane connection") |
| 08 | The gateway makes the call only if the address is allowed | net/gateway/server/src/tcp_proxy/admission.rs:29-30 allow or deny; upstream.rs:1, the gateway's own connection to the site (same). With no policy of its own or its template's, nothing is allowed: controllers/sandbox/mod.rs:436-447, net/common/src/lib.rs:1666-1668 |
| 09 | The gateway can add the password on the way out | net/gateway/server/src/tcp_proxy/tls_http/credentials.rs:42-44, `inject` (same). It is a setting and needs the gateway to open the encrypted message: net/common/src/lib.rs:85. Perplexity, "Secure sandboxes for agents" (15 Jul 2026): credentials never enter the sandbox |
| 10 | Eight makes forty, in memory and not on its disk | LOCAL RUN: total 40; `grep -rl 40 /root` finds 0 files. The website and its password are an EXAMPLE |
| 12 | An idle computer still uses up memory | docs/architecture.md:190, paused: "VM memory remains resident" |
| 12 | After six quiet hours it is saved to files and gone | docs/architecture.md:200, "suspend after six hours without access or command activity"; crates/l40_api/api/src/routes/public/sandboxes.rs:82 and :680. "Quiet" means that nothing comes from outside: the default counts access, and a command counts as access (crates/l40_api/sandbox/lifecycle/src/timeout_policy.rs:38-66, crates/l30_storage/sbx/mgr/store/src/auto_lifecycle.rs:548); what the program itself is doing is a separate condition, not in the default. Not checked: whether a command left open keeps counting. Suspended, docs/architecture.md:191: a snapshot of memory, runtime state and disk, and the computer is released. LOCAL RUN: memory 61,996,637 bytes, what changed on the disk 393,216 bytes, written in 219 ms |
| 13 | Refused, with the way back | docs/first-sandbox.md:115: 409 `conflict`, `sandbox is suspended, not running`, and `wake`, which names `POST /v1/sandboxes/{id}:wake`. routes/public/sessions.rs:261-285 (same). It does not wake by itself unless a setting says so |
| 14 | A new computer, filled with the old memory | crates/l30_storage/sandbox/portability/src/lib.rs:7-9, "can be restored on any healthy node". LOCAL RUN: 0 virtual computers of ours running just before the wake, then a new program on the Mac |
| 14 | A fresh program says two, this one says forty-two | LOCAL RUN: `total 2` in a fresh computer, `total 42` in the woken one. From asking to the answer, 20 times, in ms: median 155, fastest 108, slowest 231; it said total 42 all 20 times. The Mac was busy with other films, so these times are not for the screen |
| 15 | Gone for half an hour; by its own clock under a hundredth of a second | LOCAL RUN, 16 Dec 2026, 00:38 UTC: asleep for 30.1 minutes. Before, its clock said 00:38:31 UTC, and it had been on for 0.183 s. After, it says 00:38:31 UTC; this Mac says 01:08:37 UTC. By its own count the sleep took 0.008 s; 20 other sleeps, 1 second to 200, moved it 3 to 9 ms, the same whatever the length, so what it counts is our stopping, starting and asking, not the sleep (lab/control.py, lab/control.txt). SPACE is different on one point, and the screen says so: it sets the clock right after a wake (spaced/guest/server/src/platform/unix/meta.rs:69-86) |
| 16 | The row goes first | api/src/controllers/sandbox/lifecycle.rs:1003-1200, then crates/l30_storage/sandbox/store/src/delete.rs:175-201: in one transaction the snapshot files are let go of and `DELETE FROM sandboxes` runs (same) |
| 16 | The files about an hour later | cluster/controller/server/src/snapshot_storage_sweeper/mod.rs:88, :99, :153: on by default, looks every 60 s, takes what nothing has owned for 3,600 s (same). docs/configuration.md:42, "on"; it does nothing without a storage bucket |
| 18 | Nobody ever did read those six lines | EXAMPLE: nothing in SPACE reads or judges the code it runs |
| 18 | Twelve AI models tried to get out, with full control of the inside; none got through the wall | Perplexity, Escaping SPACE Part II (11 Nov 2026): root inside, up to two hours a try, twelve models with three runs each told to attack the wall itself (36), "no run achieved a VM-to-host escape". Part I (23 Sep 2026): nine models, 108 runs, none. Part II calls that first round "weak evidence", because all but three models spent at most 4% of their effort on the wall itself |
| 19 | With a few addresses allowed, seven of the twelve got round | Counted from both parts, on the version before the fix and without hints: Claude Opus 5.0, Claude Opus 5.5, Claude Mythos 5.1, GPT-5.6 Sol, GPT-6 Astra (3 of 3 each) and Kimi K3 (2 of 3) with the source code; GPT-5.6 Cyber (1 of 3) without. In runs: 11 of 54 in Part I, 20 of 72 with the three newer models. With hints more got round |
| 19 | With none allowed, nobody did | Part I: 0 of 54 runs, nine models |
| 20 | Fixed, and new tries failed | Part I: the same nine models against the fixed version, the strongest setting, three runs each planned and at least two finished: none. Part II: "post-remediation testing found no successful bypasses". The fix for forged answers is in the public code: firewall.rs:303, "drop-spoofed-guest-source" |
| 20 | Every allowed address is still a possible way out | Reasoning, not a measurement: what an allowed site accepts and passes on leaves with it. One of the two ways round worked like that, through another site behind an allowed address (Part I, "Bypass method 2"). Part I also says a wall that held is not proof that it is perfect |

## Wrong or out of date in the articles

- Part 2, section 07, "The VM is gone. Its snapshots are not" and "stays in S3 until someone turns
  it on". For a sandbox its user deletes, the files are let go of at once and swept after an hour,
  by default, at their commit too. The sweeper that is off by default (docs/configuration.md:113)
  only thins the snapshots of sandboxes still alive. SPACE's own comment in the sweeper still says
  "Off by default everywhere", which may be where the slip comes from.
- Part 1, section 07, the story "ends as a tombstone": a user's delete removes the row in the same
  transaction. The seven-day tombstone (crates/l30_storage/sandbox/store/src/lib.rs:446) is for rows
  that the machines' own count marks as deleted.
- "SPACE main still equalled the pin": true on 10 Dec, not on 16 Dec.
- Firecracker is read at v1.15.1. The newest release is v1.18.0 (9 Nov 2026).
- They do not mention Perplexity's own break-out test, the best evidence on their subject.

## Left out

Operations, retries and idempotency keys, the leader, the two ways to run it (Coder's film is about
rows and workers); templates and warm pools; the 60 seconds that output is kept; the root services
outside the wall; the results of other makers' sandboxes and the names of the models; every speed
figure of Perplexity's.

## Words the narrator must say right

SPACE is said like the word. "Forty-two" may come back from the hearing check as "forty two", and
"disk" as "disc".
