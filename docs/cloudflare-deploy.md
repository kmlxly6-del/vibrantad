# Cloudflare Deployment Notes

This repo now includes a lightweight CMS for `/admin` with local JSON storage for development. The public `/blog` pages and the admin dashboard use the same storage layer.

## Current status

- Local development persists articles into `data/blog-posts.generated.json`
- Local media uploads persist into `public/uploads/blog`
- Login uses `CMS_USERS_JSON` and `CMS_SESSION_SECRET`
- Local development falls back to demo users only when `NODE_ENV !== "production"`
- Cover image fields now support direct upload through `/api/admin/media`
- `.dev.vars` is set up for local Cloudflare-style development with local storage drivers

## Recommended production stack

- Deploy the Next.js app to Cloudflare Workers using the OpenNext adapter
- Store blog content in D1
- Store uploaded media in R2
- Keep internal team users either:
  - in `CMS_USERS_JSON` temporarily, or
  - later moved into `cms_users` in D1

## Initial D1 schema

Use [cloudflare/d1/0001_initial.sql](/Volumes/kmlxly/Projek_Dev/vibrantad-redesign/cloudflare/d1/0001_initial.sql:1) as the starting migration.

## Wrangler config

The repo now also includes a ready-to-edit [wrangler.jsonc](/Volumes/kmlxly/Projek_Dev/vibrantad-redesign/wrangler.jsonc:1). Replace the placeholder D1 database ID before preview or deploy.

By default, the committed `wrangler.jsonc` keeps local drivers enabled so `npm run preview` can work before real Cloudflare resource IDs are attached.

## Storage drivers

- `CMS_STORAGE_DRIVER=local` uses `data/blog-posts.generated.json`
- `CMS_STORAGE_DRIVER=d1` uses the Cloudflare D1 REST API with:
  - `CLOUDFLARE_ACCOUNT_ID`
  - `CLOUDFLARE_D1_DATABASE_ID`
  - `CLOUDFLARE_D1_API_TOKEN`

## Media drivers

- `CMS_MEDIA_DRIVER=local` stores uploaded assets in `public/uploads/blog`
- `CMS_MEDIA_DRIVER=r2` stores uploaded assets in the `MEDIA_BUCKET` binding and serves them through `/api/media/[...key]`

## Installed tooling

The Cloudflare adapter dependencies are already installed, and `package.json` now includes:

- `npm run preview`
- `npm run deploy`
- `npm run cf-typegen`

There is also a checked-in [`.dev.vars.example`](/Volumes/kmlxly/Projek_Dev/vibrantad-redesign/.dev.vars.example:1) plus a local `.dev.vars` for this workspace.

## D1 and R2 setup checklist

1. Create a D1 database named `vibrantad-cms`
2. Run the SQL migration from `cloudflare/d1/0001_initial.sql`
3. Create an R2 bucket named `vibrantad-media`
4. Uncomment and fill the D1 and R2 bindings inside `wrangler.jsonc`
5. Set production values for `CMS_SESSION_SECRET` and `CMS_USERS_JSON`
6. Set `CMS_STORAGE_DRIVER=d1` and `CMS_MEDIA_DRIVER=r2` for deployed environments

## Next step to finish Cloudflare persistence

The app is already structured so the local JSON storage can be swapped for a D1-backed repository. The next implementation pass is:

1. Run `npm run cf-typegen` after finalizing bindings if you want generated env typings
2. Preview with `npm run preview` in the Workers runtime once the real binding IDs are filled
3. Optionally move CMS users from `CMS_USERS_JSON` into D1 for centralized role management
