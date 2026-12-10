import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";

if (existsSync(".env.zentonest-cloudflare")) {
  loadEnvFile(".env.zentonest-cloudflare");
}

const databaseId = process.env.ZENTONEST_D1_ID;
const appOrigin = process.env.ZENTONEST_APP_ORIGIN;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const resetFrom = process.env.ZENTONEST_RESET_FROM;

const appUrl = appOrigin && URL.parse(appOrigin);
const publicUrl = siteUrl && URL.parse(siteUrl);

if (
  !databaseId ||
  !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(databaseId) ||
  !appUrl ||
  appUrl.protocol !== "https:" ||
  appUrl.origin !== appOrigin ||
  !publicUrl ||
  publicUrl.origin !== appUrl.origin ||
  !resetFrom ||
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetFrom) ||
  resetFrom.endsWith(".example")
) {
  throw new Error(
    "Set ZENTONEST_D1_ID, an HTTPS ZENTONEST_APP_ORIGIN, matching NEXT_PUBLIC_SITE_URL, and a real ZENTONEST_RESET_FROM before deploying.",
  );
}
