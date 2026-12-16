"""A model of Harbor's two records of one image: files on a disk, rows in a database.

Real here:  the image and its files (docker built it, docker save handed over the exact files a
            push would send), the disk folder, and the PostgreSQL that holds the rows.
Copied:     Harbor v2.16.0's tables (tables.sql) and its own SQL, and the path rules of the registry
            it ships (goharbor/distribution v2.8.3-harbor.3). Each step names the file it follows.
Not run:    Harbor, its registry, the network, the scanner.

  /usr/bin/python3 -I model.py <image.tar> <storage folder> <database container>
"""
import hashlib, json, os, shutil, subprocess, sys, tarfile

TAR, ROOT, DB = sys.argv[1:4]
V2 = os.path.join(ROOT, "docker/registry/v2")                 # registry/storage/paths.go:12-13


# ---------------------------------------------------------------- the rows

def sql(text, *params):
    """Run one statement and return its rows. Harbor's ? marks are filled in as quoted literals."""
    for p in params:
        text = text.replace("?", "'" + str(p).replace("'", "''") + "'", 1)
    out = subprocess.run(["docker", "exec", "-i", DB, "psql", "-U", "postgres", "-X", "-q", "-At", "-F", "|",
                          "-v", "ON_ERROR_STOP=1"], input=text + ";", capture_output=True, text=True)
    if out.returncode:
        raise SystemExit(out.stderr)
    return [line.split("|") for line in out.stdout.splitlines() if line]


TABLES = ["repository", "artifact", "tag", "blob", "project_blob", "artifact_blob", "artifact_trash"]


def rows():
    return {t: int(sql(f"SELECT count(*) FROM {t}")[0][0]) for t in TABLES}


def quota(project):
    # src/pkg/blob/dao/dao.go:296-304, called by src/controller/quota/driver/project/project.go:115
    got = sql("SELECT SUM(size) FROM blob JOIN project_blob ON blob.id = project_blob.blob_id AND project_id = ?"
              " AND content_type NOT IN ('application/vnd.docker.image.rootfs.foreign.diff.tar.gzip')", project)
    return int(got[0][0]) if got and got[0][0] else 0


# ---------------------------------------------------------------- the files

def blob_dir(digest):
    h = digest.split(":")[1]
    return f"{V2}/blobs/sha256/{h[:2]}/{h}"                   # paths.go:100-101


def put(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(data)


def store(repo, digest, data, kind):
    """One copy of the bytes, whoever sends them, and one link in the repository."""
    new = not os.path.exists(blob_dir(digest) + "/data")      # blobwriter.go:304-318, blobstore.go:64-67
    if new:
        put(blob_dir(digest) + "/data", data)
    link(repo, digest, kind)
    return new


def link(repo, digest, kind):
    # blobstore.go:135-139: the file holds the bare digest; linkedblobstore.go:458-466 picks the folder
    folder = "_manifests/revisions" if kind == "manifest" else "_layers"
    put(f"{V2}/repositories/{repo}/{folder}/sha256/{digest.split(':')[1]}/link", digest.encode())


def disk():
    files = [os.path.join(d, f) for d, _, fs in os.walk(ROOT) for f in fs]
    data = [f for f in files if f.endswith("/data")]
    links = [f for f in files if f.endswith("/link")]
    size = lambda fs: sum(os.path.getsize(f) for f in fs)
    return dict(files=len(files), bytes=size(files), data=len(data), data_bytes=size(data),
                links=len(links), link_bytes=size(links))


# ---------------------------------------------------------------- what the film follows

last = {}


def show(step):
    global last
    d, r = disk(), rows()
    now = dict(files=d["files"], bytes=d["bytes"], rows=sum(r.values()),
               dev=quota(DEV), release=quota(RELEASE))
    delta = lambda k: f" ({now[k] - last[k]:+,})" if last and now[k] != last[k] else (" (same)" if last else "")
    print(f"\n-- {step}")
    print(f"   disk:  {d['files']} files, {d['bytes']:,} bytes{delta('bytes')}:"
          f" {d['data']} data files of {d['data_bytes']:,}, {d['links']} links of {d['link_bytes']:,}")
    print(f"   rows:  {now['rows']}{delta('rows')}: " + ", ".join(f"{k} {v}" for k, v in r.items() if v))
    print(f"   Harbor counts:  dev {now['dev']:,}{delta('dev')}, release {now['release']:,}{delta('release')},"
          f" together {now['dev'] + now['release']:,}")
    last = now
    return now


def push(project, repo, tag):
    # the layers and the settings go first: server/middleware/blob/put_blob_upload.go:50-77
    for digest, media, data in FILES[:-1]:
        store(repo, digest, data, "blob")
        ensure_blob(digest, media, len(data))
        claim(project, digest)
    # then the list that names them: server/registry/manifest.go:175-232 (the tag never reaches the registry)
    digest, media, data = FILES[-1]
    sql("INSERT INTO repository (name, project_id) VALUES (?, ?) ON CONFLICT DO NOTHING", repo, project)
    store(repo, digest, data, "manifest")
    artifact_and_tag(project, repo, digest, media, tag)
    # and after it is stored: server/middleware/blob/put_manifest.go:83-116
    for d, _, _ in FILES[:-1]:
        claim(project, d)
    ensure_blob(digest, media, len(data))
    claim(project, digest)
    for d, _, _ in FILES:                                     # controller/blob/controller.go:122-127
        sql("INSERT INTO artifact_blob (digest_af, digest_blob) VALUES (?, ?) ON CONFLICT DO NOTHING", digest, d)


def ensure_blob(digest, media, size):                         # pkg/blob/dao/dao.go:158-169
    sql("INSERT INTO blob (digest, content_type, size) VALUES (?, ?, ?) ON CONFLICT (digest) DO NOTHING", digest, media, size)


def claim(project, digest):                                   # pkg/blob/dao/dao.go:339-353
    sql("INSERT INTO project_blob (project_id, blob_id) SELECT ?, id FROM blob WHERE digest = ? ON CONFLICT DO NOTHING", project, digest)


def artifact_and_tag(project, repo, digest, media, tag):      # controller/artifact/controller.go:165-180, 225-252
    sql("INSERT INTO artifact (type, media_type, manifest_media_type, project_id, repository_id, repository_name, digest, size)"
        " SELECT 'IMAGE', ?, ?, ?, repository_id, name, ?, ? FROM repository WHERE name = ?",
        FILES[-2][1], media, project, digest, SIZE, repo)
    sql("INSERT INTO tag (repository_id, artifact_id, name) SELECT repository_id, id, ? FROM artifact WHERE repository_name = ? AND digest = ?",
        tag, repo, digest)


def copy(project, repo, tag):
    # controller/artifact/controller.go:514-603 and pkg/registry/client.go:595-659: each blob is mounted
    # (a link is written, no data is sent), then the list is put again and found to be there already
    new = 0
    for digest, _, _ in FILES[:-1]:
        link(repo, digest, "blob")                            # registry: linkedblobstore.go:279-306
    digest, media, data = FILES[-1]
    sql("INSERT INTO repository (name, project_id) VALUES (?, ?) ON CONFLICT DO NOTHING", repo, project)
    new += store(repo, digest, data, "manifest")
    artifact_and_tag(project, repo, digest, media, tag)
    for d, _, _ in FILES:                                     # server/middleware/blob/copy_artifact.go:80-97
        claim(project, d)
    return new


def delete(project, repo):
    """controller/artifact/controller.go:357-503. Every line of it is a statement; none is a file."""
    art = sql("SELECT id, digest, media_type, manifest_media_type FROM artifact WHERE repository_name = ?", repo)[0]
    sql("DELETE FROM tag WHERE artifact_id = ?", art[0])      # :431-440
    sql("DELETE FROM artifact WHERE id = ?", art[0])          # :448
    # :459-467, then pkg/blob/dao/dao.go:261-266 and 371-387: unclaim what no image of this project still needs
    mine = [r for r in sql("SELECT b.id, b.digest FROM artifact_blob ab JOIN blob b ON ab.digest_blob = b.digest WHERE ab.digest_af = ?", art[1])]
    values = ", ".join(f"('{d}')" for _, d in mine)
    needed = {r[0] for r in sql(f"SELECT v.digest_blob FROM (VALUES {values}) AS v(digest_blob) WHERE EXISTS ("
                                " SELECT 1 FROM artifact a JOIN artifact_blob b ON a.digest = b.digest_af"
                                " WHERE a.project_id = ? AND b.digest_blob = v.digest_blob)", project)}
    for i, d in mine:
        if d not in needed:
            sql("DELETE FROM project_blob WHERE project_id = ? AND blob_id = ?", project, i)
    sql("INSERT INTO artifact_trash (media_type, manifest_media_type, repository_name, digest) VALUES (?, ?, ?, ?)",
        art[2], art[3], repo, art[1])                         # :471-479


def unclaimed(hours=2):
    # pkg/blob/dao/dao.go:413, word for word; 2 is src/jobservice/job/impl/gc/garbage_collection.go:143
    return sql("SELECT b.id, b.digest, b.content_type, b.status, b.version, b.size FROM blob AS b LEFT JOIN project_blob pb"
               f" ON b.id = pb.blob_id WHERE pb.id IS NULL AND b.update_time <= now() - interval '{hours} hours'")


ACCEPT = {"none": "'none','delete','deletefailed'", "delete": "'none','delete','deletefailed'", "deleting": "'delete'"}


def status(blob_id, version, to):
    """pkg/blob/dao/dao.go:192-214 and models/blob.go:63-68. No row back means somebody else got there first."""
    op = ">=" if to == "none" else "="
    got = sql(f"UPDATE blob SET version = version + 1, update_time = now(), status = ? where id = ? AND version {op} ?"
              f" AND status IN ({ACCEPT[to]}) RETURNING version as new_version", to, blob_id, version)
    return int(got[0][0]) if got else None


def collect(touched_between=None):
    """garbage_collection.go: mark (:214-291), then sweep (:293-505)."""
    marked = []
    for i, digest, media, _, version, size in unclaimed():
        marked.append((i, digest, media, status(i, version, "delete"), int(size)))
    if touched_between:                                       # a push asks for one of them in between
        i, digest, _, version, _ = next(m for m in marked if m[1] == touched_between)
        status(i, version, "none")                            # server/middleware/blob/head_blob.go:57-62
    gone = 0
    for i, digest, media, version, size in marked:
        if status(i, version, "deleting") is None:            # :329-338
            print(f"      skipped {digest[:19]}: the row had moved on")
            continue
        for trash, repo in sql("SELECT id, repository_name FROM artifact_trash WHERE digest = ?", digest):   # :342-420
            shutil.rmtree(f"{V2}/repositories/{repo}/_manifests/revisions/sha256/{digest.split(':')[1]}")    # registry vacuum.go:79-84
            sql("DELETE FROM artifact_blob WHERE digest_af = ?", digest)
            sql("DELETE FROM artifact_trash WHERE id = ?", trash)
        shutil.rmtree(blob_dir(digest))                       # :430-460, registry vacuum.go:32-51
        sql("DELETE FROM blob WHERE id = ?", i)               # :468-480
        gone += size
    return len(marked), gone


# ---------------------------------------------------------------- the image

tar = tarfile.open(TAR)
have = {m.name for m in tar.getmembers()}
read = lambda digest: tar.extractfile("blobs/sha256/" + digest.split(":")[1]).read()


def image_manifest(entry):
    if "index" not in entry["mediaType"] and "list" not in entry["mediaType"]:
        return entry
    inner = [m for m in json.loads(read(entry["digest"]))["manifests"]
             if "blobs/sha256/" + m["digest"].split(":")[1] in have]
    assert len(inner) == 1, inner
    return image_manifest(inner[0])


top = image_manifest(json.load(tar.extractfile("index.json"))["manifests"][0])
manifest = json.loads(read(top["digest"]))
parts = manifest["layers"] + [manifest["config"]]
FILES = [(p["digest"], p["mediaType"], read(p["digest"])) for p in parts] + [(top["digest"], top["mediaType"], read(top["digest"]))]
for digest, _, data in FILES:
    assert digest == "sha256:" + hashlib.sha256(data).hexdigest()
SIZE = sum(len(data) for _, _, data in FILES)
NAMES = [f"layer {n + 1}" for n in range(len(manifest["layers"]))] + ["settings", "list"]

if __name__ == "__main__":
    print("\n== 2. The files docker push would send")
    for name, (digest, media, data) in zip(NAMES, FILES):
        print(f"   {name:9} {len(data):>11,} bytes  {digest[:19]}  {media}")
    print(f"   together  {SIZE:>11,} bytes. Each file was hashed again here, and each name is right.")
    print("   their names in full, which the film's seals are drawn from:")
    for name, (digest, _, _) in zip(NAMES, FILES):
        print(f"      {name:9} {digest}")
    named = [manifest["config"]["digest"]] + [part["digest"] for part in manifest["layers"]]
    assert sorted(named) == sorted(d for d, _, _ in FILES[:-1])
    print(f"   the list names {len(named)} files, and they are the other three")
    print(f"   on the disk, layer 1 is {os.path.relpath(blob_dir(FILES[0][0]), ROOT)}/data")

    for name in ("dev", "release"):
        sql("INSERT INTO project (name) VALUES (?)", name)
    DEV, RELEASE = (int(sql("SELECT project_id FROM project WHERE name = ?", n)[0][0]) for n in ("dev", "release"))

    print("\n== 3. The life of beacon:1.0, step by step")
    push(DEV, "dev/beacon", "1.0")
    show("pushed to dev")
    for line in sql("SELECT p.name, b.digest, b.size FROM project_blob pb JOIN blob b ON b.id = pb.blob_id JOIN project p ON p.project_id = pb.project_id ORDER BY b.id"):
        print(f"      a claim: {line[0]} uses {line[1][:19]} ({int(line[2]):,} bytes)")
    sent = copy(RELEASE, "release/beacon", "1.0")
    show(f"copied to release ({sent} files of data written)")
    delete(DEV, "dev/beacon")
    show("deleted from dev")
    delete(RELEASE, "release/beacon")
    end = show("deleted from release too")
    assert end["dev"] == end["release"] == 0

    print("\n== 4. Garbage collection")
    print(f"   run at once, it finds {len(unclaimed())} files it may take: all were touched less than 2 hours ago")
    sql("UPDATE blob SET update_time = update_time - interval '2 hours 1 minute'")      # the model's clock, moved
    print(f"   run 2 hours later (the model's clock was moved on 2 h 1 min, not waited for), it finds {len(unclaimed())}")
    for digest, n in sql("SELECT b.digest, count(pb.id) FROM blob b LEFT JOIN project_blob pb ON pb.blob_id = b.id GROUP BY b.id ORDER BY b.id"):
        print(f"      {digest[:19]} is claimed by {n} projects")
    n, gone = collect()
    show(f"collected: {n} files, {gone:,} bytes")
    left = sorted(os.path.relpath(os.path.join(d, f), V2) for d, _, fs in os.walk(ROOT) for f in fs)
    for f in left:
        print(f"      still there: {f[:-64 - 5][:60]}{f[-64 - 5:][:12]}.../link")

    print("\n== 5. If a push arrives in the middle")
    push(DEV, "dev/beacon", "1.0")
    delete(DEV, "dev/beacon")
    sql("UPDATE blob SET update_time = update_time - interval '2 hours 1 minute'")
    wanted = FILES[0][0]
    n, gone = collect(touched_between=wanted)
    print(f"   {n} files were marked, a push asked for {wanted[:19]}, and that file is "
          + ("still on the disk" if os.path.exists(blob_dir(wanted) + "/data") else "gone"))

    print("\n== 6. The film's opening: one project and one delete, on a new disk and in empty tables")
    sql("TRUNCATE " + ", ".join(TABLES) + " RESTART IDENTITY CASCADE")
    shutil.rmtree(ROOT)
    last = {}
    push(DEV, "dev/beacon", "1.0")
    show("pushed to dev")
    delete(DEV, "dev/beacon")
    show("deleted from dev")
