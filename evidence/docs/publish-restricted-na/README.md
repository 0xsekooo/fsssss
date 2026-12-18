# Capable Publishing — restricted source page copy (documented behavior, NOT a finding)

Date: 2026-12-17. Tenant: numfusa.atlassian.net (T1, Capable Standard suite 14.6.0, paid Confluence).
Actor A: 712020:465bf50e-43bb-4c6d-a62d-daf05100c5c6 (space admin of fixture space AHTGTB4D9, admin of target personal space 753667).
Victim B: 712020:4a2ffddb-c6af-4bbb-ac6f-95f91d5bddea (author of page-restricted pages).

## What was executed
- A creates space AHTGTB4D9 (9076748), grants B read/create/update; B creates pages restricted read+update to B only
  (9404417 "B Restricted Secret 6615ad", 9306118 "B Restricted Secret2 9e9457", 9273371 "B Restricted Secret3 bc73ee").
- A REST GET on each restricted page: 403; A cannot GET/PUT/DELETE the restriction (404); A's bulk.summary shows 0.
- A sets publish config on the source space (contentId 9076748): enabled, sourceSpaceId 9076748, targetSpaceId 753667 (A's personal space).
- A calls publish.confluence.bulk.publish {contents:[{id:"9404417",type:"page"}]} -> true;
  process log: "Successfully published page 9404417"; target space gains 8782529 with body "<p>B CONFIDENTIAL PUBRESTRICT-9F6182E985 — only B may read.</p>".
- Same via publish.confluence.bulk.publish {contents:[{id:"9306118"}]} -> target page 9077434 with canary PUBRESTRICT2-C3110A23F5.
- publishAllPages {spaceId:"9076748"} re-published the four known items (does NOT include never-published restricted page 9273371).
- Server enforces: source-space admin (A on SD -> "Space not found, or you must be a space administrator to perform bulk publishing");
  target-space admin (config.set target=SD as non-admin -> "User does not have permission to administer the target space").

## Why this is NOT a finding (vendor docs cover it)
help.gocapable.com/publishing (captured .md files in this directory):
- confluence-page-restrictions.md: "To read and republish restricted pages, the app adds its own app user, with read and update
  access, to the restrictions on source pages. ... Restrictions are **not** copied to the published page."
- restricted-source-page-was-published-and-now-anyone-in-the-target-space-can-read-it (troubleshooting):
  "Page restrictions are deliberately not copied. A restricted source page becomes an unrestricted page in the target space."
  "What to do: Restrict the published copy yourself in the target space..."
- frequently-asked-questions.md: "Are page restrictions copied to the published page? No. ..." and
  "Who can publish a page? ... Bulk runs need a space administrator of both the source and the target space."
- capable-appears-in-the-restriction-list...: "Publishing adds its own app user to the restrictions of your source pages, with read
  and update access. It needs this to read and republish restricted content."
- who-the-published-copy-is-written-by.md: "The published copy is written into the target space by the app itself..."
  "To read and rewrite restricted source pages, the app adds its own app user to the source page's restrictions when a publish runs."
=> Documented intended behavior for a space admin of source+target; the server enforces exactly the documented admin gates.
   Disposition: DOCUMENTED / NA. Do not report.

## Evidence files
- evidence/relay/*pubsync* (suite RPCs: config.set, bulk.publish contents, process.logs, process.recent)
- evidence/pubapp-*.json (separate Publishing app v6.9.0 exploration: old build skips items "not confirmed to be in source space")
- scratch_pubsync*.json (fixture IDs/canaries)
