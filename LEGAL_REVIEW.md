# LEGAL_REVIEW.md

Status: **publication blocker**. These documents are working drafts, not legal advice.

## Founder legal decisions (2026-12-27, initial configuration)

- Legal Operator: **Haerul Muta’aly**
- Brand: **VIBALK**
- Legal Entity: **Individual Developer** (belum ada badan hukum)
- Jurisdiction: **Indonesia**
- Governing Law: **Hukum Republik Indonesia**
- General Contact: **support@vibalk.com** (dipakai di halaman publik)
- Privacy Contact: **privacy@vibalk.com** — usulan; aktifkan/uji mailbox sebelum dipublikasikan
- Child Safety Contact: **safety@vibalk.com** — usulan; aktifkan/uji mailbox sebelum dipublikasikan
- Security Contact: **security@vibalk.com** — usulan; aktifkan/uji mailbox sebelum dipublikasikan
- Minimum Age: **18 tahun**
- Effective Date: **belum ditentukan**
- Business Address: **belum ditentukan**

## Confirm before publication

- Registered business address, effective dates, and approval owner.
- Activate and test `privacy@vibalk.com`, `safety@vibalk.com`, `security@vibalk.com` before showing them anywhere publicly; the public site currently uses only `Support@vibalk.com`.
- Exact Google Play Data Safety declarations (E2EE/report evidence, FCM `peer_id` as User IDs, TURN/coturn runtime verification, retention) and third-party processors.
- Age assurance and underage handling; current product target is 18+.
- Account deletion endpoint, ownership verification, server-side validation, rate limiting, processing period, and confirmation behavior.
- Retention periods for account, profile, location, activity, messages, reports, moderation, security logs, backups, and face-review photos.
- Appeal process and operational moderation contacts/SLA.

## Known implementation constraints

- Face review is not identity or age verification.
- Private chat text, photos, and voice notes use Olm E2EE / AES-256-GCM; public profiles and statuses are not E2EE, and reported messages may be included as moderation evidence. Earlier statement here that chat is plaintext is obsolete.
- OTP delivery is a development log provider, not production SMS/WhatsApp/Telegram.
- Public website deletion form is not implemented; account deletion page uses email request.
- No official app-store URL is configured yet.

Legal counsel and the Vibalk owner must approve final text before publication or Google Play submission.
