# Coverage plan — capable

Generated: 2026-12-17T03:02:59.861933+00:00

Classes: 99 · confirmed: 0 · tested negative: 0 · blocked: 0 · untested: 99 · open gaps: 99
Surface inventory: EMPTY (0 endpoints, 0 object-bearing)

## Next coverage tasks

1. **sql-injection** — UNTESTED; priority: P1/P2-focus; skills: hunt-sqli; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: params, JSON/body, search, login, ORDER BY/UNION/boolean/time
2. **account-takeover** — UNTESTED; priority: P1/P2-focus; skills: hunt-ato, hunt-auth-bypass, hunt-forgot-password, hunt-mfa-bypass, hunt-oauth, hunt-session; gaps: auth=anon, auth=user, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Login, reset, MFA/recovery, OAuth identity binding, registration, and session workflows.
3. **command-injection** — UNTESTED; priority: P1/P2-focus; skills: hunt-rce; gaps: auth=user, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: shell sinks, filename/format params, callbacks
4. **rce** — UNTESTED; priority: P1/P2-focus; skills: hunt-rce; gaps: auth=user, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Execute a harmless read-only marker such as ls or id and preserve output plus a non-execution control.
5. **broken-access-control** — UNTESTED; priority: P1/P2-focus; skills: hunt-auth-bypass, hunt-idor; gaps: auth=anon, auth=user, auth=other-user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: every object endpoint and role boundary
6. **idor-bola** — UNTESTED; priority: P1/P2-focus; skills: hunt-idor; gaps: auth=anon, auth=user, auth=other-user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: object ids in path/body/query; read and write separately
7. **bfla-function-authz** — UNTESTED; priority: P1/P2-focus; skills: hunt-auth-bypass; gaps: auth=anon, auth=user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: every privileged function/route
8. **tenant-isolation** — UNTESTED; priority: P1/P2-focus; skills: saikorag-access-control, hunt-idor; gaps: auth=user, auth=other-user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: tenant/org ids in tokens and objects
9. **admin-access** — UNTESTED; priority: P1/P2-focus; skills: hunt-auth-bypass; gaps: auth=user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: admin routes, UI sections, API prefixes
10. **fintech-graphql** — UNTESTED; priority: P1/P2-focus; skills: hunt-fintech-graphql; gaps: auth=user, auth=admin, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: Use controlled accounts and non-settling fixtures to prove transaction authorization or invariant failure.
11. **nextjs-authz** — UNTESTED; priority: P1/P2-focus; skills: hunt-nextjs; gaps: auth=anon, auth=user, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: Compare protected route or server-action behavior across controlled roles and records.
12. **sharepoint-exposure** — UNTESTED; priority: P1/P2-focus; skills: hunt-sharepoint; gaps: auth=anon, auth=user, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: Verify access to a controlled SharePoint resource across the expected role boundary.
13. **spa-api-authorization** — UNTESTED; priority: P1/P2-focus; skills: hunt-spa-api; gaps: auth=anon, auth=user, operation=read, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: Derive a route from the in-scope client bundle, then test server authorization with controlled objects.
14. **mass-assignment** — UNTESTED; priority: P1/P2-focus; skills: api-security, hunt-api-misconfig; gaps: auth=anon, auth=user, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: registration/profile/update bodies; role/owner fields
15. **priv-esc** — UNTESTED; priority: P1/P2-focus; skills: hunt-auth-bypass; gaps: auth=user, auth=admin, operation=write, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: role/tenant fields, admin actions
16. **rag-tenant-isolation** — UNTESTED; priority: P1/P2-focus; skills: hunt-rag-vector; gaps: auth=user, operation=read, surface=second object surface, authz-cells=no object-level cells, open-cell=program-wide any any [UNKNOWN]
   - discovery: Query with controlled tenant canaries and prove cross-tenant retrieval without accessing real user content.
17. **vcenter-exposure** — UNTESTED; priority: P1/P2-focus; skills: vmware-vcenter-attack; gaps: auth=anon, auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: unauthenticated management, role boundary, version-specific exposure
18. **active-directory-authz** — UNTESTED; priority: P1/P2-focus; skills: ad-attacker; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: ACL boundary, delegated rights, group membership
19. **auth-bypass** — UNTESTED; priority: P1/P2-focus; skills: hunt-auth-bypass; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: login, SSO, legacy auth, route guards
20. **cicd-security** — UNTESTED; priority: P1/P2-focus; skills: hunt-cicd; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Prove unauthorized pipeline, runner, artifact, or repository capability in an explicitly in-scope test project.
21. **cloud-iam-escalation** — UNTESTED; priority: P1/P2-focus; skills: cloud-iam-deep; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: role assumption, policy reachability, canary access
22. **cloud-misconfiguration** — UNTESTED; priority: P1/P2-focus; skills: hunt-cloud-misconfig; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Use a controlled canary object to prove unintended cloud access; do not enumerate or retrieve third-party data.
23. **entra-identity-control** — UNTESTED; priority: P1/P2-focus; skills: m365-entra-attack; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: role assignment, consent, auth policy
24. **grpc** — UNTESTED; priority: P1/P2-focus; skills: hunt-grpc; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Compare authorized and unauthorized access to a discovered RPC using controlled records.
25. **jwt-token** — UNTESTED; priority: P1/P2-focus; skills: hunt-jwt-crypto; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: JWT headers/claims, key files, JWKS, algorithm handling
26. **kubernetes-exposure** — UNTESTED; priority: P1/P2-focus; skills: hunt-k8s; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Verify a bounded read-only control-plane capability or a controlled authorization boundary.
27. **nosql-injection** — UNTESTED; priority: P1/P2-focus; skills: hunt-nosqli; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: JSON operators, $ne/$regex/$where, array/object type confusion
28. **okta-authentication** — UNTESTED; priority: P1/P2-focus; skills: okta-attack; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: factor binding, redirect, account enumeration
29. **shadow-api** — UNTESTED; priority: P1/P2-focus; skills: hunt-shadow-api; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: old versions, swagger, JS routes
30. **token-economic-control** — UNTESTED; priority: P1/P2-focus; skills: meme-coin-audit; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: mint authority, sell restrictions, liquidity control
31. **ui-backend-authorization** — UNTESTED; priority: P1/P2-focus; skills: hunt-spa-api; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: hidden/disabled action, alternate API, role mismatch
32. **vpn-appliance-exposure** — UNTESTED; priority: P1/P2-focus; skills: enterprise-vpn-attack; gaps: auth=anon, auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: pre-auth exposure, auth boundary, patch-specific condition
33. **web3-contract-security** — UNTESTED; priority: P1/P2-focus; skills: web3-audit; gaps: auth=user, auth=admin, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: authorization, accounting, reentrancy, oracle invariant
34. **b2b-ssrf** — UNTESTED; priority: P1/P2-focus; skills: hunt-ssrf; gaps: auth=user, auth=admin, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: B2B order/import/URL fields
35. **business-logic** — UNTESTED; priority: P1/P2-focus; skills: hunt-business-logic; gaps: auth=user, auth=admin, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: cart/checkout/upgrade/coupon/workflow
36. **container-escape** — UNTESTED; priority: P1/P2-focus; skills: container-breakout; gaps: auth=user, operation=read, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: container capability boundary, mounted host path, runtime policy
37. **password-reset** — UNTESTED; priority: P1/P2-focus; skills: hunt-forgot-password; gaps: auth=anon, auth=user, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: reset request/confirm, security question, token binding
38. **registration-abuse** — UNTESTED; priority: P1/P2-focus; skills: hunt-ato; gaps: auth=anon, auth=user, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: Use controlled test identities to prove unauthorized account or entitlement control.
39. **session-management** — UNTESTED; priority: P1/P2-focus; skills: hunt-session; gaps: auth=user, auth=admin, operation=write, open-cell=program-wide any any [UNKNOWN]
   - discovery: cookies, logout, refresh, fixation
40. **springboot-actuator-exposure** — UNTESTED; priority: P1/P2-focus; skills: hunt-springboot; gaps: auth=anon, auth=user, operation=read, open-cell=program-wide any any [UNKNOWN]
   - discovery: Check harmless actuator metadata endpoints; use a controlled canary and never dump secrets.
