# Cloudflare deployment

## Workers Builds: vibalk-website

Run from the repository root containing `package.json` and `wrangler.jsonc`.
Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
The Worker serves static assets from `./dist` without a server entry point.
Test locally without publishing: `npm run build && npx wrangler deploy --dry-run`.
Only publish after owner approval and legal review.

## Alternative: Cloudflare Pages

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- **Deploy command: leave empty** — Cloudflare Pages deploys the build output automatically.
- Production domain: `https://vibalk.com`
- Do not use `npx wrangler deploy` in the Pages project. That is a Workers deployment command and requires a Worker entry point or an explicit assets configuration.
- No deployment or DNS changes are performed by this project.

For Direct Upload, build locally and upload `dist/`. For Git deployment, set the repository root to this project and production branch to `main`. Configure the custom domain in Cloudflare Pages after legal review and owner approval.

Before launch verify all six legal URLs, headers, sitemap, canonical URLs, and account-deletion workflow. Do not publish the current draft legal text without approval.
