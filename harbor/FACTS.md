# Facts

Checked 16 Dec 2026. The articles are .src/writings/harbor/ (sharmasuraj0123/writings@ad5445e).
They read Harbor v2.15.4, with notes on v2.15.5 and v2.16.0.

**The newest releases** on the day: Harbor v2.16.0 (10 Nov 2026) and v2.15.5 (12 Nov 2026). Every
claim below was read again at v2.16.0, in raw files from github.com/goharbor/harbor at that tag.
The 13 source files it rests on are the same on main (854dbca641a5, 15 Dec 2026). In v2.15.5 the
same code differs only in log wording, quoting and one query written another way. "reg" below is
Harbor's fork of the registry, github.com/goharbor/distribution at v2.8.3-harbor.3. "docs" is
goharbor.io, read from github.com/goharbor/website. Harbor paths start at src/ unless they say
otherwise.

**The lab** is `lab/run.sh`, output in `lab/out.txt`. Harbor is not on this Mac and this film
downloads no programs, so **Harbor itself did not run**. The lab is a model: one real image, a
real folder, a real PostgreSQL 15.3, and a script that does to them what Harbor's source does,
with its own tables (`lab/tables.sql`), SQL and path rules (`lab/model.py`), each step citing
file and line. The image was built and run by the Docker engine already on this Mac (28.0.4,
arm64). Its numbers are exact for this image. That Harbor does the same is read from the code,
not observed. On screen they carry MODEL RUN · HARBOR'S OWN TABLES AND SQL.

## The thesis

Article part 2 (harbor/artifacts, section 01, "Two ledgers for one push"): Harbor records every
push twice, as files in its registry and as rows in Postgres. The film says: Harbor writes every
push down twice, as files and as rows, joined by a digest. You deleted the rows. The files wait
for garbage collection.

The article says the two are joined "only" by the digest. The film leaves out "only": the
repository's name is in both as well (a folder on the disk, `repository.name` in the rows), and
the collector uses it to remove a list's link (garbage_collection.go, sweep).

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The project uses nothing right after the delete, and the disk has not changed | lab 6, the opening's own case, one project and one delete: dev counts 0, and the disk holds 49,675,888 bytes before and after. Usage is refreshed after every successful delete: server/v2.0/handler/handler.go:79-81, server/registry/route.go:68-73, server/middleware/quota/refresh_project.go:24-29. On by default: lib/config/metadata/metadatalist.go:163 |
| 01 | Still full | docs, garbage collection: "When you delete images from Harbor, space is not automatically freed up." |
| 02 | An image is a program packed with all it needs; a registry is where a team keeps them | docs.docker.com, What is a container? (21 Oct 2026): "a package of everything a container needs to start"; "A registry holds repositories, and a repository holds tagged images" |
| 02 | Harbor is a registry you run yourself | README.md:25 and 53-66 (v2.16.0): an open source registry project, installed from its release files |
| 04 | beacon is four files: two layers, the settings, a list naming the other three | lab 2: 49,673,846 + 193 + 814 + 751 = 49,675,604 bytes. Each was hashed again and its name is right |
| 05 | Each file is named by a fingerprint of its bytes | reg registry/storage/paths.go:89 and 99-101: `blobs/sha256/<2 digits>/<digest>/data`. The four names in full are in lab 2, and the film's seals are drawn from them: 64 digits, 16 petals, each as long as its four digits are large |
| 05 | The same bytes are kept only once | reg registry/storage/blobwriter.go:295-318: if the file is already there, the upload is dropped. One store for all projects |
| 06 | A fingerprint says nothing about the owner, the name or who may download | it is a sha256 of the bytes and nothing else. The tag is only a row: server/registry/manifest.go:188-207 sends the list on by digest. Members and roles are rows: make/migrations/postgresql/0001_initial_schema.up.sql:83, `project_member` |
| 07 | Written down a second time, as rows | lab 3: 15 rows in six tables. server/middleware/blob/put_blob_upload.go:33-84 and put_manifest.go:55-119 (files and claims), controller/artifact/controller.go:165-260 (image and tag) |
| 07 | Four of them are claims: dev uses this file | "claim" is the film's word for a row of `project_blob` (migration 0010). lab 3 lists the four |
| 07 | The digest joins a row to its file | the column `blob.digest` and the folder name on the disk are the same string (lab 2 and 3) |
| 08 | Nearly everything Harbor tells you comes from the rows | the exception is the content itself: lists and layers are read from the registry |
| 08 | A project's space is its claims added up | pkg/blob/dao/dao.go:289-312: `SELECT SUM(size) FROM blob JOIN project_blob`. controller/quota/driver/project/project.go:109-121 |
| 10 | Copy it into a second project | docs, retagging: `develop/app:v1.0` to `release/app:v1.0`. server/v2.0/handler/artifact.go:169-212 |
| 10 | A few rows, and not one byte of the image | lab 3: 7 rows, 0 data files, 284 bytes of links. pkg/registry/client.go:595-659 mounts each file instead of sending it; server/middleware/blob/copy_artifact.go:35-101 writes the claims |
| 11 | Fifty megabytes each, a hundred in all, fifty on the disk | lab 3: 49,675,604 twice is 99,351,208, against 49,675,604. docs, quotas: a blob used by several projects "may be counted once in each project's usage" |
| 12, 14 | A delete touches only the rows | pkg/artifact/manager.go:40-42, and the whole path: server/registry/manifest.go:142-173, controller/artifact/controller.go:344-503. No call to the storage. lab 3: 12 files and 49,676,172 bytes before and after both deletes; rows 22, 17, 12 |
| 13 | The other project still uses the same files | lab 3: release keeps its four claims and its count |
| 16 | The collector goes through the files on record and asks if any project claims them | pkg/blob/dao/dao.go:413: `... blob AS b LEFT JOIN project_blob pb ... WHERE pb.id IS NULL AND b.update_time <= now() - interval '2 hours'`. lab 4 runs this query, and prints how many projects claim each file: none |
| 17 | Layers first, the list last | OCI distribution spec, Push: "the blobs making up the object are uploaded first, and the manifest last". The registry refuses a list whose files are missing: reg registry/storage/ocimanifesthandler.go:65-126. A file that has just landed already has a claim (server/middleware/blob/put_blob_upload.go:33-84) but no image. The collector first drops the claims that no image needs, and only for files untouched for two hours (garbage_collection.go, markOrSweepUntaggedBlobs). So the frame says the new files have no image yet, never that they have no claim |
| 17 | Anything touched in the last two hours is left alone | jobservice/job/impl/gc/garbage_collection.go:142-149 and dao.go:413; docs, garbage collection. lab 4: run at once it finds 0 files, 2 hours later it finds 4 |
| 18 | A new Harbor has no schedule for it | core/main.go:317-328 schedules two other jobs, not this one. No setting for it in make/harbor.yml.tmpl or the Helm chart's values.yaml. The portal shows None: gc.component.ts:126-140. docs: "None: No garbage collection is scheduled." The words on screen are portal/src/i18n/lang/en-us-lang.json, lines 1224 ("None"), 1237 ("Schedule to GC") and 1238 ("GC NOW"), read at v2.16.0; portal/src/app/shared/components/cron-schedule/cron-schedule.component.html puts the first two side by side |
| 18 | Only an administrator can run or schedule it | server/v2.0/handler/gc.go:55 and 72, RequireSystemAccess |
| 19 | The four files go, fifty megabytes come back | lab 4: 4 files, 49,675,604 bytes. garbage_collection.go:293-505; registryctl/handlers/router.go:28-37 is what deletes them |
| 20 | For Harbor a row is enough | server/middleware/contenttrust/contentrust.go:67-113: the image passes if one of its accessory rows has the signature type (lines 102 to 107 are on screen). The sentence beside it is from docs, implementing content trust, read on the day. The rows are made from a file's name and type: server/middleware/cosign/cosign.go:101-170, server/middleware/subject/subject.go:133-190. No signature library in go.mod at v2.15.5, v2.16.0 or main. Article part 4, section 05, "Signed is a type string" |
| 21 | The answer | all of the above |

## For the screen

- Sizes are exact on screen and round in the voice: 49,675,604 bytes is "fifty megabytes".
- "Claim" needs one label, once (07): CLAIM: A ROW OF `project_blob`.
- 04: ONE PLATFORM, NO ATTESTATION. Docker's default builder adds an index and an attestation
  (docs.docker.com/build/metadata/attestations/), so many pushes are more than four files.
- 05: the disk can be a cloud bucket instead, with the same names (make/harbor.yml.tmpl:75 lists
  filesystem, azure, gcs, s3, swift and oss).
- 06: the disk also keeps a folder for each repository, with one 71 byte link per file. The voice
  says "a fingerprint", not "the disk", for that reason.
- 07: the rows counted are the image's own. Harbor also writes log rows.
- 10: the voice says not one byte of the image is stored again, and the counter moves by 284. The
  reason stands under it: +284 BYTES OF LINKS, 0 OF THE IMAGE.
- 11: a system administrator also sees Storage used, which adds each file once
  (server/v2.0/handler/statistic.go:84-109, dao.go:315-322). It would say fifty, before and after
  both deletes.
- 16: "unclaimed" is the collector's whole test. Images without a tag keep their claims unless
  the box "Allow garbage collection on untagged artifacts" is ticked.
- 17: the model's clock was moved on by 2 h 1 min. It did not wait.
- 18: the button is GC NOW, under Clean Up, Garbage Collection. The schedule reads None.
- 19: six links, 426 bytes, stay behind for good (lab 4; registryctl has no way to remove them;
  article part 2, "What never leaves").
- 20: the project setting is content trust. docs, implementing content trust, says "Harbor will
  only allow verified images to be pulled"; the code asks only for the row. The film says what the
  code does, at v2.16.0, and names no signing tool.
- The counter is bytes on the disk: 49,675,888 after the push (4 files and 4 links), 49,676,172
  after the copy and through both deletes, 426 after the collection. Frame 21 goes back to the
  opening's case, one project and one push (lab 6), so it shows 49,675,888 again, and its rows go
  from 15 to 10.

## Left out

- A scan: it adds rows and no files, so it does not move the story.
- Replication, the proxy cache and the other jobs (article part 3). The projects, roles and robots
  (part 4). Each needs a film.
- What happens if a push asks for a file while it is being collected: the push wins and the file
  stays (lab 5). True, and a second idea.
- Pushing a deleted image again before the collection: the files are still there, so nothing is
  sent. Read from the code, not run.
- The article's 1,276 byte example and its sizes. The lab has a real image instead.
