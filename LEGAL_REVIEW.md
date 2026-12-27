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
- **TURN privacy/Data Safety closure (implemented 2026-12-27):** production `coturn` 4.6.1-2build2 remains relay-only (TLS valid to 2027-03-21, no SFU/recording; fresh STUN/ALLOCATE UDP/TCP/TLS passed, invalid credentials rejected). Founder final policy applied: dedicated `/var/log/vibalk-turn/turnserver.log` (no `syslog`, no verbose; `simple-log`/`no-stdout-log`/`new-log-timestamp`), operational logs **max 24h actual** (hourly rotation via rename+SIGHUP, rotated files pruned at 22h55m, timer 2 min), incident evidence **max 72h** in restricted `/var/lib/vibalk/turn-incident-evidence` (auto cleanup, timer), journald global untouched, cutover verified 0 new coturn app lines in journald; old journald history remains under journald rotation. Config backup `/opt/vibalk/backups/turn-privacy-20261227-101715`; scripts/timers deployed (`vibalk-turn-maintenance`, `vibalk-turn-monitor`). Audit scan: no secret/password/HMAC credential/SDP/media in log/state/alert/evidence; TURN auth-failure logs still contain full username `<epoch>:<user_uuid>` (stock coturn lacks masking; evaluated, not patched to avoid auth risk; mitigated by 24h retention/permissions). **Data Safety:** call audio/video content E2EE exempt/not collected; TURN metadata = **Collected (Diagnostics + User IDs), Not shared (self-hosted first-party), Not ephemeral**, purposes App functionality + Fraud prevention, security, and compliance; IP not used for location → not Location; legal review pending on Required/Optional (draft Optional), Device or other IDs for IP, and encrypted-in-transit question (TURN UDP/TCP control not TLS). Telegram owner-only incident summaries contain aggregated counts and required incident fields only; no raw logs/account UUID/full IP/credentials/content; queue delivery + recovery SENT verified; duplicate generic AI alert suppressed for `turn_*`. Two-device physical capture **NOT TESTED**. No public legal page changes; Privacy/Retention update pending Founder approval.
- **Account deletion:** in-app deletion works via Profile → Settings → Delete account; email requests go to `privacy@vibalk.com`; public website form is not implemented. Deletion effects and retained records are described in the published Account Deletion Policy and Data Retention Policy.
- **Data retention:** only implemented periods (24-hour quota records and 24-hour status display) are stated as fixed durations; other categories are purpose-based without invented durations. Founder/legal may add fixed periods later if required.
- **Retention/backups:** backup purge timing is described as following the applicable backup cycle; no fixed backup period was invented.

## Implementation statements verified for legal copy

- Private chat text/photos/voice notes: Olm E2EE, chat media AES-256-GCM per-file key, Olm has no post-quantum protection currently. Profiles and public statuses are not E2EE; reported messages can be moderation evidence.
- Calls: WebRTC DTLS-SRTP with Olm-sealed signalling; VIBALK has no call recording feature. Runtime TURN verification (2026-12-27) confirmed production coturn is relay-only with short-lived HMAC credentials, no SFU/recording process, and working UDP/TCP/TLS allocations; coturn metadata (including TURN username on auth failure) is logged only to the dedicated coturn file with max 24h retention (incident evidence max 72h), no media content/secret/password/credential. Public legal copy does not claim a runtime audit result; it states DTLS-SRTP/Olm and no call recording. Founder completed physical two-device functional voice/video calls on 2026-12-27 (PASS); relay-only, DTLS fingerprint, and packet capture remain NOT TESTED.
- Location: optional profile location (city/region/country sent), Nearby/Discover with device permission, Meet proximity verification, chat location sealed E2EE, no background location; username search without GPS.
- Face/photo review is manual admin review, not identity or age verification; Trust Rank is a reputation indicator, not a safety guarantee.
- No in-app purchases, no user-to-user payments, no Advertising ID-based ads.
- Old statement that chat is persisted plaintext is obsolete and has been removed/corrected.

## Before future changes

- Keep all six documents and both languages consistent when features, data flows, retention, or providers change.
- Obtain Founder/legal approval and update the Effective Date for any material change.
- Re-run build/check, verify live HTTP 200, links, emails, and mobile layout; back up production legal pages before deployment.
