"""How lab/clicks.json was made, on 16 Dec 2026. Needs the network; the lab itself does not.

The counts are Wikipedia's own: the clickstream, the number of times each article was opened
from each other article in a month (public domain, dumps.wikimedia.org/other/clickstream/).
WikiNav, a viewer for that data on Wikimedia's servers, answers for one page at a time.
Pairs with ten clicks or fewer are not in the data.

    python3 fetch.py > clicks.json
"""
import json
import sys
import time
import urllib.request

PAGES = ["Tiger", "Lion", "Leopard", "Jaguar", "Cheetah"]
API = "https://wikinav.wmcloud.org/api/v1/en/{page}/destinations/{month}?limit=5000"

out = {"what": "times the column's article was opened from the row's, English Wikipedia",
       "source": API, "read": "2026-12-16", "pages": PAGES, "months": {}}
for month in ("2026-10", "2026-11"):
    rows = []
    for page in PAGES:
        with urllib.request.urlopen(API.format(page=page, month=month), timeout=60) as r:
            got = json.load(r)
        assert (got["title"], got["month"]) == (page, month)
        to = {x["title"]: x["views"] for x in got["results"]}
        rows.append({"from": page, "to": [to.get(p, 0) for p in PAGES],
                     "to_every_article": sum(to.values())})
        time.sleep(0.5)
    out["months"][month] = rows
json.dump(out, sys.stdout, indent=1)
print()
