# LEGAL_REVIEW.md

Status: **Founder-approved legal documents (27 Desember 2026)** — implemented on vibalk.com in Indonesian and English. This file records decisions and remaining operational/legal notes; it is not a legal opinion.

## Founder legal decisions (final, 2026-12-27)

- Legal Operator: **Haerul Muta’aly**
- Brand: **VIBALK**
- Legal Entity: **Individual Developer** (belum ada badan hukum)
- Business Location: **Subang, Jawa Barat, Indonesia**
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

- **Address disclosure:** Only `Subang, Jawa Barat, Indonesia` was supplied/approved. No street address, legal entity registration number, or business registration number was invented. Google Play public profile for a personal/free app generally shows developer email and country; Play Console account verification still requires the legal address in the account/payment profile; paid apps/IAP or EU DSA trader status may require displaying a full address/phone; Indonesian PDP guidance expects controller identity and address/contact. If counsel or Play Console requires a full street address, Founder must supply it before updating the pages/account.
- **Data Safety runtime verification:** call audio/video E2EE classification is supported by code review (WebRTC P2P/TURN, sealed signalling, no recording/media server in app/backend), but production coturn configuration, log retention, and a two-device packet capture have not been verified. Do not finalize the Data Safety audio/call row until that runtime check is done.
- **Account deletion:** in-app deletion works via Profile → Settings → Delete account; email requests go to `privacy@vibalk.com`; public website form is not implemented. Deletion effects and retained records are described in the published Account Deletion Policy and Data Retention Policy.
- **Data retention:** only implemented periods (24-hour quota records and 24-hour status display) are stated as fixed durations; other categories are purpose-based without invented durations. Founder/legal may add fixed periods later if required.
- **Retention/backups:** backup purge timing is described as following the applicable backup cycle; no fixed backup period was invented.

## Implementation statements verified for legal copy

- Private chat text/photos/voice notes: Olm E2EE, chat media AES-256-GCM per-file key, Olm has no post-quantum protection currently. Profiles and public statuses are not E2EE; reported messages can be moderation evidence.
- Calls: WebRTC DTLS-SRTP with Olm-sealed signalling; VIBALK has no call recording feature. No runtime TURN audit is claimed.
- Location: optional profile location (city/region/country sent), Nearby/Discover with device permission, Meet proximity verification, chat location sealed E2EE, no background location; username search without GPS.
- Face/photo review is manual admin review, not identity or age verification; Trust Rank is a reputation indicator, not a safety guarantee.
- No in-app purchases, no user-to-user payments, no Advertising ID-based ads.
- Old statement that chat is persisted plaintext is obsolete and has been removed/corrected.

## Before future changes

- Keep all six documents and both languages consistent when features, data flows, retention, or providers change.
- Obtain Founder/legal approval and update the Effective Date for any material change.
- Re-run build/check, verify live HTTP 200, links, emails, and mobile layout; back up production legal pages before deployment.
