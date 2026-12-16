#!/bin/bash
# The same two lessons on a database that runs as a server: PostgreSQL, from the image that was
# already on this Mac (never pulled), in a throwaway container with no network.
#
#   ./lab/server.sh > lab/out-server.txt      after run.sh, which leaves the records behind
set -euo pipefail
LAB="$(cd "$(dirname "$0")" && pwd)"
WORK="$LAB/../.hyperframes/lab-run"
export DOCKER_CONFIG="$LAB/../.hyperframes/dockercfg"
export DOCKER_HOST="unix://$HOME/.docker/run/docker.sock"
mkdir -p "$DOCKER_CONFIG"; [ -f "$DOCKER_CONFIG/config.json" ] || printf '{}' > "$DOCKER_CONFIG/config.json"
NAME=json-film-pg
clean() { docker stop "$NAME" >/dev/null 2>&1 || true; }
trap clean EXIT

find "$WORK/items" -name '*.json' -exec cat {} + | /usr/bin/jq -c . > "$WORK/items.ndjson"
docker run -d --rm --pull=never --network none --name "$NAME" -e POSTGRES_HOST_AUTH_METHOD=trust \
  -v "$WORK/items.ndjson:/items.ndjson:ro" postgres:15.3-alpine >/dev/null
for _ in $(seq 1 120); do docker exec "$NAME" pg_isready -h 127.0.0.1 -U postgres >/dev/null 2>&1 && break; sleep 0.5; done
pg() { docker exec -i "$NAME" psql -U postgres -XqtA -v ON_ERROR_STOP=1 "$@"; }

echo "== the server"
pg -c "select 'PostgreSQL ' || current_setting('server_version')"
pg -c "create table items (tag int primary key, body jsonb not null)" -c "create temp table t (j jsonb)" \
   -c "copy t from '/items.ndjson' csv quote e'\x01' delimiter e'\x02'" -c "insert into items select (j->>'tag')::int, j from t" -c "analyze items"
pg -c "select count(*) || ' records' from items"

ASK="select tag from items where body->>'what' = 'umbrella' and body->>'colour' = 'blue'"
echo; echo "== a blue umbrella, before it is told what will be asked"
pg -c "explain (analyze, costs off, timing off) $ASK" | grep -v Planning
echo; echo "== and after: create index asked on items ((body->>'what'), (body->>'colour'))"
pg -c "create index asked on items ((body->>'what'), (body->>'colour'))" -c "analyze items"
pg -c "explain (analyze, costs off, timing off) $ASK" | grep -v Planning

echo; echo "== or a list of every fact, for questions nobody planned: create index every_fact on items using gin (body)"
pg -c "create index every_fact on items using gin (body)" -c "analyze items"
pg -c "explain (analyze, costs off, timing off) select tag from items where body @> '{\"handle\": \"wooden\"}'" | grep -v Planning
pg -c "select relname || ': ' || pg_size_pretty(pg_relation_size(oid)) from pg_class where relname in ('items', 'asked', 'every_fact') order by pg_relation_size(oid) desc"
pg -c "drop index every_fact"

echo; echo "== two programs, one record, 1,000 changes each"
docker exec -i "$NAME" sh -c 'cat > /tmp/copy.sql' <<'SQL'
select (body->>'n')::int as n from items where tag = 1042 \gset
\set m :n + 1
update items set body = jsonb_set(body, '{n}', to_jsonb(:m)) where tag = 1042;
SQL
docker exec -i "$NAME" sh -c 'cat > /tmp/told.sql' <<'SQL'
update items set body = jsonb_set(body, '{n}', to_jsonb((body->>'n')::int + 1)) where tag = 1042;
SQL
for way in copy told; do
  for _ in 1 2 3 4 5; do
    pg -c "update items set body = body || '{\"n\": 0}' where tag = 1042"
    docker exec "$NAME" pgbench -U postgres -n -c 2 -j 2 -t 1000 -f /tmp/$way.sql postgres >/dev/null 2>&1
    pg -c "select body->>'n' from items where tag = 1042"
  done | paste -sd' ' - | sed "s/^/$([ $way = copy ] && echo 'each writes back what it worked out' || echo 'told only what to change') · kept, of 2,000, in five runs: /"
done
