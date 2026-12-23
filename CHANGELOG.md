## 2026-12-23 (beta build 12 — blue read ticks persist after reopening a chat)

- /beta page updated to APK build 12 (versionCode 12, 55,508,759 bytes, sha256 503e6423…ba354efe):
  receipt columns (`read_at` / `delivered_at`) are ISO-8601 timestamps, but the chat mapper read
  `read_at` with a boolean parser, so a reopened chat showed double grey ticks instead of blue.
  Now parsed as timestamps with a regression unit test (96 tests). Served from
  `https://vibalk.com/downloads/VIBALK-beta-build12.apk`.

## 2026-12-23 (beta build 11 — WhatsApp-like messaging reliability)

- /beta page updated to APK build 11 (versionCode 11, 55,508,759 bytes, sha256 6b80fd5e…b2458c8):
  chat header resolves recipient immediately (local cache + `/api/v1/conversations/:id/peer` with
  exponential backoff, clear retry state instead of endless Loading), and a changed security code
  is surfaced with review/verify/accept actions (verified codes are never silently replaced).
  APK served from `https://vibalk.com/downloads/VIBALK-beta-build11.apk` (download name `VIBALK-beta.apk`; fresh path because Cloudflare edge had cached a 404 during the root switch).

## 2026-12-23 (beta build 10 — start chat after device change fix)

- /beta page updated to APK build 10 (versionCode 10, 55,492,375 bytes, sha256 255f1e93…29350f):
  fixes "Recipient not known yet" when starting a chat on a fresh installation / after the
  history boundary — the chat screen now resolves the peer via `GET /api/v1/conversations/:id/peer`
  and newly created conversations are listed immediately. APK served from
  `https://vibalk.com/downloads/VIBALK-beta-10.apk` (download name `VIBALK-beta.apk`; versioned path avoids the Cloudflare edge cache that ignores query strings).

## 2026-12-23 (beta build 9 — device migration & E2EE session)

- /beta page updated to APK build 9 (versionCode 9, 55,508,759 bytes, sha256 2f896d23…e133503):
  after clearing app data, reinstalling, or switching phones the chat history starts empty
  (server-side per-installation history boundary, nothing deleted for the other party),
  the previous device session is revoked automatically, and new messages keep working
  after the peer's identity key changes. APK served from
  `https://vibalk.com/downloads/VIBALK-beta.apk?v=9`.

# CHANGELOG

## 2026-12-23 (beta build 8 — call audio routing)

- /beta page updated to APK build 8 (versionCode 8, 55,508,759 bytes, sha256 8436b693…b2c0):
  call audio routes to Bluetooth/wired/USB headsets automatically and the in-call selector lets the
  user pick Phone / Speaker / Bluetooth device / Wired / USB. APK served from
  `https://vibalk.com/downloads/VIBALK-beta.apk?v=8`; site root `/srv/vibalk-www/20261222-221336`.
- Live verified: /beta 200 with build 8 + new sha, full APK download sha256 matches, home 200.

## 2026-12-23 (copy update)

- Removed the camera-drag hint from the Calls card ("Saat video call, geser tampilan kameramu…").
- Chat card now says messages/media are end-to-end encrypted; the Privacy lead replaces
  "tidak mengklaim enkripsi end-to-end" with the actual scope: private chat messages and media are
  end-to-end encrypted (PQXDH + Double Ratchet); public statuses and profiles are not; no identity
  verification claim remains.
- Site root moved to `/srv/vibalk-www/20261222-164709` (nginx `central-web` updated; backup
  `/root/central-web.bak.20261222-164709`). Live verified: home 200 with new copy and zero occurrences
  of the old sentence/claim; /beta 200; APK range request 206.

## 2026-12-23

- Added `/beta` — Beta Tester download page for Android (APK 0.1.0-beta build 7, 52,9 MB, Android 8.0+)
  with install steps and the SHA-256 of the APK. Footer "Informasi" now links to it and sitemap.xml lists it.
- APK is served same-origin from `https://vibalk.com/downloads/VIBALK-beta.apk` (nginx on the VPS mirror,
  `/etc/nginx/sites-available/central-web`; site root moved to `/srv/vibalk-www/20261222-164229`).
- Verified live: `/beta/` 200 with title "Beta Tester — Vibalk", homepage footer link present, APK HEAD 200
  with `application/vnd.android.package-archive` + attachment disposition, full download SHA-256 matches
  `508b569629a6a92fc653ec0fbf8afa043323a7e78b3c571fd37d0071bfbf86a1`.

## 2026-12-17

- Updated homepage SEO and social previews: Vibalk / Real people. Genuine vibes.
- Documented discovery, calls, status previews, rolling limits, anti-spam and quota data. Review src/activity.ts when settings change.

## 2026-12-16

- Replaced favicon with the Android launcher V path (#E0B973 on #0B0B0F); versioned URL avoids the stale favicon cache.
- Added simple.css: flat champagne/dark design, no gradients, blur, floating cards, animation, or remote fonts.
- Added /contact with Support@vibalk.com and a validated email-draft form. This is mailto, not a server-side delivery service. Mailbox delivery has not been tested.
- Check/build pass (9 static pages). Browser checks: homepage and contact have no overflow at 320/390/768/1440px; empty contact form fails native validation. Screenshot capture timed out; no Lighthouse score claimed.
- Fixed robots.txt sitemap reference to the actual sitemap.xml.


- Created initial Astro Cloudflare Pages website.
- Added landing page, legal pages, SEO files, security headers, and deployment documentation.
