#!/usr/bin/env bash
# The Coder film's lab: one workspace, my-ws, from the press of the button to the stop in the
# evening, on Coder's own table definitions and its own queries in a plain Postgres.
#
# What is Coder's: coderd/database/dump.sql (every table) and the query texts in
# coderd/database/queries, read from github.com/coder/coder at tag v2.40.2 (AGPL-3.0) and run
# word for word. Those files are not kept here: fetch them at that tag yourself.
# What is ours: the made-up person, template and workspace, the clock, the loops that stand in
# for the workers, and the one sum Coder does in Go (stop time = build finished + 8 hours).
# There is no Coder server here, no Terraform and no real workspace: nothing is built.
#
#   ./run.sh <folder with coder's source at the tag> <empty scratch folder>
#
# It needs Docker and the image postgres:15.3-alpine already on the machine (it never pulls),
# and starts one container with no network and no open port, which it removes at the end.
set -euo pipefail
SRC="${1:?folder with coder source}"; D="${2:?scratch folder}"; HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$D/home" "$D/docker"
export HOME="$D/home" DOCKER_CONFIG="$D/docker" DOCKER_HOST="${DOCKER_HOST:-unix:///var/run/docker.sock}"
N="films-coder-lab-$$"
trap 'docker stop -t 1 "$N" >/dev/null 2>&1 || true' EXIT
docker run -d --rm --pull never --name "$N" --network none --memory 1g \
  -e POSTGRES_HOST_AUTH_METHOD=trust -e POSTGRES_USER=coder -e POSTGRES_DB=coder postgres:15.3-alpine >/dev/null
until docker exec "$N" pg_isready -q -h 127.0.0.1 -U coder; do sleep 0.5; done
q() { docker exec -i "$N" psql -X -U coder -d "${DB:-coder}" -q -v ON_ERROR_STOP=1 "$@"; }
say() { printf '\n=== %s\n' "$*"; }

(echo 'SET check_function_bodies = off;'; cat "$SRC/coderd/database/dump.sql") | q
q < "$HERE/setup.sql"
python3 -I "$HERE/queries.py" "$SRC/coderd/database/queries" | q
echo "coder $(basename "$SRC"), postgres $(q -Atc 'show server_version')"
echo "Coder's tables: $(q -Atc "select count(*) from pg_tables where schemaname = 'public'")"
docker exec "$N" createdb -U coder -T coder before     # last night's backup: no my-ws in it

say "1. Create workspace: what is written"
q -c "CREATE TABLE lab.was AS SELECT * FROM lab.counts()"
q <<'S'
\set at '''2026-12-16 08:59:40+00'''
SELECT clock_timestamp() AS t0 \gset
BEGIN;
DO $$ BEGIN
  EXECUTE lab.q('InsertWorkspace') USING lab.id(7), timestamptz '2026-12-16 08:59:40+00', timestamptz '2026-12-16 08:59:40+00', lab.id(2), lab.id(1),
    lab.id(5), 'my-ws'::text, NULL::text, 8::bigint * 3600 * 1000000000, timestamptz '2026-12-16 08:59:40+00', 'never'::automatic_updates, NULL::timestamptz;
END $$;
SELECT lab.build(7, 1, 'start', 'initiator', :at);
COMMIT;
\pset tuples_only on
\pset format unaligned
SELECT 'one transaction, ' || round(extract(epoch FROM clock_timestamp() - :'t0') * 1000, 1) || ' ms';
S
q -c "SELECT c.tbl AS \"table\", c.n - w.n AS \"new rows\" FROM lab.counts() c JOIN lab.was w USING (tbl) WHERE c.n <> w.n ORDER BY 1"

say "2. the worker's question"
q -c "SELECT name, job_status FROM workspaces w JOIN workspace_builds b ON b.workspace_id = w.id JOIN provisioner_jobs j ON j.id = b.job_id"
q -c "SELECT 'worker 1' AS asks, count(*) AS gets FROM lab.claim(1, '2026-12-16 08:59:40.1+00')"
q -c "SELECT 'worker 2' AS asks, count(*) AS gets FROM lab.claim(2, '2026-12-16 08:59:40.2+00')"
q -c "SELECT name, job_status, right(worker_id::text, 1) AS worker FROM workspaces w JOIN workspace_builds b ON b.workspace_id = w.id JOIN provisioner_jobs j ON j.id = b.job_id"

say "3. 300 jobs, 12 asking at once (as several servers would), five runs each"
docker exec "$N" createdb -U coder -T coder race
DB=race q <<'S'
UPDATE provisioner_jobs SET started_at = now(), completed_at = now() WHERE started_at IS NULL;
CREATE TABLE lab.taken (worker int, job uuid);
CREATE FUNCTION lab.fill() RETURNS void LANGUAGE plpgsql AS $$ BEGIN
  DELETE FROM lab.taken; DELETE FROM provisioner_jobs WHERE id >= lab.id(100000);
  FOR i IN 1..300 LOOP
    EXECUTE lab.q('InsertProvisionerJob') USING lab.id(100000 + i), now() + i * interval '1 ms', now(), lab.id(1), lab.id(2), 'terraform'::provisioner_type,
      'file'::provisioner_storage_method, lab.id(3), 'workspace_build'::provisioner_job_type, '{}'::jsonb, '{"scope": "organization", "owner": ""}'::jsonb, '{}'::jsonb, false;
  END LOOP; END $$;
S
for naive in false true; do
  docker exec -i "$N" sh -c "cat > /tmp/$naive.sql" <<S
INSERT INTO lab.taken SELECT :client_id, id FROM lab.claim(:client_id, clock_timestamp(), $naive);
S
  [ $naive = false ] && echo "Coder's query:" || echo "the same query without FOR UPDATE SKIP LOCKED (ours):"
  for run in 1 2 3 4 5; do
    DB=race q -c 'SELECT lab.fill()' >/dev/null
    docker exec "$N" pgbench -U coder -n -c 12 -j 4 -t 60 -f "/tmp/$naive.sql" race >/dev/null 2>&1
    DB=race q -Atc "SELECT '  run $run: ' || count(DISTINCT job) || ' jobs taken, ' || count(*) - count(DISTINCT job) || ' times one was taken again; each worker got ' || (SELECT min(c) || ' to ' || max(c) FROM (SELECT count(*) c FROM lab.taken GROUP BY worker) x) FROM lab.taken"
  done
done

say "4. one worker still holds the first row: does the next one wait?"
DB=race q -c 'SELECT lab.fill()' >/dev/null
(DB=race q -c "BEGIN" -c "SELECT count(*) FROM lab.claim(1, clock_timestamp())" -c "SELECT pg_sleep(2)" -c "COMMIT" >/dev/null) &
sleep 0.7
DB=race q -At <<'S'
SELECT clock_timestamp() AS t0 \gset
SELECT right(id::text, 3)::int AS got FROM lab.claim(2, clock_timestamp()) \gset
SELECT 'worker 2 got job ' || :'got' || ' after ' || round(extract(epoch FROM clock_timestamp() - :'t0') * 1000, 1) || ' ms, while job 1 was still held';
S
wait

say "5. the worker's answer comes back: lines, then a finished job and a stop time"
q <<'S'
DO $$ BEGIN
  EXECUTE lab.q('InsertProvisionerJobLogs') USING lab.id(701), array_fill(timestamptz '2026-12-16 08:59:58+00', ARRAY[3]), array_fill('provisioner'::log_source, ARRAY[3]),
    array_fill('info'::log_level, ARRAY[3]), array_fill('Starting workspace'::text, ARRAY[3]),
    ARRAY['docker_volume.home_volume: Creation complete', 'docker_container.workspace[0]: Creation complete', 'Apply complete! Resources: 2 added, 0 changed, 0 destroyed.'];
  EXECUTE lab.q('UpdateProvisionerJobWithCompleteByID') USING lab.id(701), timestamptz '2026-12-16 09:00:00+00', timestamptz '2026-12-16 09:00:00+00', NULL::text, NULL::text;
  EXECUTE lab.q('UpdateWorkspaceBuildDeadlineByID') USING timestamptz '2026-12-16 09:00:00+00' + interval '8 hours', timestamptz '0001-01-01 00:00:00+00', timestamptz '2026-12-16 09:00:00+00', lab.id(751);
END $$;
SET timezone = 'UTC';
SELECT w.name, b.build_number AS build, b.transition, j.job_status, to_char(b.deadline, 'HH24:MI:SS') AS "stop at"
  FROM workspaces w JOIN workspace_builds b ON b.workspace_id = w.id JOIN provisioner_jobs j ON j.id = b.job_id;
S

say "6. connected from 09:00 to 17:30: one report every 30 seconds"
q <<'S'
SET timezone = 'UTC';
CREATE TABLE lab.moves (at timestamptz, deadline timestamptz);
SET search_path = lab, pg_catalog, public;
DO $$ DECLARE t timestamptz := '2026-12-16 09:00:30+00'; was timestamptz; d timestamptz; n int := 0;
BEGIN
  WHILE t <= '2026-12-16 17:30:00+00' LOOP
    n := n + 1;
    PERFORM set_config('lab.clock', t::text, true);
    SELECT deadline INTO was FROM public.workspace_builds WHERE id = lab.id(751);
    EXECUTE lab.q('ActivityBumpWorkspace') USING timestamptz '0001-01-01 00:00:00+00', lab.id(7);
    SELECT deadline INTO d FROM public.workspace_builds WHERE id = lab.id(751);
    IF d <> was THEN INSERT INTO lab.moves VALUES (t, d); END IF;
    t := t + interval '30 seconds';
  END LOOP;
  RAISE NOTICE 'reports: %', n;
END $$;
SELECT count(*) AS "times the stop time moved", to_char(min(at), 'HH24:MI:SS') AS "first at", to_char(max(at), 'HH24:MI:SS') AS "last at", to_char(max(deadline), 'HH24:MI:SS') AS "stop time now" FROM lab.moves;
SELECT to_char(at, 'HH24:MI:SS') AS report, to_char(deadline, 'HH24:MI:SS') AS "stop time" FROM lab.moves ORDER BY at LIMIT 4;
S

say "7. once a minute: who is late?"
q <<'S'
SET timezone = 'UTC';
CREATE FUNCTION lab.late(at timestamptz) RETURNS TABLE (id uuid, name text) LANGUAGE plpgsql AS $$
BEGIN RETURN QUERY EXECUTE 'SELECT id, name::text FROM (' || lab.q('GetWorkspacesEligibleForLifecycleAction') || ') x' USING at; END $$;
SELECT 1 + count(*) FILTER (WHERE hit IS NULL) AS looks, to_char(min(t) FILTER (WHERE hit IS NOT NULL), 'HH24:MI') AS "found at", min(hit) AS found
  FROM (SELECT t, (SELECT string_agg(name, ',') FROM lab.late(t)) AS hit FROM generate_series(timestamptz '2026-12-16 09:01+00', '2026-12-16 18:28+00', '1 minute') t) x;
S

say "8. the stop is another build: what is written, and who takes it"
q -c "DROP TABLE lab.was" -c "CREATE TABLE lab.was AS SELECT * FROM lab.counts()" -c "SELECT lab.build(7, 2, 'stop', 'autostop', '2026-12-16 18:28:00+00')" >/dev/null
q -c "SELECT c.tbl AS \"table\", c.n - w.n AS \"new rows\" FROM lab.counts() c JOIN lab.was w USING (tbl) WHERE c.n <> w.n ORDER BY 1"
q <<'S'
SET timezone = 'UTC';
SELECT 'worker 3' AS asks, count(*) AS gets FROM lab.claim(3, '2026-12-16 18:28:00.1+00');
DO $$ BEGIN EXECUTE lab.q('UpdateProvisionerJobWithCompleteByID') USING lab.id(702), timestamptz '2026-12-16 18:28:09+00', timestamptz '2026-12-16 18:28:09+00', NULL::text, NULL::text; END $$;
SELECT w.name, b.build_number AS build, b.transition, b.reason, right(j.worker_id::text, 1) AS worker, j.job_status, to_char(b.created_at, 'HH24:MI:SS') AS written, to_char(j.completed_at, 'HH24:MI:SS') AS finished
  FROM workspaces w JOIN workspace_builds b ON b.workspace_id = w.id JOIN provisioner_jobs j ON j.id = b.job_id ORDER BY 2;
S

say "9. the same evening, on last night's backup"
DB=before q <<'S'
SET timezone = 'UTC';
CREATE FUNCTION lab.late(at timestamptz) RETURNS TABLE (id uuid, name text) LANGUAGE plpgsql AS $$
BEGIN RETURN QUERY EXECUTE 'SELECT id, name::text FROM (' || lab.q('GetWorkspacesEligibleForLifecycleAction') || ') x' USING at; END $$;
SELECT (SELECT count(*) FROM workspaces WHERE name = 'my-ws') AS "rows for my-ws", (SELECT count(*) FROM lab.late('2026-12-16 18:28+00')) AS "late at 18:28",
  (SELECT count(*) FROM generate_series(timestamptz '2026-12-16 18:28+00', '2026-12-23 18:28+00', '1 minute') t, LATERAL lab.late(t)) AS "late in the next 7 days";
S
