import { spawnSync } from "node:child_process";

import "./validate-production-env.ts";

const result = spawnSync(
  "vinext-cloudflare",
  ["deploy", "--warm-cache", ...process.argv.slice(2)],
  { stdio: "inherit", env: process.env },
);

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
