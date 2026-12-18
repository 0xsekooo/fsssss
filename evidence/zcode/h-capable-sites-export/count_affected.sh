#!/bin/sh
# Read-only count query over the captured restricted page inventory; bind input: $1 = space slug
SLUG="${1:-bhrest214432}"
python3 - "$SLUG" <<'PY'
import json, sys
slug = sys.argv[1]
with open("evidence/zcode/h-capable-sites-export/restricted_pages.json") as f:
    data = json.load(f)
rows = [r for r in data["pages"] if r["space_slug"] == slug and r["exposed_in_export"]]
print(len(rows))
PY
