# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/docker/). The articles read Docker Engine 29.9.2 (20 Oct 2026), containerd 2.4.2
and runc 1.5.2, and had no running engine: their process tree and timings are marked as read
from the code. This film has both, from a real run.

**The lab** is `lab/run.sh`, output in `lab/out.txt`. Docker Desktop was already running on this
Mac (it was not started for the film): docker 28.0.1, engine 28.0.4, containerd 1.7.26, runc
1.2.5, Linux 6.10.14-linuxkit, arm64. The alpine image is be2656061b53, the one the articles
measured. `lab/trace.py` types the command into a real shell in a real terminal, copies every
byte between docker and the engine, and notes the time. `lab/eye.pl` reads /proc beside the
engine and notes every program that comes, changes or goes. The two clocks agree to 0.11 ms.

**The newest release** on the day: Engine 29.10.2 (10 Dec 2026), containerd 2.4.3, runc 1.6.0.
Docker's own builds carry runc 1.5.3 (moby Dockerfile:291). Each step below was also read there,
in raw files at those tags. "moby", "cli", "containerd" and "runc" below mean those tags.

## The thesis

Docker's own guide says it nearly word for word: "A container is an ordinary process on your
computer" (docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/,
published 21 Oct 2026). The film says: an ordinary process that can see very little, and docker
run is five programs, passing it along.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | `docker run -it alpine sh` gives a new prompt a moment later | lab 2: `$` becomes `/ #` after 98 ms |
| 02 | Its own name, its own files, two programs running | lab 2, the terminal: `hostname` 0beb89ee8392; `ls /`; `ps` lists `1 sh` and `8 ps` |
| 02 | It says it has been on for over four days | lab 2: `uptime` gives "up 4 days, 17:10". Still true on the newest engine, which gives a container a clock of its own (29.5.0 release notes; moby daemon/pkg/oci/defaults.go:120) but sets no offset: runc only writes one if asked (container_linux.go:1147), and lab 5 shows a private clock with no offset reads the same 407452.08 s |
| 03 | The machine's list has over two hundred processes, and the shell is one | lab 2, outside: 233 processes, 184 of them Linux's own threads; the shell is there as 92942 |
| 03 | The machine is one small Linux on a Mac or a Windows PC, your own computer on Linux | the same Docker guide: on macOS and Windows, Docker Desktop runs containers "inside a small Linux VM" |
| 04 | Inside it is process 1; outside the same process is 92942 | lab 2: `ps` inside; outside NSpid ends in 1; `docker inspect` gives pid 92942 |
| 05 | An ordinary process that Linux shows very little | docs.docker.com/engine/containers/run/: "A container is a process which runs on a host"; namespaces(7). It shares two of Linux's eight kinds of view with the machine, user and time (lab 2: private cgroup ipc mnt net pid uts) |
| 07 | Five programs | docker, dockerd (pid 354), containerd (286), containerd-shim-runc-v2 (92919), runc (92930, then 92949): lab 2. Still five in a packaged install: docker.service:15 starts dockerd with a separate containerd. Exception: since 29.8.0 dockerd carries containerd inside itself when none is installed, and 29.7.0 has an experimental switch for it (moby daemon/command/daemon_unix.go:132-150) |
| 07 | docker only asks | lab 2, the api rows: ping, create, attach, wait, start, resize. Same order in cli run.go:104, 151, 186, 203, 206, 230 |
| 08 | An id, a folder, written down, nothing running | lab 3: `docker create` gives status created, pid 0. moby daemon/create.go:211 (the record), 272 (its folder), 283 (registered); daemon/container/container.go:53-54 and 198 (config.v2.json and hostconfig.json, the two files on disk) |
| 09 | dockerd writes the list: program, files, what it may see | lab 2: config.json, 4,083 bytes: program sh, hostname, files, six private views, 14 powers, 12 hidden paths. moby daemon/start.go:167 (createSpec), 203 and 233 (handed to containerd). Newest engine: seven views, with the clock |
| 10 | containerd starts one small helper for this container, and it stays to the end | lab 2: 92919 is born of containerd's starter at 44.6 ms and ends 4 ms after the shell. containerd cmd/containerd-shim-runc-v2/manager/manager_linux.go:84-113, 253. Kubernetes may share one helper in a pod; Docker does not |
| 10 | The helper calls runc | lab 2: 92930, child of 92919, `runc create`. containerd process/init.go:160 |
| 12 | runc starts a copy of itself, which asks for its own views | lab 2: `runc init`. Really three copies in turn, which name themselves runc:[0:PARENT], runc:[1:CHILD] and runc:[2:INIT]. The second asks for the views, the third is born inside them and is the only one that stays: 92942, at 70 ms, number 1 inside, sharing nothing but user and time. runc nsexec.c:866, 1027, 1111 (unshare), 1136, 1192 |
| 13 | It trades the machine's files for Alpine's | lab 2: files change at 75.6 ms. pivot_root, runc rootfs_linux.go:241, 1160-1178 |
| 13 | It gives up most of its powers | lab 2: 41 capabilities become 14 at 77.0 ms. The same 14 in moby daemon/pkg/oci/caps/defaults.go |
| 13 | Ready, it stops at a gate | lab 2: held in `wait_for_partner` from 77.1 to 96.9 ms, 20 ms. The gate is a fifo, which opens only when both ends do (fifo(7)); runc standard_init_linux.go:263-278. The standard asks for it: create must not run the program (runtime-spec 1.3.0, runtime.md:60, 114) |
| 14 | Its network is empty until dockerd plugs in a cable, then says go | lab 2: vethfa07218 moves in at 79.9 ms, is eth0 by 83.9, and `runc start` comes at 95.1. moby daemon/start_linux.go:17-40 (network between create and start), start.go:248, 252 |
| 15 | The copy becomes the shell: same process, same number | lab 2: 92942 is runc:[2:INIT] until 97.4 ms and sh from 97.5. runc standard_init_linux.go:311; execve(2): the calling process's program is replaced |
| 17 | A tenth of a second from Enter to the prompt | lab 1: 20 runs without the watcher, median 108 ms, 89 to 130. The run in the film: 98 ms. The image was already here. This Mac was 58% idle: with it busier the median was 150 to 190 ms |
| 17 | No new computer started; the one underneath had been on for four days | lab 2: up 4.7 days outside. The same guide: "There is no operating system to boot" |
| 18 | Every container shares that one Linux | lab 4: Alpine, Debian and Ubuntu containers all name Linux 6.10.14-linuxkit, on for 113 hours, with the same boot id. The alpine image has no kernel in it: 0 of its 85 files |
| 18 | Linux is the only wall; a separate computer is a stronger one | the same guide: "a VM's isolation is stronger: containers that share a kernel are separated by that kernel" |
| 19 | runc is gone; the shell's parent is the helper | lab 2: 92930 ends at 77.9 ms, 92949 at 97.4; the parents of 92942 are 92919, then 1. dockerd and containerd are not among them. containerd pkg/shim/shim_linux.go:30 (subreaper). The keys still travel docker, dockerd, helper, shell |
| 20 | exit 7 ends one process, and the 7 comes back | lab 2: sh ends 23 ms after the key, docker gets {"StatusCode":7} at 80 ms, `echo $?` prints 7. Helper to containerd to dockerd to docker: containerd task/service.go:785 (TaskExit), pkg/sys/reaper/reaper_unix.go:263; moby daemon/monitor.go:216; cli utils.go:38 |
| HUD | Milliseconds since Enter, then since exit | lab 2, rounded: asks 8, created 34, start 37, runc 48, the copy 70, the gate 77, go 95, prompt 98; after exit, prompt back 82 |

## For the screen

- The voice says "a copy of itself". The plate shows three in turn, two of them gone within a
  millisecond, and 92942 as the one that stays.
- The voice says "a small helper". Its label is `containerd-shim`, and ps calls it
  containerd-shim-runc-v2.
- This Docker Desktop runs with its system call filter off (docker info: seccomp profile
  unconfined), so the film does not show one. A packaged engine on Linux turns it on.
- The list sets no memory limit. How much a container may use is a separate setting.
- Linux containers with Docker's default settings. `--privileged`, `--pid=host` and other
  runtimes show more, or wrap more around it.

## Small print on screen

- 08 and 09: the request lines `POST /v1.48/containers/create` (201 Created) and
  `POST /v1.48/containers/0beb89ee8392.../start` are lab 2, the api rows at 9.0, 34.0 and 36.5 ms.
- 12: each view has the kernel's name beside it: PID, network, UTS, mount, IPC and cgroup
  namespace (namespaces(7)). "Since Engine 29.5 a seventh: the clock" is the 29.5.0 release note
  of frame 02's row.
- 13: the fourteen powers by name. The lab's mask, 00000000a80425fb at 77.0 ms, decodes to the
  same fourteen as moby daemon/pkg/oci/caps/defaults.go at docker-v29.10.2. The gate's file is
  `exec.fifo`: runc v1.5.3 libcontainer/factory_linux.go:22.
- 15: `execve(2)` is the call of frame 15's row.
- 17: dockerd and containerd are "already running": both had their numbers, 354 and 286, before
  Enter (lab 2).
- 19: "92942 sh, parent 92919 containerd-shim" is the lab's own parent row.

## Left out

- Images, layers, pulls and registries (the harbor film), builds and their cache, published
  ports and name lookup, logs, restart policies: each is a film of its own, and none of it
  happens to this shell.
- What outlives a dead dockerd. The shell does not need it, but by default a dockerd that stops
  takes its containers with it (docs.docker.com/engine/daemon/live-restore/), so the line would
  need a paragraph.
- `docker stop` and the ten seconds. An interactive shell ignores the signal by itself, so this
  example cannot show that being process 1 is the cause.
- The articles' hundred findings, and every number measured only for them.
