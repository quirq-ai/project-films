-- What the lab adds around Coder's tables: a place for Coder's query texts, a clock we can set,
-- a few helpers that run those texts, and made-up parents (one organisation, one person, one template).
CREATE SCHEMA lab;
CREATE TABLE lab.q (name text PRIMARY KEY, body text NOT NULL, params text[] NOT NULL);
CREATE FUNCTION lab.q(n text) RETURNS text LANGUAGE sql STABLE AS $$ SELECT body FROM lab.q WHERE name = n $$;

-- The clock. Sessions that put "lab" before pg_catalog in search_path get this now(), so Coder's
-- text runs unchanged at a made-up time of day.
CREATE FUNCTION lab.now() RETURNS timestamptz LANGUAGE sql STABLE AS
$$ SELECT current_setting('lab.clock')::timestamptz $$;

CREATE FUNCTION lab.id(n int) RETURNS uuid LANGUAGE sql IMMUTABLE AS
$$ SELECT ('00000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid $$;

-- Rows in every table of Coder's, so "three rows" is counted over all of them.
CREATE FUNCTION lab.counts() RETURNS TABLE (tbl text, n bigint) LANGUAGE plpgsql AS $$
DECLARE t text;
BEGIN
  FOR t IN SELECT tablename::text FROM pg_tables WHERE schemaname = 'public' ORDER BY 1 LOOP
    RETURN QUERY EXECUTE format('SELECT %L::text, count(*) FROM public.%I', t, t);
  END LOOP;
END $$;

-- AcquireProvisionerJob, for one worker. `naive` is our own version with the lock taken out.
CREATE FUNCTION lab.claim(worker int, at timestamptz, naive boolean DEFAULT false)
RETURNS SETOF provisioner_jobs LANGUAGE plpgsql AS $$
DECLARE body text := lab.q('AcquireProvisionerJob');
BEGIN
  IF naive THEN body := regexp_replace(body, 'FOR UPDATE\s+SKIP LOCKED', ''); END IF;
  RETURN QUERY EXECUTE body USING at, lab.id(900 + worker), lab.id(1), '{terraform}'::provisioner_type[],
    '{"scope": "organization", "owner": ""}'::jsonb;
END $$;

-- One build of a workspace: its job, then the build row that points at it.
CREATE FUNCTION lab.build(ws int, number int, transition workspace_transition, reason build_reason, at timestamptz)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE job uuid := lab.id(ws * 100 + number); build uuid := lab.id(ws * 100 + 50 + number); zero timestamptz := '0001-01-01 00:00:00+00';
BEGIN
  EXECUTE lab.q('InsertProvisionerJob') USING job, at, at, lab.id(1), lab.id(2), 'terraform'::provisioner_type,
    'file'::provisioner_storage_method, lab.id(3), 'workspace_build'::provisioner_job_type,
    jsonb_build_object('workspace_build_id', build), '{"scope": "organization", "owner": ""}'::jsonb, '{}'::jsonb, false;
  EXECUTE lab.q('InsertWorkspaceBuild') USING build, at, at, lab.id(ws), lab.id(6), number, transition, lab.id(2), job,
    NULL::bytea, zero, zero, reason, NULL::uuid;
END $$;

INSERT INTO organizations (id, name, display_name, description, created_at, updated_at, default_org_member_roles)
  VALUES (lab.id(1), 'example', 'Example', '', '2026-12-01', '2026-12-01', '{}');
INSERT INTO users (id, email, username, hashed_password, created_at, updated_at, status, rbac_roles)
  VALUES (lab.id(2), 'ada@example.com', 'ada', '', '2026-12-01', '2026-12-01', 'active', '{}');
INSERT INTO files (id, hash, created_at, created_by, mimetype, data)
  VALUES (lab.id(3), 'made-up', '2026-12-01', lab.id(2), 'application/x-tar', '');
INSERT INTO provisioner_jobs (id, created_at, updated_at, started_at, completed_at, organization_id, initiator_id, provisioner, storage_method, type, input, file_id)
  VALUES (lab.id(4), '2026-12-01', '2026-12-01', '2026-12-01', '2026-12-01', lab.id(1), lab.id(2), 'terraform', 'file', 'template_version_import', '{}', lab.id(3));
INSERT INTO templates (id, created_at, updated_at, organization_id, name, provisioner, active_version_id, created_by, default_ttl)
  VALUES (lab.id(5), '2026-12-01', '2026-12-01', lab.id(1), 'docker', 'terraform', lab.id(6), lab.id(2), 8::bigint * 3600 * 1000000000);
INSERT INTO template_versions (id, template_id, organization_id, created_at, updated_at, name, readme, job_id, created_by)
  VALUES (lab.id(6), lab.id(5), lab.id(1), '2026-12-01', '2026-12-01', 'v1', '', lab.id(4), lab.id(2));
