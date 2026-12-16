#!/usr/bin/env bash
# The Perplexity SPACE film's lab: a small virtual computer on this Mac, used, put to sleep in a file, and woken.
# It is a stand-in. It is not SPACE, and it is not Firecracker, which needs a Linux machine: it is QEMU with
# Apple's hypervisor, the Linux kernel that Docker Desktop ships, and a disk made from the public alpine image.
# It downloads nothing, needs no account, and only ever stops the computers it started.
#   bash lab/run.sh > lab/out.txt          start it, use it, put it to sleep. Then nothing is running
#   bash lab/run.sh wake >> lab/out.txt    any time later: a new computer, filled with the old memory
#   WORK=control bash lab/run.sh check > lab/control.txt    the same for 20 sleeps of 1 to 200 seconds
set -euo pipefail
cd "$(dirname "$0")"
LAB="$PWD"; S="$PWD/../.hyperframes/scratch"; mkdir -p "$S/home" "$S/dockercfg" "$S/${WORK:-vm}"
export HOME="$S/home" DOCKER_CONFIG="$S/dockercfg" DOCKER_HOST=unix:///var/run/docker.sock PYTHONDONTWRITEBYTECODE=1 PYTHONPATH="$LAB"
APP=/Applications/Docker.app/Contents
export QEMU="$APP/MacOS/qemu-system-aarch64" QEMU_IMG="$APP/MacOS/qemu-img" KERNEL="$APP/Resources/linuxkit/kernel"
for f in "$QEMU" "$QEMU_IMG" "$KERNEL"; do [ -e "$f" ] || { echo "not on this Mac: $(basename "$f")"; exit 1; }; done
cd "$S/${WORK:-vm}"
running() { pgrep -f 'qemu-system-aarch64 .*file=[a-z]*\.qcow2' | wc -l | tr -d ' '; }

if [ "${1:-}" = wake ]; then
  printf '\n%s: virtual computers of this lab running just before the wake: %s\n' "$(date -u '+%d %b %Y, %H:%M UTC')" "$(running)"
  exec /usr/bin/python3 "$LAB/story.py" wake
fi
[ "${1:-}" != check ] || exec /usr/bin/python3 "$LAB/control.py" # after a first run in that folder made the disk
docker version >/dev/null 2>&1 || { echo "no Docker engine is running; this script does not start one"; exit 1; }

# the disk: the files of the public alpine image and one small start script
in_box() { docker run --rm --pull=never --network none --name film-space-lab "$@"; }
in_box alpine tar -cf - -C / bin home lib media mnt opt root sbin srv usr var etc/passwd etc/group etc/os-release etc/alpine-release > root.tar
in_box -v "$PWD:/out" -v "$LAB:/lab:ro" debian:bookworm-slim sh -euc 'mkdir -p /r/proc /r/sys /r/dev /r/tmp /r/run /r/etc
  tar -xf /out/root.tar -C /r; install -m 755 /lab/init /r/init; mkfs.ext4 -q -F -d /r -L sandbox /out/base.img 64M' 2>/dev/null >/dev/null

# other work on this Mac stretches the times, so wait (up to five minutes) until it is half idle
idle() { top -l 2 -n 0 -s 2 | sed -n 's/.* \([0-9]*\)\.[0-9]*% idle.*/\1/p' | tail -1; }
for _ in $(seq 1 "${WAIT:-60}"); do calm=$(idle); [ "$calm" -ge 55 ] && break; sleep 3; done

echo "== 0. What ran, and when"
date -u '+%d %b %Y, %H:%M UTC'
echo "$("$QEMU" --version | head -1), with Apple's hypervisor; a stand-in, not SPACE and not Firecracker"
echo "disk: $(docker image inspect alpine --format '{{index .RepoDigests 0}}'), Alpine $(in_box alpine cat /etc/alpine-release)"
echo "this Mac was $calm% idle, and stayed shared with other work"
/usr/bin/python3 "$LAB/story.py" day
