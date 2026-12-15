# Cloudflare Pages Deployment

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- **Deploy command: leave empty** — Cloudflare Pages deploys the build output automatically.
- Production domain: `https://vibalk.com`
- Do not use `npx wrangler deploy` in the Pages project. That is a Workers deployment command and requires a Worker entry point or an explicit assets configuration.
- No deployment or DNS changes are performed by this project.

For Direct Upload, build locally and upload `dist/`. For Git deployment, set the repository root to this project and production branch to `main`. Configure the custom domain in Cloudflare Pages after legal review and owner approval.

Before launch verify all six legal URLs, headers, sitemap, canonical URLs, and account-deletion workflow. Do not publish the current draft legal text without approval.
