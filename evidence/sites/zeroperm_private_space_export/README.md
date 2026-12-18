# Capable Sites ZIP export — private space content disclosed to zero-permission collaborator

Status: executed candidate finding (operator-owned tenants only; no customer data; no BugHunter ledger write).

## Preconditions
- Site `d2169937-5350-48a9-9299-7a23cab43ee4` (`bhsite460148`, T2 `gogle0points.atlassian.net`), owned by account A.
- Account B is listed as a site collaborator with **every permission false** (`edit`, `publish`, `access`, `accessMode`, `integrations`, `customCss`, `spaces`, `publishingMode`, `domains`, `askAi`, `takeOffline`).
- Site `spaceKeys` includes A-only private space `BHREST214432` (space ID `3440645`), added by site owner A. B is not a member of that space and has no Confluence read access.

## Observed chain
1. `a: sites.confluence.site.setCollaborators` set all permissions false for B; `getCollaborators` confirmed all false.
   - `evidence/t2_relay/20261218T003131Z_zeroperm-set-collab_a_200.json`
   - `evidence/t2_relay/20261218T003133Z_zeroperm-getcollab_a_200.json`
2. `a: sites.confluence.site.update {spaceKeys:["BHTEST","BHREST214432"]}` succeeded.
   - `evidence/t2_relay/20261218T003137Z_zeroperm-add-private-space_a_200.json`
3. Direct Confluence REST proof of the boundary:
   - A `GET /wiki/rest/api/content/3440702?expand=body.storage` → 200, body contains `BH_PRIVATE_CANARY_7c41d9` (`evidence/rest/20261218T003232Z_t2-aprivate-page_a_200.json`).
   - B same GET → 403 `Space is restricted` (`evidence/rest/20261218T003233Z_t2-aprivate-page_b_403.json`).
4. B `sites.confluence.site.getFull` succeeded although all site permissions are false; response includes `spaceKeys:["BHTEST","BHREST214432"]`.
   - `evidence/t2_relay/20261218T003140Z_zeroperm-b-getfull_b_200.json`
5. B `sites.confluence.site.previewPage {pageId:"3440702"}` → 403 `Cannot access this page`.
   - `evidence/t2_relay/20261218T003142Z_zeroperm-b-previewpage-aprivate_b_200.json`
6. B `sites.confluence.site.deploy {siteId, mode:"zip"}` → success (process `e4e34204-f83d-411f-9e59-da0b31d30401`, 24 pages / 2 spaces).
   - `evidence/t2_relay/20261218T003145Z_zeroperm-b-deploy-zip_b_200.json`
   - progress records `20261218T003149Z`–`20261218T003203Z`
7. B `sites.confluence.site.buildZipDownloadUrl` succeeded and the downloaded archive contained `bh-restricted-space-bhrest214432/index.html` with `BH_PRIVATE_CANARY_7c41d9` (2 occurrences; ZIP 200375 bytes, SHA-256 `e71d14c21509ae4103d04c8ee09979e5c69d25ac2ba810b5dab7fe775f83f0f5`).
   - `evidence/t2_relay/20261218T003205Z_zeroperm-b-zipurl_b_200.json`
   - `summary.json` in this folder records the hash/canary details.

## Why this is not the documented page-restriction behavior
Vendor docs (`help.gocapable.com/sites/page-i-restricted-in-confluence-is-visible-on-my-public-site.html`) describe page-level restrictions not being copied by the site builder and recommend `capable-sites-exclude`. This test is a **space-level restriction** (`Space is restricted` from Confluence API), with a collaborator who has **no site permissions at all**. The app's own `previewPage` and `previewSite` paths enforce the caller's page read permission (403 / no private content), while the `deploy` zip path uses app-level read access and only checks collaborator membership.

## Impact
An unauthorized site collaborator (including a user whose permissions were revoked to all-false, or a collaborator not allowed to read a space added to the site) can download a full static export of spaces they cannot access in Confluence, exfiltrating private/restricted content. In a real tenant this can disclose confidential material from private spaces added to a Capable site.

## Restore
- Site `spaceKeys` restored to `["BHTEST"]` (`20261218T003209Z_zeroperm-restore-spacekeys_a_200.json`).
- B collaborator permissions restored to edit=true, publish=true; access/spaces etc false (`20261218T003210Z_zeroperm-restore-collab_a_200.json`).
- B's all-zero test state and redirect/footer/pageBanner test fields were restored; T1 fixture page 9633794 deleted.
