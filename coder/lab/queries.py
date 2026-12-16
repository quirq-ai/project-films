"""Reads Coder's own named queries out of its .sql files and prints SQL that stores them in
lab.q, so the lab runs Coder's text and not a copy typed by hand. The only change is the one
sqlc makes when Coder is built: each @name becomes $1, $2 ... in order of first use.

    python3 -I queries.py <coder source>/coderd/database/queries
"""
import re
import sys
from pathlib import Path

WANT = {
    "workspaces.sql": ["InsertWorkspace", "GetWorkspacesEligibleForLifecycleAction"],
    "provisionerjobs.sql": ["InsertProvisionerJob", "AcquireProvisionerJob", "UpdateProvisionerJobWithCompleteByID"],
    "provisionerjoblogs.sql": ["InsertProvisionerJobLogs"],
    "workspacebuilds.sql": ["InsertWorkspaceBuild", "UpdateWorkspaceBuildDeadlineByID"],
    "activitybump.sql": ["ActivityBumpWorkspace"],
}

root = Path(sys.argv[1])
for file, names in WANT.items():
    text = (root / file).read_text()
    parts = re.split(r"^-- name: (\w+) :\w+\n", text, flags=re.M)
    found = dict(zip(parts[1::2], parts[2::2]))
    for name in names:
        body = found[name].strip().rstrip(";").strip()
        # A comment block above the next query belongs to that one, not to this.
        body = re.sub(r"(;\s*\n(?:--[^\n]*\n?)+)\Z", "", body).strip().rstrip(";")
        params = []

        def number(m):
            if m[1] not in params:
                params.append(m[1])
            return f"${params.index(m[1]) + 1}"

        code = "\n".join(
            line if line.lstrip().startswith("--") else re.sub(r"@([a-z_]+)", number, line)
            for line in body.splitlines()
        )
        print(f"INSERT INTO lab.q VALUES ('{name}', $q${code}$q$, '{{{','.join(params)}}}');")
