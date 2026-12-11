# Optional shared leaderboard and private owner dashboard

## Current boundary

This release does not connect to Supabase. There is no shared score submission, remote analytics or authenticated dashboard. Scores and voluntarily supplied nicknames are local-only. `admin.html` exposes only a setup notice and no data. Do not treat a static hidden URL, JavaScript password or localStorage role as authentication.

`supabase/schema.sql` is a **review-required starting migration**, not a deploy-ready backend. It denies all anonymous database access and grants authenticated reads only to an explicitly enrolled owner. No client insert/update/delete policies exist. It has not been executed against a Supabase project in this release.

## Provisioning

1. Create a dedicated Supabase project. Keep database and service-role credentials in the Supabase secrets manager or server environment, never in GitHub, HTML, JavaScript, screenshots or local configuration committed to Git.
2. Review and apply the schema in staging. Public publishable keys are not secrets, but provide no authorization by themselves. Do not add any key to the static site until the APIs are deployed and tested.
3. Configure Supabase Auth with the owner's verified email, MFA, a precise redirect allowlist and no public owner enrollment. Use invite-only enrollment. Add the verified Auth user UUID to `portfolio_owners` from a trusted admin session. End users must not be able to write this table or set their own role through user metadata.
4. Build the owner login with the supported Supabase Auth flow. The future dashboard sends the signed-in access token to the server; the server validates it and checks the allowlist. Each sensitive database read must also be restricted by RLS. Log out must invalidate local session state. Do not store private dashboard results in public static files or shared caches.
5. Replace the `admin.html` notice only when authorization tests pass. Test anonymous access, authenticated non-owner access, forged claims, expired tokens and direct database/API queries. All must fail closed. Authentication UI alone is not security.

## Shared score submission

Do **not** accept a browser's claimed score as truth. The existing local game can be edited by visitors and is not an anti-cheat protocol. A future backend should:

- Issue a cryptographically random, expiring, single-use run token and seeded challenge with a server timestamp; bind the token to a short-lived run session, not a real-world identity.
- Accept a bounded jump input trace and protocol version. Replay the deterministic simulation server-side, compare the derived score, validate elapsed time, obstacle sequence, replay rate and allowed controls, and reject impossible or expired runs.
- Never trust a client secret or a signature generated with a key embedded in the browser. Fairness is best-effort even with replay validation; client automation can still play perfectly.
- Enforce request size, score range and nickname length before parsing expensive input. Trim nicknames; render as text. Validate Unicode and moderate abusive names. Avoid names implying endorsement.
- Rate limit run issuance and submissions at the edge (for example 5 run tokens/minute and 10 submissions/hour per short-lived rate-limit key). Derive a rotating HMAC from request IP only when necessary; never publish or persist raw IPs in analytics. Document any transient processing, retention, platform logs and legal requirements before launch.
- Use CAPTCHA only on suspicious traffic, short token TTLs, one-time nonce consumption, replay protection, CORS origin allowlists and server-side validation. CORS is not authorization. Add daily global limits and a kill switch.
- Insert validated scores through a server-only credential. Revoke unnecessary grants. Expose only an approved, bounded top-scores endpoint (nickname, score, date), never private events or user information. No unrestricted SQL endpoint.

Local scores must not be auto-uploaded. After a run, show the actual score, optional nickname, and a clear **Submit to shared leaderboard** action with an unchecked consent box explaining that the nickname/score becomes public. Keep playing and local-only saving available without consent. Use pseudonyms by default, never ask for real name, email, phone or location. Provide deletion guidance and retention terms. Add an expiring deletion token if visitors have no account.

## Aggregate analytics

Remote analytics need a separate, explicit opt-in, independent of leaderboard consent. Do not upload existing local counts. Collect only allowlisted event names: visit, project view (known project ID), Resume click, theme choice (known theme), game played. Do not send page query strings, arbitrary URLs, referrers, persistent visitor identifiers or fingerprint attributes. Without visitor identifiers, counts represent **events**, not unique visitors.

Aggregate into daily buckets on the server. Rate limit events, constrain dimensions, and do not allow arbitrary counter updates from clients. Suppress small groups if the dashboard could reveal individuals. Retain raw events only if necessary with a short documented period; prefer no raw-event storage. Restrict aggregate table reads to the owner. Review platform access logs separately.

The future dashboard can derive total games, submitted/approved scores, highest scores, voluntary nicknames, popular themes, aggregate project views, Resume clicks and visits. Display only actual data, explain consent-limited coverage, and use a genuine empty state. No seeded fake metrics.

## Release gate

- Apply RLS and grants in staging; use separate test identities to confirm denial.
- Test token replay, score tampering, impossible jump cadence, excessive score, malformed JSON, oversized bodies, nickname HTML and abuse limits.
- Test MFA/session expiration/logout and unauthorized direct endpoints.
- Exercise consent refusal, withdrawal and data deletion; update `privacy.html` with actual providers, purpose, retention and public fields.
- Test backend outage, offline play and request retries. Fail gracefully to local-only with a truthful status.
- Only then configure the frontend, deploy functions and enable shared features. Never expose a service-role key to make a failing RLS policy “work.”
