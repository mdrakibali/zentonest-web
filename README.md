<p align="center">
  <img src="public/images/logo.png" width="280" alt="ZentoNest logo" />
</p>

# ZentoNest

ZentoNest is a software design and development studio website with an admin workspace for publishing case studies, managing services and industry cards, and reviewing project inquiries.

| Surface | What it does |
| --- | --- |
| Public website | Presents the studio, its services, industries and case studies. The contact form sends briefs to the admin inbox. |
| Studio dashboard | Manages Case Studies, Services, Industries, Inquiries and the Studio Pipeline. |
| Editorial workflow | Saves drafts, publishes entries and uploads cover images. The original catalog ships as a D1 data migration with its existing URLs. |

## Stack

- **Application** React, TypeScript, vinext App Router and Vite
- **Design system** Tailwind CSS v4, shadcn/ui Base Nova and Lucide
- **Data and storage** Cloudflare D1 with Drizzle, private R2 buckets and a Workers Response Store
- **Authentication** Email and password, scrypt in a private Durable Object, revocable sessions and Cloudflare Email Service for recovery

## Run locally

Use a Node.js release supported by the Cloudflare CLI, such as Node.js 22.23.5, and install dependencies with the npm lockfile.

```sh
npm ci
npm run dev
```

`npm run dev` creates the local D1 database and applies pending migrations, including the website catalog. To set up the studio dashboard, create a private `.env.local-admin` file, set `ADMIN_EMAIL` to a local test address and use a password of 15–128 characters for `ADMIN_PASSWORD`. You can generate the values without printing the password.

```sh
node --input-type=module -e 'import { randomBytes } from "node:crypto"; import { writeFileSync } from "node:fs"; writeFileSync(".env.local-admin", "ADMIN_EMAIL=admin@zentonest.example\nADMIN_PASSWORD=" + randomBytes(24).toString("base64url") + "\n", { flag: "wx", mode: 0o600 });'
npm run db:migrate:local
npm run admin:create -- --local
npm run db:seed
```

Open [the public site](http://localhost:5173) or [studio sign-in](http://localhost:5173/login). The local Workers runtime saves password-reset emails to temporary files and reports their paths in the dev server log. Use the link from the simulated email to test the reset flow. Keep `ZENTONEST_APP_ORIGIN` aligned with your dev server if you change its port.

`npm run db:migrate:local` also prepares the database without starting Vite. Set `ZENTONEST_D1_ID` before running each local command if you use a different local database ID. The seed command adds demo projects and inquiries and preserves any edits when rerun.

## Publish website content

1. Sign in and choose **Case Studies**, **Services** or **Industries** from the sidebar.
2. Enter a title, choose a unique URL slug and save a draft. Slugs remain fixed after creation so published links keep working.
3. Complete the publishing fields. Case studies need a cover image with alt text. Images may be JPEG, PNG, WebP, AVIF or GIF and up to 5 MB.
4. Set visibility to **Published** and save. Return it to **Draft** to take it off the public site. Lower display order values appear first.

Case studies use structured sections for the brief, audience, challenges, features, scope, tools and results. Services update the home page, public directory, detail page and site navigation. Industry cards can appear in the industry grid, education cards or featured section. Upload covers and industry logos from their content editors. The site serves these images when their entries are published.

## Deploy to Cloudflare

Provision a private `zentonest-studio-media` bucket, a private `zentonest-content-media` bucket, and the `zentonest-response-store-cache-bodies` cache bucket. Enable Cloudflare Email Sending for the sender domain and verify the admin destination if the account restricts delivery to verified recipients.

| Variable | Use |
| --- | --- |
| `ZENTONEST_D1_ID` | UUID of the deployed `zentonest-studio` D1 database |
| `ZENTONEST_APP_ORIGIN` | Canonical HTTPS origin for password-reset links and the Worker’s custom domain |
| `ZENTONEST_RESET_FROM` | Sender address on the Cloudflare Email Sending domain |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for public page metadata |

Sign in with `npx cf auth login` and put the four production variables above in a private ignored `.env.zentonest-cloudflare` file. `npm run predeploy` and `npm run deploy` load it automatically. Store `ADMIN_EMAIL` and `ADMIN_PASSWORD` for initial account creation in a separate private ignored file such as `.env.production-admin`. Admin passwords are hashed before writing to D1. The provisioning file is needed only to create the account, and rerunning the command preserves its existing password. Password resets invalidate earlier sessions.

`npm run deploy` validates the four production variables before uploading the app Worker. It stops if the reset sender is a placeholder or the public URL differs from the app origin.

```sh
set -a
. ./.env.zentonest-cloudflare
set +a
npx cf d1 migrations apply "$ZENTONEST_D1_ID" --dir migrations
npm run admin:create -- --remote --env-file .env.production-admin
npm run build
npm run deploy:password
npm run deploy:response-store
npm run deploy -- --skip-build
```

## Verification

| Command | Purpose |
| --- | --- |
| `npm run format:check` | Check formatting |
| `npm run typecheck` | Check strict TypeScript |
| `npm run lint` | Run the project lint rules |
| `npm run build` | Build the application and auxiliary Workers |
| `npm run db:generate -- --name=<description>` | Generate a Drizzle migration after a schema change |
