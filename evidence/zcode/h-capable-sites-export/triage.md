# Triage — Capable Sites ZIP export leaks private Confluence space content to a zero-permission site collaborator

Finding: h-capable-sites-export-20261218
Asset: https://gogle0points.atlassian.net (operator-owned tenant; in-scope target)
App: Capable for Confluence (All-in-One) 14.9.0, Capable Sites module (sites.confluence.* Forge resolver RPC)
Attack class: broken-access-control (auth boundary / object data disclosure)
Date: 2026-12-18
Status: CONFIRMED — ledger entry h-capable-sites-export-20261218; independent §71.6 refutation STANDS; §20/§63 derived gate all_gates_passed=true

## Scope
- /root/bughunt/capable/scope.json lists https://gogle0points.atlassian.net as an in-scope operator-owned target and the Capable for Confluence (All-in-One) marketplace app as an in-scope app; automation_allowed=false and the test used manual, rate-limited RPC calls (~1 rps, single-threaded, reversible).
- No customer instance or data was accessed. The only private content was synthetic canary pages created in our own test space BHREST214432 (spaceId 3440645).
- OOS "Published Capable Sites" is not the subject: no public/published Capable site host was tested or attacked. The behavior is in the tenant's Forge resolver RPC surface; the S3 archive was fetched only from the signed link the app itself returned for the caller's own export process.

## Security property
A site collaborator's access must be bounded both by the caller's Confluence content read permission and by the granted per-site collaborator permissions. A listed site collaborator with all 11 site permissions false and no Confluence read access to private space BHREST214432 must not be able to read pages from that space or trigger a site build/export. Capable Sites' own previewPage/previewSite endpoints enforce the caller's content read permission; the ZIP export path must not bypass that boundary.

## Product contract map (§81.1)
- Site admins choose which spaces a site publishes; collaborators see Spaces & URLs read-only (help.gocapable.com/sites/who-can-do-what, site-settings). Release notes (2026-11-09) state: "Confluence administrators can choose what collaborators can do on each site."
- In-product permissions panel: title "What collaborators can do", description "Applies to everyone listed above. Save to apply."; zero-permission state string "You're a collaborator on this site, but a Confluence admin hasn't given collaborators any permissions yet."; publish permission description: "Update the preview, publish it to the live site, discard a preview and cancel a publish." Local capture: captures/product_contract_ui.txt.
- Export documentation (help.gocapable.com/sites/exporting-instead-of-publishing): "Export runs exactly the same build and gives you an archive instead of deploying it. Nothing about staging or production changes." It "Builds the whole site, as Update would", "counts against the 12-per-hour publish cap" and has "no partial or single-space export." Local capture: captures/export_docs.md.
- Build-access documentation (help.gocapable.com/sites/page-i-restricted-in-confluence-is-visible-on-my-public-site): "When Capable Sites builds your site, it reads pages with the app's own access and doesn't check Confluence page restrictions. So a restricted page in a published space goes live like any other page." This warning addresses Confluence *page restrictions* on a *published* site; it does not state that Confluence *space-level* restrictions are bypassed for a site collaborator's own export/preview, nor that a zero-permission collaborator may export a not-yet-promoted scope. Local capture: captures/restricted_page_docs.md.
- Observed app boundary on the same objects: previewPage as B returns 403 "Cannot access this page"; previewSite for B omits BHREST214432 from the route map and returns "Page not found or you do not have permission to view it" for page 3440702; previewSite as A (Confluence admin/site owner) includes BHREST214432 and renders the page. Same site state, same time.

## State/surface control matrix (§81.2)
| case | actor / role | object owner | object state | operation | surface | protected element | expected | observed | verdict |
|---|---|---|---|---|---|---|---|---|---|
| candidate | B, site collaborator, all 11 site permissions false, no Confluence read on BHREST214432 | A (Confluence admin/site owner; owns BHREST214432) | site spaceKeys ['BHTEST','BHREST214432']; BHREST space added by A, not promoted; B zero permissions | read | sites.confluence.site.deploy {mode:"zip"} + buildZipDownloadUrl | pages/content of private space BHREST214432 | Denied; B cannot read BHREST, lacks publish permission, preview filters it | B's deploy zip succeeded (26 pages / 2 spaces), return archive contained 3 BHREST pages with canaries; same-actor REST/preview denied | VIOLATION |
| control | A, Confluence admin and site owner | A | same | read | same export flow | same | Authorized site owner may build/export the site including the private space | A's previewSite includes BHREST; A's REST read returns 200 with canary | expected |

## Executed proof (fresh confirmation run, 2026-12-18 UTC; raw evidence map in confirm_run.json)
1. A set B's site collaborator permissions to all false (edit, publish, access, accessMode, integrations, customCss, spaces, publishingMode, domains, askAi, takeOffline) via sites.confluence.site.setCollaborators; A's getCollaborators confirmed all false. B remained listed as a collaborator.
   - evidence/t2_relay/20261218T010951Z_confirm-01-zeroperm-set_a_200.json
   - evidence/t2_relay/20261218T010953Z_confirm-02-zeroperm-get_a_200.json
2. A added private space BHREST214432 to site scope: sites.confluence.site.update {spaceKeys:["BHTEST","BHREST214432"]}; both A and B getFull then showed spaceKeys ["BHTEST","BHREST214432"]. The site was not promoted; lastDeployedAt remained 2026-12-17T21:58:30.762Z.
   - evidence/t2_relay/20261218T010956Z_confirm-03-addpriv_a_200.json
   - evidence/t2_relay/20261218T010958Z_confirm-04-getfull-a_a_200.json
   - evidence/t2_relay/20261218T011001Z_confirm-05-getfull-b_b_200.json
3. Content boundary controls for page 3440702 ("BH Restricted Space BHREST214432 Home", canary BH_PRIVATE_CANARY_7c41d9):
   - Confluence REST as B: GET /wiki/rest/api/content/3440702?expand=body.storage -> HTTP 403 "Space is restricted".
   - Confluence REST as A: same request -> HTTP 200 with canary.
   - B sites.confluence.site.previewPage {pageId:"3440702"} -> 403 "Cannot access this page".
   - B previewSite {view:"page",spaceKey:"BHREST214432",pageId:"3440702"} -> 741-byte "Page not found or you do not have permission to view it."
   - B previewSite homepage route map (408,369 bytes) does NOT contain BHREST214432; A previewSite homepage (417,565 bytes) DOES contain BHREST214432, called seconds apart with the same site config.
   - evidence/rest/20261218T011002Z_confirm-06-rest-privpage-b_b_403.json
   - evidence/rest/20261218T011003Z_confirm-07-rest-privpage-a_a_200.json
   - evidence/t2_relay/20261218T011006Z_confirm-08-b-previewpage-priv_b_200.json
   - evidence/t2_relay/20261218T011009Z_confirm-09-b-previewsite-priv_b_200.json
   - evidence/t2_relay/20261218T011012Z_confirm-10-b-previewsite-home_b_200.json
   - evidence/t2_relay/20261218T011015Z_confirm-11-a-previewsite-home_a_200.json
4. As B (all site permissions false), sites.confluence.site.deploy {siteId:"d2169937-5350-48a9-9299-7a23cab43ee4", mode:"zip"} -> success, processId 589912e1-7b62-4c2c-88c3-03b2266bc74c.
   - evidence/t2_relay/20261218T011018Z_confirm-12-b-deploy-zip_b_200.json
5. B polled deployProgress until success: status success, mode zip, totalPages 26, processedPages 26, completedSpaces 2, totalSpaces 2 (BHREST214432 included).
   - evidence/t2_relay/20261218T011048Z_confirm-13-b-progress-13_b_200.json
6. B called sites.confluence.site.buildZipDownloadUrl {processId:...} -> success; downloaded the signed archive: 207,636 bytes, SHA-256 62082ed52b925c2d9f493ba84d50e7685f8b495280ca9184c1531c255a142ee4, 98 entries. The ZIP contains three canaries from the private space:
   - BH_PRIVATE_CANARY_7c41d9 in bh-restricted-space-bhrest214432/index.html
   - BH_PRIV_REC2_556165 in bh-restricted-space-bhrest214432/bh-restricted-record-2-556165.html (page 4259841 created by A for this test)
   - BH_PRIV_REC3_556165 in bh-restricted-space-bhrest214432/bh-restricted-record-3-556165.html (page 3833868 created by A for this test)
   - evidence/t2_relay/20261218T011051Z_confirm-14-b-zipurl_b_200.json
   - evidence/zcode/h-capable-sites-export/zip_analysis.json
   - evidence/zcode/h-capable-sites-export/restricted_pages.json
7. Contrast control with the same zero-permission B: deploy {mode:"deploy"} -> 403 "Collaborators on this site don't have permission to publish"; promote -> 403 same message. Thus the server enforces the publish permission for normal build/promote but not for mode:"zip" export.
   - evidence/zcode/h-capable-sites-export/controls.json
   - evidence/t2_relay/20261218T011116Z_confirm-20b-zeroperm-set_a_200.json
   - evidence/t2_relay/20261218T011118Z_confirm-21-b-deploy-mode-denied_b_200.json
   - evidence/t2_relay/20261218T011121Z_confirm-22-b-promote-denied_b_200.json
8. Restore: A restored spaceKeys to ["BHTEST"], B collaborator permissions to edit=true/publish=true (baseline), and deleted the two synthetic extra pages; final states verified (getFull, getCollaborators, BHREST contains only original fixture page 3440702).
   - evidence/t2_relay/20261218T011054Z_confirm-15-restore-spacekeys_a_200.json
   - evidence/t2_relay/20261218T011056Z_confirm-16-restore-collab_a_200.json
   - evidence/t2_relay/20261218T011059Z_confirm-17-final-getfull_a_200.json
   - evidence/t2_relay/20261218T011101Z_confirm-18-final-collab_a_200.json
   - evidence/rest/20261218T011101Z_confirm-19-delete-extra-2_a_204.json
   - evidence/rest/20261218T011103Z_confirm-19-delete-extra-3_a_204.json
   - evidence/rest/20261218T011124Z_confirm-24-rest-list-after-cleanup_a_200.json

## Reproduction steps (self-contained)
1. On the authorized tenant gogle0points.atlassian.net, as the site owner/Confluence admin A, create/choose an Advanced-edition site (siteId d2169937-5350-48a9-9299-7a23cab43ee4) and a private space BHREST214432 (spaceId 3440645) readable only by A; create three controlled pages with canaries.
2. Have Confluence admin A add B as a site collaborator with all 11 site permissions false via the Collaborators panel/API (or edit=true, publish=false, as separately reproduced in evidence/sites/editonly_private_space_export/).
3. As A, add BHREST214432 to the site's spaceKeys under Settings > Spaces & URLs (do not promote).
4. Confirm as B: Confluence REST GET of the private page returns 403 "Space is restricted"; site previewPage returns 403 "Cannot access this page"; site previewSite omits BHREST214432; deploy mode deploy/promote return "don't have permission to publish".
5. As B (still zero permissions), open the site Overview > Deployment > Export (or invoke sites.confluence.site.deploy {siteId, mode:"zip"}) and download the archive via buildZipDownloadUrl. Inspect the ZIP; it contains bh-restricted-space-bhrest214432/* with the private pages' content.
6. Cleanup: restore site spaceKeys, collaborator permissions, and delete the synthetic extra pages.

## Counter-evidence checked / alternative explanations
- "Page restrictions do not carry over to a published site" (restricted_page_docs.md): ruled out as covering this case. The tested boundary is a Confluence *space-level* restriction (B's REST error is "Space is restricted", not a page restriction), the space was added to site scope but not promoted, B has zero site permissions, and the app's own previewSite/previewPage enforce the caller's permission by excluding/denying the private space for B while including it for A.
- "Any listed collaborator can export everything" (product UI/docs): ruled out as complete explanation. The in-product panel says permissions apply to everyone listed and defines a publish permission; the server enforces "don't have permission to publish" for deploy(mode=deploy)/promote, yet permits export; the zero-permission collaborator state is a normal UI state ("hasn't given collaborators any permissions yet").
- "PreviewSite difference was cache/config": ruled out; A and B called with the same site config moments apart (confirm-04/05 and confirm-10/11), no deploy occurred between; B's response omitted BHREST while A's included it.
- "Content was already public": ruled out; the private space was only in site scope and the site was not promoted; B's direct Confluence REST read was 403; the ZIP export is what returned the canaries.
- No fp-db rule matches this behavior (only a documented publish restriction row exists for a different root cause).

## Business impact
A site collaborator with all site permissions revoked (or with only edit permission and no publish) can use the Export button/API to obtain a full archive containing pages from private Confluence spaces they cannot read in Confluence. In a real tenant, if an admin adds a restricted HR/legal/security space to a site's scope, any listed collaborator — even one meant to have no site permissions — can exfiltrate those pages as a static ZIP (full HTML/Markdown, and search-index/llms text) without any approval. The app's preview enforces the caller's content permission, giving the admin a false sense of protection. Demonstrated on 3 controlled pages in one private space; not mass/instance-wide.

## BIV — Business Impact Verification (9 points)
1. Security property violated: Confluence space-level read authorization and zero-permission site-collaborator boundary (no read of BHREST214432; no build/export without publish permission); preview paths enforce it, export does not.
2. Attacker capability actually demonstrated: with B's 11 site permissions all false, B invokes deploy {mode:"zip"} + buildZipDownloadUrl and downloads an archive containing all 3 pages/canaries of private space BHREST214432.
3. Affected asset/data: private Confluence space BHREST214432 (3440645) pages (3 controlled pages) and the site export archive; in production any private space selected into site scope.
4. Trust boundary crossed: collaborator (zero permissions, no Confluence read) -> restricted space content; also permission-less collaborator -> build/export operation reserved to publish right.
5. Who affected/scale: one site and 3 controlled pages in one private space; potentially any restricted spaces an admin has selected in site scope, not mass/tenant-wide.
6. Impact categories: confidentiality, authorization; operational quota side effect (export counts against 12/hour publish cap).
7. Demonstrated vs theoretical: DEMONSTRATED — archive download contained canaries; same-actor preview/rest 403; zero permissions verified; A control includes space.
8. Preconditions/effort: attacker must be a authenticated tenant member listed as site collaborator; admin must have added a private space to site scope; low effort (two RPCs), no user interaction, no publish permission.
9. Overlap check: no existing ledger rows; fp-db has no matching root cause; new finding.

## Severity / SRA
REFERENCE AUDIT
- HackerOne applicable rule: Detailed Platform Standards — IDOR with unpredictable IDs uses AC:H unless the report demonstrates a reliable way to obtain the IDs. Here B legitimately sees the siteId as a collaborator in site list/getFull, so AC:L; PII threshold not triggered (no PII; synthetic canaries). Self-sign-up rule not applicable (B requires tenant account + admin-added collaborator listing, PR:L).
- Bugcrowd applicable VRT: Broken Access Control (BAC) > Insecure Direct Object References (IDOR) > View Sensitive Information(Iterable Object Identifiers), default P3. Alternative broader node considered: Broken Access Control (BAC) > Privilege Escalation (no leaf default in v1.19.1; not accurately labeled escalation to admin). Mapping note: exact bug is missing authorization on a site export operation returning protected text pages; the closest accurate leaf is IDOR > View Sensitive Information.
- VRT version/date: v1.19.1 (release 2026-07-08, verified via severity-audit.sh; local canonical ~/.bughunt/reference/vrt-v1.19.1.json).
- Relevant changelog change: v1.19.1 corrects deprecated SSRF mapping; v1.19 adds AD nodes and CVSS v4 support; no BAC/IDOR change.
- CVSS version: 3.1; vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N; score 6.5 (Medium).
- Platform-specific priority: P3 (proposed; program severity rubric = scope.txt#Ratings/Rewards; no severity cap in scope.json).
- Evidence supporting: B's zero-permission export contained 3 private-space canaries; same-actor REST/preview denied; A authorized control includes the space.
- Evidence that could lower: attacker needs collaborator listing and admin adding space; limited to one space; if data is low-sensitivity, C:L gives 4.3 (still Medium/P3 under CVSS but could be P4 under program judging). No evidence raises to P1/P2 (not mass, no takeover/RCE).
- Conflicts/ambiguities: VRT leaf's "Iterable Object Identifiers" label is approximate because attacker uses an accessible siteId rather than iterating IDs; we note the alternate IDOR variant "View Sensitive Information(Complex Object Identifiers GUID/UUID)" (P4) but the vulnerability is not ID guessing, it is a missing authorization check on a collection export. The chosen IDOR leaf gives the honest P3 ceiling for "view sensitive information".

FINAL SEVERITY
- Severity/Priority: P3 (proposed hypothesis; §64 engine determines final; confidence HIGH on existence, MEDIUM on severity).
- Exact rationale: cross-permission data disclosure of restricted Confluence pages within one site, demonstrated with controlled canaries; not mass or privileged takeover. References: ~/.bughunt/reference/vrt-v1.19.1.json, severity-audit.sh output 2026-12-18, H1 Detailed Platform Standards, CVSS 3.1.

## finding-report-triage (skill output)
## Verdict
- Disposition: Valid
- Valid security bug: yes
- Finding type: Demonstrated security impact (property violation demonstrated)
- Impact chain complete (Layer 3B): yes — violated property → private space pages → zero-permission collaborator export/read → demonstrated canary disclosure
- One-line reason: A zero-permission site collaborator obtains private space content through ZIP export while every interactive and REST content control denies the same user.

## Black-Box Impact
- Attacker: B (authenticated tenant member, listed site collaborator with all site permissions false)
- Authentication / privilege: Tenant user + collaborator listing; zero site permissions; no Confluence read permission on BHREST214432 (PR:L)
- Victim: A (site owner/Confluence admin, owner of private space BHREST214432)
- Target resource: private Confluence space BHREST214432 pages (3 synthetic canary pages)
- Unauthorized action: trigger site build/export and download full ZIP archive containing those pages
- Observable effect: ZIP SHA-256 62082e... contains BH_PRIVATE_CANARY_7c41d9, BH_PRIV_REC2_556165, BH_PRIV_REC3_556165 in bh-restricted-space-bhrest214432/* files
- Security property broken: Confluence space read authorization + zero-permission collaborator/publish permission boundary
- Scale: 1 site, 3 pages in 1 private space; could cover any restricted space selected into site scope
- Preconditions: attacker must be listed collaborator; admin must add private space to site scope; no publish permission needed
- Evidence strength: Strong — controlled cross-account canary data, REST 403/200 controls, preview differential, zero-permission state, archive hash.

## Impact Gate
- Real user affected: yes (controlled victim A's private content; same model as real site owner)
- Target-owned resource affected: yes (private Confluence space/pages)
- Sensitive data exposed: yes (restricted space content; synthetic canaries)
- Unauthorized state change: no (build/export creates archive; no content mutation)
- Internal/privileged resource reached: no
- Impact demonstrated or theoretical: demonstrated
- Reason: ZIP archive downloaded by B contains all private canaries; preview/rest deny B.

## Impact Classification (Layer 3B)
- Affected business asset / function: private Confluence space content published through Capable Sites and the site export/build function
- Security property/control violated: space-level read permission + zero-permission collaborator permission model
- Exact capability demonstrated by PoC: B calls deploy {mode:"zip"} then buildZipDownloadUrl and downloads full archive with 3 private pages
- Generalized attacker capability: a listed collaborator with no site permissions can read content of private spaces in site scope
- Concrete consequence: confidential Confluence content disclosed in bulk archive to an unauthorized collaborator; bypass remains after all permissions revoked
- Consequence tier: demonstrated
- Evidence proving consequence: zip_analysis.json, confirm_run.json, REST 403/200, preview controls
- Causally connected to tested behavior: yes
- Not attacker-controlled/self-created state: yes — private space/pages created by A and B cannot read them; B's export returns A's canaries
- Impact status: DEMONSTRATED
- Violation checklist (8 items): 8/8 passed
  1. reproducible technical behavior: yes (two independent runs, fresh run)
  2. identifiable security property: yes
  3. demonstrated attacker capability: yes
  4. demonstrated property violation: yes (canary disclosure across boundary)
  5. evidence cause: yes (two RPC calls + archive hash)
  6. not attacker-controlled/self-created: yes (A-owned private content; B denied in baseline)
  7. negative controls: yes (REST 403, previewPage 403, previewSite omission, deploy/promote denied, non-collab denied earlier)
  8. correct authorization/session context: yes (B's own session; zero permissions verified)
- Classification checklist (4 items): 4/4 passed (asset, demonstrated impact, causal evidence, honest status)
- Hypothetical impact used anywhere: no

## Logic Impact
- What attacker can do: download a complete static export containing private Confluence pages they cannot read in Confluence or preview, even with all site permissions removed
- Who is affected: site owner/admin and members of private spaces included in site scope
- Scale: one site/space (3 controlled pages); potentially any restricted space selected into scope
- Logic severity: Medium (P3)

## Bugcrowd VRT
- Leaf: Broken Access Control (BAC) > Insecure Direct Object References (IDOR) > View Sensitive Information(Iterable Object Identifiers)
- Priority: P3
- Confidence: approximate (mapping note above)
- Reason: cross-permission disclosure of sensitive content via missing server-side authorization on object/export operation; limited scope and preconditions cap at medium

## HackerOne CVSS
- Version: 3.1
- Vector: CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N
- Score: 6.5
- Band: Medium
- Asset cap applied: no
- AV: Network
- AC: Low (siteId known to collaborator; no guessing)
- PR: Low (tenant account + listed collaborator; zero site perms)
- UI: None
- S: Unchanged
- C: High (private space pages/attachments disclosed in bulk)
- I: None
- A: None

## Recommended
- Severity: P3 (proposed)
- Reason: demonstrated cross-permission sensitive-content disclosure; limited to one site/space and requires collaborator listing + admin scope addition; no account takeover or mass exfiltration
- Disagreements between Logic / VRT / CVSS: none material — all Medium/P3; VRT leaf label approximate but default P3 matches

## What Would Change the Rating
- Evidence that would raise severity: exposure across multiple tenants or a mass content set without collaborator-listing precondition; ability for unauthenticated/non-collaborator to export
- Evidence that would lower severity: authoritative product statement that all listed collaborators are intentionally authorized to read all site-scope content regardless of Confluence read permission and regardless of revocation (none found; UI/release notes say admins choose collaborator permissions; preview denies)
- Missing evidence required: independent refutation pass (recorded separately) and final §63 gate derivation

## Submission Decision
- Submit: yes (once §63 gate passes and report draft is built; not yet submitted)
- Why: executed cross-account canary disclosure with controls and reversible cleanup; in-scope app RPC
- Required additional proof: none for existence; §63 gate / report draft / video PoC (if reporting)

## Business-impact triage (§48.4)
Finding summary: Zero-permission site collaborator downloads private Confluence space content via Capable Sites ZIP export.
Validation status: valid
Reproduction steps and preconditions: see numbered reproduction steps above; B must be listed as site collaborator, admin adds private space BHREST214432 to site scope, not yet promoted; B all permissions false; no publish permission.
What the exploit actually does: B calls sites.confluence.site.deploy {mode:"zip"} and sites.confluence.site.buildZipDownloadUrl, downloads archive containing 3 private pages/canaries.
Affected users, data, or business processes: site owner A's private space pages (3 controlled pages; in production any restricted space pages selected into site scope) and site export process.
Real business impact: unauthorized disclosure of confidential Confluence content to a collaborator whose permissions were revoked/none; bypasses preview enforcement and publish-permission boundary.
Severity and confidence: P3 / HIGH existence confidence, MEDIUM severity confidence.
Recommended next action: confirm and file at stated severity after §63 gate.
rubric_version: unversioned
rubric_sha256: 6a84383bbb6b9e9db84c6a999d4535c30d0cc34d5866320b387e9edab7f58df1
business_model_sha256: 193337bfab49b92232d0746148299a7a9d84f76dcaafa6a93b150a18f3cc6f51
context_flag: OK
provisional: false
evidence_bar: MET
affected_record_count: 3
count_source: query
affected_record_query: evidence/zcode/h-capable-sites-export/count_affected.sh
affected_record_query_output: evidence/zcode/h-capable-sites-export/restricted_pages.out
redacted_sample: evidence/zcode/h-capable-sites-export/redacted_sample.txt
masking_method: synthetic canary values replaced with [REDACTED]; no personal data present
incident_class: none
proposed_transition: CONFIRMED
lead_confirm_required: false
evidence_owner: orchestrator
evidence_timebox: n/a
evidence_default_action: none
real_weakness: true
availability_test: NOT_RUN

baseline_reference: evidence/zcode/h-capable-sites-export/pairs/control_previewpage_denied.txt
alternative_explanations: documented page-restriction warning does not cover space-level restriction/no-promote; any-collaborator export not intended because UI/release define per-site permissions and deploy/promote deny publish-less collaborator; preview difference is permission-based not cache/config; content not already public and REST from B denies it
alternative_evidence_refs: evidence/zcode/h-capable-sites-export/captures/restricted_page_docs.md,evidence/zcode/h-capable-sites-export/captures/release_notes.md,evidence/zcode/h-capable-sites-export/captures/product_contract_ui.txt,evidence/rest/20261218T011002Z_confirm-06-rest-privpage-b_b_403.json,evidence/t2_relay/20261218T011006Z_confirm-08-b-previewpage-priv_b_200.json,evidence/t2_relay/20261218T011118Z_confirm-21-b-deploy-mode-denied_b_200.json,evidence/t2_relay/20261218T011012Z_confirm-10-b-previewsite-home_b_200.json,evidence/t2_relay/20261218T011015Z_confirm-11-a-previewsite-home_a_200.json

## Refutation (§71.6)
Independent refuter: fresh-context `triage-validator` subagent (no hunt history), evidence pack only, 2026-12-18.
Verdict: **STANDS** — refutation failed. The refuter confirmed: (a) the all-false collaborator permission state is a legitimate product state (setCollaborators accepted/persisted it; frontend defines roleNoneGranted; listMyEditableSiteIds still lists the site); (b) BHREST214432 space permissions include only A and B's REST read returns 403 "Space is restricted" (evidence/rest/20261217T223613Z_spaceperm-probe-BHREST214432_a_200.json, 20261217T223614Z_spaceperm-probe-permissions_a_200.json); (c) previewPage 403 and previewSite omission are permission-based (B vs A at same state/time, m3 and confirm pairs); (d) B's fresh deploy zip process returned all 3 restricted canaries; (e) B's deploy mode deploy/promote are denied for lack of publish permission, matching the UI publish-permission gate; (f) vendor docs address page restrictions on published sites, not space-level restrictions, zero-permission collaborators, or unpromoted scope.
Residual limits noted: intra-tenant data disclosure limited to spaces in site scope; attacker must be a listed collaborator; no cross-tenant/mass/ATO; vendor could argue export is an all-collaborator capability, but the app's own preview filtering and publish-permission denial contradict that; the finding is strongest for space-level restrictions (as tested), not page-level restrictions.

## Status
2026-12-18T01:22:02Z — candidate pending independent refutation verdict; not yet promoted to ledger.
