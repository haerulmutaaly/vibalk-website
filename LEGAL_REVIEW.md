# LEGAL_REVIEW.md

Status: **Founder-approved legal documents (27 Desember 2026)** — implemented on vibalk.com in Indonesian and English. This file records decisions and remaining operational/legal notes; it is not a legal opinion.

## Founder legal decisions (final, 2026-12-27)

- Legal Operator: **Haerul Muta’aly**
- Brand: **VIBALK**
- Legal Entity: **Individual Developer** (belum ada badan hukum)
- Business Location: **Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia**
- Jurisdiction: **Indonesia**
- Governing Law: **Hukum Republik Indonesia**
- Effective Date: **27 Desember 2026** (ID) / **27 December 2026** (EN)
- Minimum Age: **18+**
- General Support: **support@vibalk.com** — **Active — Inbound Delivery Verified by Founder**
- Privacy: **privacy@vibalk.com** — **Active — Inbound Delivery Verified by Founder**
- Child Safety: **safety@vibalk.com** — **Active — Inbound Delivery Verified by Founder**
- Security: **security@vibalk.com** — **Active — Inbound Delivery Verified by Founder**
- Legal: **legal@vibalk.com** — **Active — Inbound Delivery Verified by Founder**

Email status note: all five inboxes were tested by Founder with real inbound delivery through Cloudflare Email Routing. **Outbound SMTP is not active/verified and must not be claimed.**

## Published legal pages

- Indonesian: `https://vibalk.com/legal/{privacy-policy,terms-of-service,community-guidelines,child-safety,account-deletion,data-retention}/`
- English: `https://vibalk.com/en/legal/{privacy-policy,terms-of-service,community-guidelines,child-safety,account-deletion,data-retention}/`

All twelve pages were deployed on 2026-12-27, verified HTTP 200, with language switcher, consistent Effective Date, working email addresses, and mobile layout checks.

## Remaining notes (not blockers to the published pages)

- **Address disclosure (resolved 2026-12-27):** Founder supplied official NIB data (OSS, issued 27 December 2026). Published address follows NIB: **Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia** (EN: **Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia**). No street name was invented because NIB lists none. NIB also records business name `VIBALK DIGITAL TECHNOLOGY` and Skala Kegiatan Usaha `Usaha Mikro`; legal-entity wording remains **Individual Developer** per the earlier Founder decision pending confirmation. The NIB number is not published on the public pages.
- **Data Safety runtime verification & TURN privacy closure (2026-12-27, read-only):** production `coturn` 4.6.1-2build2 is active with `use-auth-secret`, TLS valid to 2027-03-21, relay 49160–49200, quotas, private/metadata peer denials, `no-cli`/`no-dtls`/`no-tcp-relay`; backend runtime env uses `turn.vibalk.com` UDP/TCP/TLS + STUN with TTL 600; no SFU/recording process found; fresh STUN and authenticated ALLOCATE tests (UDP/TCP/TLS) succeeded and invalid credentials were rejected. Call media content qualifies for Google Play's E2EE exemption (not collected): DTLS-SRTP peer/TURN relay, SDP/ICE sealed with Olm, no recording/SFU. **Two-device physical call tests and packet capture are NOT TESTED.** **TURN metadata is collected, not ephemeral:** coturn logs to persistent journald (snapshot 7 days: 1,510 lines; 585 ERROR; 58 auth failures; 292 socket errors; 58 auth-failure lines show the full TURN username `<epoch>:<user_uuid>`, 26 containing account UUIDs; client IP/port, session ID, timestamps; no media/SDP; no `static-auth-secret`, password, or HMAC credential/TURN credential in logs; backend journal and `/var/log/vibalk`, `/var/log/nginx` scans found no TURN secret). Under Google Play Data Safety definitions, classify metadata as **Collected: Diagnostics + User IDs**, **Not shared** (self-hosted first party; VPS provider as service provider), **Not ephemeral**, purpose App functionality + Fraud prevention, security, and compliance. IP address is not used for location inference (do not declare Location); legal review pending on Required/Optional, Device or other IDs if IP is treated as device identifier, and the encrypted-in-transit question because TURN UDP/TCP control is not TLS. **Proposed retention (PENDING FOUNDER APPROVAL; not applied):** move coturn logging to `/var/log/vibalk-turn/turnserver.log` with `simple-log`/`no-stdout-log`, logrotate daily `rotate 7`/`maxage 7`, SIGHUP reset; operational logs max 7 days; security incident evidence max 30 days in restricted separate storage; do not change global journald (historical coturn journal entries remain subject to journald rotation). SOP draft `SOP-DS-001` and two-device test plan prepared; no production config, E2EE, Android, backend, DNS, database, or published legal page changed. Full report: `TURN Privacy and Data Safety Closure 2026-12-27.md`.
- **Account deletion:** in-app deletion works via Profile → Settings → Delete account; email requests go to `privacy@vibalk.com`; public website form is not implemented. Deletion effects and retained records are described in the published Account Deletion Policy and Data Retention Policy.
- **Data retention:** only implemented periods (24-hour quota records and 24-hour status display) are stated as fixed durations; other categories are purpose-based without invented durations. Founder/legal may add fixed periods later if required.
- **Retention/backups:** backup purge timing is described as following the applicable backup cycle; no fixed backup period was invented.

## Implementation statements verified for legal copy

- Private chat text/photos/voice notes: Olm E2EE, chat media AES-256-GCM per-file key, Olm has no post-quantum protection currently. Profiles and public statuses are not E2EE; reported messages can be moderation evidence.
- Calls: WebRTC DTLS-SRTP with Olm-sealed signalling; VIBALK has no call recording feature. Runtime TURN verification (2026-12-27) confirmed production coturn is relay-only with short-lived HMAC credentials, no SFU/recording process, and working UDP/TCP/TLS allocations; TURN connection metadata (including full TURN username on auth failure) is logged to persistent journald (no media content/secret/password/credential). Public legal copy does not claim a runtime audit result; it states DTLS-SRTP/Olm and no call recording. Two-device physical verification is NOT TESTED; log retention proposal is PENDING FOUNDER APPROVAL.
- Location: optional profile location (city/region/country sent), Nearby/Discover with device permission, Meet proximity verification, chat location sealed E2EE, no background location; username search without GPS.
- Face/photo review is manual admin review, not identity or age verification; Trust Rank is a reputation indicator, not a safety guarantee.
- No in-app purchases, no user-to-user payments, no Advertising ID-based ads.
- Old statement that chat is persisted plaintext is obsolete and has been removed/corrected.

## Before future changes

- Keep all six documents and both languages consistent when features, data flows, retention, or providers change.
- Obtain Founder/legal approval and update the Effective Date for any material change.
- Re-run build/check, verify live HTTP 200, links, emails, and mobile layout; back up production legal pages before deployment.
