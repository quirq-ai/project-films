#!/usr/bin/env bash
# The Docker film's lab: every name, number and time the film shows comes from this run.
# It needs a Docker engine that is already running, and three public images that are already here.
# It pulls nothing, changes nothing of anyone else's, and removes every container it starts.
#   bash lab/run.sh > lab/out.txt
set -euo pipefail
cd "$(dirname "$0")"
S="$PWD/../.hyperframes/scratch"; mkdir -p "$S/home" "$S/dockercfg" "$S/trace"
export HOME="$S/home" DOCKER_CONFIG="$S/dockercfg" DOCKER_CLI_HINTS=false PYTHONDONTWRITEBYTECODE=1
SOCK=/var/run/docker.sock; export DOCKER_HOST="unix://$SOCK"
docker version >/dev/null 2>&1 || { echo "no Docker engine is running; this script does not start one"; exit 1; }
for i in alpine debian:bookworm-slim ubuntu:24.04; do docker image inspect "$i" >/dev/null 2>&1 || { echo "the image $i is not here; this script pulls nothing"; exit 1; }; done
ask() { docker run --rm --pull=never --name film-docker-lab-ask "$@"; }
idle() { top -l 2 -n 0 -s 2 | sed -n 's/.* \([0-9]*\)\.[0-9]*% idle.*/\1/p' | tail -1; }
# other work on this Mac stretches the times, so wait (up to five minutes) until it is half idle
for _ in $(seq 1 60); do calm=$(idle); [ "$calm" -ge 55 ] && break; sleep 3; done

echo "== 0. What ran, and when"
date -u '+%d %b %Y, %H:%M UTC'
docker version --format 'docker {{.Client.Version}}; engine {{.Server.Version}} ({{.Server.Os}}/{{.Server.Arch}}); {{range .Server.Components}}{{if ne .Name "Engine"}}{{.Name}} {{.Version}}; {{end}}{{end}}'
docker info --format '{{.OperatingSystem}}, Linux {{.KernelVersion}}; live restore {{.LiveRestoreEnabled}}; {{json .SecurityOptions}}'
docker image inspect alpine --format 'alpine: {{index .RepoDigests 0}}'
echo "this Mac was $calm% idle, and stayed shared with other work"

echo; echo "== 1. How long, without the watching"
/usr/bin/python3 trace.py "$SOCK" "$S/trace" times 20 | tee "$S/trace/times.txt"
median=$(sed -E 's/.*median ([0-9]+).*/\1/' "$S/trace/times.txt")

echo; echo "== 2. docker run -it alpine sh, from Enter to exit"
# the run the film follows is a typical one: the first whose time is within a tenth of that median
for try in $(seq 1 12); do
  /usr/bin/python3 trace.py "$SOCK" "$S/trace" 7 > "$S/trace/run.txt"
  took=$(/usr/bin/python3 -c 'import json,sys; print(round(json.load(open(sys.argv[1]))["enter_to_prompt_ms"]))' "$S/trace/trace.json")
  if [ $((took * 10)) -ge $((median * 9)) ] && [ $((took * 10)) -le $((median * 11)) ]; then break; fi
  sleep 1
done
echo "run number $try, $took ms from Enter to the prompt"; cat "$S/trace/run.txt"

echo; echo "== 3. Created is not running"
id=$(docker create -it --pull=never --name film-docker-lab-made alpine sh)
docker inspect -f 'docker create: id {{slice .Id 0 12}}, status {{.State.Status}}, pid {{.State.Pid}}, started at {{.State.StartedAt}}' "$id"
docker rm "$id" >/dev/null

echo; echo "== 4. Three systems, one Linux"
for i in alpine debian:bookworm-slim ubuntu:24.04; do
  ask "$i" sh -c '. /etc/os-release; echo "$PRETTY_NAME | Linux $(uname -r) | on for $(( $(cut -d. -f1 /proc/uptime) / 3600 )) hours | started as $(cut -c1-8 /proc/sys/kernel/random/boot_id)"'
done
ask alpine sh -c 'echo "kernel files inside the alpine image: $(find / -xdev \( -name "vmlinu*" -o -name "*.ko*" \) | wc -l), out of $(find / -xdev -type f | wc -l) files"'

echo; echo "== 5. A private clock with no offset, which newer engines give by default, still tells the machine's age"
ask --cap-add=SYS_ADMIN debian:bookworm-slim sh -c 'echo "shared clock: $(cut -d" " -f1 /proc/uptime) s"; unshare --time --fork sh -c "echo \"private clock: \$(cut -d\" \" -f1 /proc/uptime) s\""'

echo; echo "== left behind: $(docker ps -aq --filter name=film-docker-lab | wc -l | tr -d ' ') containers"
