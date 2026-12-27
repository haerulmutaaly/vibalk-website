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
- **Data Safety runtime verification (2026-12-27):** production `coturn` 4.6.1-2build2 is active on the VPS with `use-auth-secret`, TLS certificate valid to 2027-03-21, relay range 49160–49200, quotas, private/metadata peer denials, `no-cli`/`no-dtls`/`no-tcp-relay`; backend runtime env points to `turn.vibalk.com` UDP/TCP/TLS + STUN `turn.vibalk.com:3478` with TTL 600; no SFU/other media server or recording process was found; fresh STUN and authenticated TURN allocation tests (UDP/TCP/TLS) succeeded and invalid credentials were rejected. Call media content qualifies as E2EE relay-only and is not recorded. **Caveat:** coturn connection metadata is persisted in journald (1,492 lines in 7 days included client IP/port, session ID, timestamp and masked username; no media content; no explicit MaxRetentionSec/SystemMaxUse; journal directory ±228 MB). Do not claim TURN metadata is fully ephemeral or that no logs exist; assess whether server connection metadata needs a Diagnostics/Data Safety disclosure. A two-device media packet capture was not performed.
- **Account deletion:** in-app deletion works via Profile → Settings → Delete account; email requests go to `privacy@vibalk.com`; public website form is not implemented. Deletion effects and retained records are described in the published Account Deletion Policy and Data Retention Policy.
- **Data retention:** only implemented periods (24-hour quota records and 24-hour status display) are stated as fixed durations; other categories are purpose-based without invented durations. Founder/legal may add fixed periods later if required.
- **Retention/backups:** backup purge timing is described as following the applicable backup cycle; no fixed backup period was invented.

## Implementation statements verified for legal copy

- Private chat text/photos/voice notes: Olm E2EE, chat media AES-256-GCM per-file key, Olm has no post-quantum protection currently. Profiles and public statuses are not E2EE; reported messages can be moderation evidence.
- Calls: WebRTC DTLS-SRTP with Olm-sealed signalling; VIBALK has no call recording feature. Runtime TURN verification (2026-12-27) confirmed production coturn is relay-only with short-lived HMAC credentials, no SFU/recording process, and working UDP/TCP/TLS allocations; connection metadata is logged to persistent journald (no media content). Public legal copy does not claim a runtime audit result; it states DTLS-SRTP/Olm and no call recording.
- Location: optional profile location (city/region/country sent), Nearby/Discover with device permission, Meet proximity verification, chat location sealed E2EE, no background location; username search without GPS.
- Face/photo review is manual admin review, not identity or age verification; Trust Rank is a reputation indicator, not a safety guarantee.
- No in-app purchases, no user-to-user payments, no Advertising ID-based ads.
- Old statement that chat is persisted plaintext is obsolete and has been removed/corrected.

## Before future changes

- Keep all six documents and both languages consistent when features, data flows, retention, or providers change.
- Obtain Founder/legal approval and update the Effective Date for any material change.
- Re-run build/check, verify live HTTP 200, links, emails, and mobile layout; back up production legal pages before deployment.
