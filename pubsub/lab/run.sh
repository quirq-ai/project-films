#!/bin/bash
# The slow listener, for real: the same shop and the same three listeners, in Redis, then in a
# log (Redis Streams), then in Postgres, all with their default limits.
#
#   ./lab/run.sh > lab/out.txt        about three minutes; needs 9 GB of free disk for a while
#
# Uses only the two images already on this machine (never pulls), each in a throwaway container
# with no network, its own scratch Docker config, and made-up sales. Both containers and their
# data are removed at the end.
set -euo pipefail
cd "$(dirname "$0")"
export DOCKER_CONFIG="$PWD/../.hyperframes/dockercfg"
export DOCKER_HOST="unix://$HOME/.docker/run/docker.sock"
mkdir -p "$DOCKER_CONFIG"; [ -f "$DOCKER_CONFIG/config.json" ] || printf '{}' > "$DOCKER_CONFIG/config.json"
R=pubsub-film-redis; P=pubsub-film-pg
clean() { docker stop "$R" "$P" >/dev/null 2>&1 || true; }
trap clean EXIT
run="docker run -d --rm --pull=never --network none --cpus 4 -v $PWD:/lab:ro"

echo "######## REDIS"
$run --name "$R" --memory 2g redis:7-alpine redis-server --save "" --appendonly no >/dev/null
sleep 1
docker exec "$R" sh /lab/redis.sh 2>&1
echo
echo "== what the server wrote in its own log"
docker logs "$R" 2>&1 | grep 'output buffer limits' | sed 's/^1:M [0-9]* [A-Za-z]* [0-9]* [0-9:.]* # //; s/addr=[^ ]* laddr=[^ ]* //; s/ qbuf=.*oll=/ ... oll=/; s/ tot-mem=.*lib-ver= / ... /'

echo
echo "######## THE SAME SALES IN A LOG (REDIS STREAMS)"
docker exec "$R" sh /lab/log.sh 2>&1
docker stop "$R" >/dev/null

echo
echo "######## POSTGRES"
$run --name "$P" --memory 4g -e POSTGRES_HOST_AUTH_METHOD=trust agnohq/pgvector:16 >/dev/null
for _ in $(seq 1 120); do docker exec "$P" pg_isready -h 127.0.0.1 -U postgres >/dev/null 2>&1 && break; sleep 0.5; done
docker exec "$P" bash /lab/postgres.sh 2>&1
echo
echo "== what the server wrote in its own log"
docker logs "$P" 2>&1 | grep -E 'NOTIFY queue is|too many notifications' | sed 's/^[^]]*\] //; s/:  /: /' \
  | awk '!n[$0]++ { o[++k] = $0 } END { for (i = 1; i <= k; i++) print o[i] (n[o[i]] > 1 ? "  (" n[o[i]] " times)" : "") }'
