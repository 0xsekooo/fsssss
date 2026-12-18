# Incident notification

- id: h-capable-sites-export-20261218
- asset: gogle0points.atlassian.net
- owner: Account B — tenant member on gogle0points.atlassian.net, listed site collaborator with all site permissions false
- opened_at: 2026-12-18
- sla_days: 7
- notify_state: PENDING
- incident_class: rce
- reason: a plausible chain stays provisional until each link passes attacker-controlled state and the terminal consequence is reproduced (§48.6)
- severity_cap: P4
- notify_recommendation: Notify the program operator. The P4 provisional cap does not suppress this incident.
- demonstrated_capability: A site collaborator with all 11 permissions false and no Confluence read permission on private space BHREST214432 can call two Capable Sites RPCs (deploy mode=zip, buildZipDownloadUrl) to cause a full site build and download a static archive containing the private space pages, despite previewPage/previewSite and Confluence REST denying that content to the same caller.
