#!/usr/bin/env bash
# The Harbor film's lab: every size and count the film shows comes from this run.
# Harbor is not on this Mac and this film downloads no programs, so this is a model, not Harbor:
# one real image, a real folder, a real PostgreSQL, and Harbor's own tables, SQL and path rules.
# It needs a Docker engine that is already running, and two public images that are already here.
# It pulls nothing, opens no port, keeps the database in memory, and removes what it makes.
#   bash lab/run.sh > lab/out.txt
set -euo pipefail
cd "$(dirname "$0")"
S="$PWD/../.hyperframes/scratch"; rm -rf "$S/lab"; mkdir -p "$S/home" "$S/dockercfg" "$S/lab/build" "$S/lab/disk"
export HOME="$S/home" DOCKER_CONFIG="$S/dockercfg" DOCKER_CLI_HINTS=false PYTHONDONTWRITEBYTECODE=1
export DOCKER_HOST=unix:///var/run/docker.sock
BASE=debian:trixie DBIMAGE=postgres:15.3-alpine IMG=film-harbor-lab/beacon:1.0 DB=film-harbor-lab-db
docker version >/dev/null 2>&1 || { echo "no Docker engine is running; this script does not start one"; exit 1; }
for i in "$BASE" "$DBIMAGE"; do docker image inspect "$i" >/dev/null 2>&1 || { echo "the image $i is not here; this script pulls nothing"; exit 1; }; done
clean() { docker rm -fv "$DB" >/dev/null 2>&1 || true; docker image rm "$IMG" >/dev/null 2>&1 || true; }
trap clean EXIT; clean

echo "== 0. What ran, and when"
date -u '+%d %b %Y, %H:%M UTC'
docker version --format 'docker {{.Client.Version}}, engine {{.Server.Version}} ({{.Server.Os}}/{{.Server.Arch}})'
echo "a model: Harbor v2.16.0's tables, SQL and path rules, copied from its source; Harbor itself did not run"

echo; echo "== 1. One small image: $BASE, and one tiny program on top"
printf '#!/bin/sh\necho "beacon 1.0 is lit"\n' > "$S/lab/build/beacon"; chmod 755 "$S/lab/build/beacon"
printf 'FROM %s\nCOPY beacon /usr/local/bin/beacon\nCMD ["beacon"]\n' "$BASE" > "$S/lab/build/Dockerfile"
sed 's/^/   /' "$S/lab/build/Dockerfile"
DOCKER_BUILDKIT=0 docker build --pull=false --network none -q -t "$IMG" "$S/lab/build" >/dev/null 2>&1
echo "   docker run beacon:1.0 prints: $(docker run --rm --pull=never --network none --name film-harbor-lab-beacon "$IMG")"
docker save "$IMG" -o "$S/lab/beacon.tar"

docker run -d --rm --pull=never --network none --name "$DB" --tmpfs /var/lib/postgresql/data -e POSTGRES_HOST_AUTH_METHOD=trust "$DBIMAGE" >/dev/null
for _ in $(seq 1 60); do docker exec "$DB" psql -h 127.0.0.1 -U postgres -Atqc 'select 1' >/dev/null 2>&1 && break; sleep 0.5; done
docker exec -i "$DB" psql -U postgres -X -q -v ON_ERROR_STOP=1 < tables.sql
/usr/bin/python3 -I model.py "$S/lab/beacon.tar" "$S/lab/disk" "$DB"

clean; rm -rf "$S/lab"
echo; echo "== left behind: $(docker ps -aq --filter name=film-harbor-lab | wc -l | tr -d ' ') containers, $(docker images -q film-harbor-lab/beacon | wc -l | tr -d ' ') images"
