-- Harbor's own tables, as they stand at v2.16.0 (e69b1bfa), copied from its migration files
-- in make/migrations/postgresql/. Only the tables and columns this model touches are here,
-- and columns that later files added or renamed are written in their final form.

-- 0001_initial_schema.up.sql:63-76, without the owner
CREATE TABLE project (
  project_id SERIAL PRIMARY KEY NOT NULL,
  name varchar(255) NOT NULL,
  UNIQUE (name)
);

-- 0001_initial_schema.up.sql:148-159, without the counters
CREATE TABLE repository (
  repository_id SERIAL NOT NULL,
  name varchar(255) NOT NULL,
  project_id int NOT NULL,
  primary key (repository_id),
  UNIQUE (name)
);

-- 0010_1.9.0_schema.up.sql:13-24, plus 0040_2.1.0_schema.up.sql:37-39
CREATE TABLE blob (
  id            SERIAL PRIMARY KEY NOT NULL,
  digest        varchar(255)  NOT NULL,   -- "digest of config, layer, manifest"
  content_type  varchar(1024) NOT NULL,
  size          bigint        NOT NULL,
  creation_time timestamp default CURRENT_TIMESTAMP,
  update_time   timestamp default CURRENT_TIMESTAMP,
  status        varchar(255) default 'none',
  version       BIGINT default 0,
  UNIQUE (digest)
);

-- 0010_1.9.0_schema.up.sql:27-33
CREATE TABLE project_blob (
  id SERIAL PRIMARY KEY NOT NULL,
  project_id int NOT NULL,
  blob_id int NOT NULL,
  creation_time timestamp default CURRENT_TIMESTAMP,
  CONSTRAINT unique_project_blob UNIQUE (project_id, blob_id)
);

-- 0010_1.9.0_schema.up.sql:35-53, reshaped by 0030_2.0.0_schema.up.sql:1-17 and 24-31 and 60-63, 87, 96
CREATE TABLE artifact (
  id                  SERIAL PRIMARY KEY NOT NULL,
  type                varchar(255) NOT NULL,
  media_type          varchar(255) NOT NULL,
  manifest_media_type varchar(255) NOT NULL,
  project_id          int NOT NULL,
  repository_id       int NOT NULL,
  repository_name     varchar(255) NOT NULL,
  digest              varchar(255) NOT NULL,
  size                bigint,
  push_time           timestamp default CURRENT_TIMESTAMP,
  CONSTRAINT unique_artifact UNIQUE (repository_id, digest)
);

-- 0010_1.9.0_schema.up.sql:56-63
CREATE TABLE artifact_blob (
  id            SERIAL PRIMARY KEY NOT NULL,
  digest_af     varchar(255) NOT NULL,
  digest_blob   varchar(255) NOT NULL,
  creation_time timestamp default CURRENT_TIMESTAMP,
  CONSTRAINT unique_artifact_blob UNIQUE (digest_af, digest_blob)
);

-- 0030_2.0.0_schema.up.sql:65-75
CREATE TABLE tag (
  id            SERIAL PRIMARY KEY NOT NULL,
  repository_id int NOT NULL,
  artifact_id   int NOT NULL,
  name          varchar(255) NOT NULL,
  push_time     timestamp default CURRENT_TIMESTAMP,
  FOREIGN KEY (artifact_id) REFERENCES artifact(id),
  CONSTRAINT unique_tag UNIQUE (repository_id, name)
);

-- 0030_2.0.0_schema.up.sql:125-134
CREATE TABLE artifact_trash (
  id                  SERIAL PRIMARY KEY NOT NULL,
  media_type          varchar(255) NOT NULL,
  manifest_media_type varchar(255) NOT NULL,
  repository_name     varchar(255) NOT NULL,
  digest              varchar(255) NOT NULL,
  creation_time       timestamp default CURRENT_TIMESTAMP,
  CONSTRAINT unique_artifact_trash UNIQUE (repository_name, digest)
);
