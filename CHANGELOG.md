# CHANGELOG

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
