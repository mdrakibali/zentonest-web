# Zentonest

Frontend application built with **vinext**, **Vite**, **Cloudflare Workers**, **Tailwind CSS v4**, and **shadcn/ui** (`base-nova`).

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Build for production
- `npm run start` — Preview production build
- `npm run typecheck` — Run TypeScript type checking
- `npm run lint` — Run vinext linter
- `npm run format` — Format codebase with Prettier
- `npm run deploy` — Deploy to Cloudflare Workers


## Studio admin

`/login` opens the studio workspace at `/dashboard`. Projects are internal pipeline records. The public contact form creates inquiries. The media library stores images and PDFs up to 5 MB in a private R2 bucket. Sign-in uses a single studio access key and a revocable eight-hour session.

### Local Workers setup

Use Node.js 22.23 or a newer version supported by the installed Cloudflare CLI.

Create an ignored `.dev.vars` file with `ADMIN_ACCESS_KEY` set to a random value of at least 32 characters. The following command creates it with restricted permissions and preserves an existing file.

```sh
node --input-type=module -e 'import { writeFileSync } from "node:fs"; import { randomBytes } from "node:crypto"; writeFileSync(".dev.vars", "ADMIN_ACCESS_KEY=" + randomBytes(32).toString("hex") + "\n", { flag: "wx", mode: 0o600 });'
```

Use a fixed UUID for the D1 emulator. Keep the same value when applying migrations and starting Vite so both commands use the same database.

```sh
export ZENTONEST_D1_ID=00000000-0000-4000-8000-000000000001
npx cf d1 migrations apply "$ZENTONEST_D1_ID" --local --dir migrations
npm run dev
```

Open `/login` and enter the local access key. After changing the Drizzle schema, generate a migration with `npm run db:generate -- --name=<description>`, then apply it using Cloudflare's migration command above. After a clean install, run `npx cf workers types` before standalone type checking.

### Production Workers setup

1. Sign in to Cloudflare. Create or select the `zentonest-studio` D1 database and export its database UUID as `ZENTONEST_D1_ID` in the build and deployment environment.
2. Apply migrations with `npx cf d1 migrations apply "$ZENTONEST_D1_ID" --dir migrations`. Ensure R2 is enabled and the private `zentonest-studio-media` bucket is available. Keep its public URL disabled.
3. Set `ADMIN_ACCESS_KEY` in the `zentonest` Worker's **Settings → Variables and Secrets** as a Secret, using a fresh random value. For a first deployment, Cloudflare CLI also accepts an ignored secrets file with `cf deploy --prebuilt --mode production --secrets-file <path>` after building. The D1 and R2 bindings use the Worker's resource permissions.
4. Deploy the existing response-store Worker if the account has not been set up for it yet, then deploy the app using `npm run deploy`. Verify sign-in, contact submission and media download on the deployed origin.
