# Vibalk Official Website

Static Astro site for Cloudflare Pages. Project root: `D:/vibalk/Cloudflare`.

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

Build output is `dist/`. The site uses only static HTML/CSS and is compatible with Cloudflare Pages Direct Upload or Git integration.

## Contact and visual identity

The favicon uses the exact Android launcher foreground path and colors from `android/app/src/main/res/drawable/ic_launcher_*.xml`. The active stylesheet is `src/styles/simple.css`; legacy global.css is not imported. Website rendering uses flat surfaces without blur, gradients, animation, external fonts, or hero image downloads.

`/contact` prepares a mailto draft addressed to **Support@vibalk.com** with name, reply email, topic and message. It does not send or persist messages on the website server. The sender needs a configured email application. Direct website delivery still requires a server-side mail provider and abuse protection; receiving-mailbox operation has not been tested.

## Content status

Legal pages are public drafts grounded in the current Vibalk repository. They intentionally mark missing owner contacts, retention periods, legal entity, and account-deletion endpoint instead of inventing them.
