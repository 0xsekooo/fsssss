# Hypotheses

Append-only mirror of the ledger. A row here is not a finding.

| timestamp | id | status | priority | method | endpoint | params | evidence | hypothesis |
|---|---|---|---|---|---|---|---|---|
| 2026-12-18T01:24:15+00:00 | h-capable-sites-export-20261218 | CONFIRMED | P3 | POST | /sites.confluence.site.deploy | siteId,mode | evidence/zcode/h-capable-sites-export | A listed Capable Sites collaborator whose 11 site permissions are all false and who lacks Confluence read access to a private space can call sites.confluence.site.deploy {mode:"zip"} and buildZipDownloadUrl to download a full site archive c |
