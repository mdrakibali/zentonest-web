import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

import { DEFAULT_LOCAL_D1_ID } from "./local-d1.ts";

const databaseId = process.env.ZENTONEST_D1_ID ?? DEFAULT_LOCAL_D1_ID;
const command = process.argv[2];
const args =
  command === "migrate"
    ? ["migrations", "apply", databaseId, "--dir", "migrations"]
    : command === "seed"
      ? ["raw", databaseId, "--batch", "@seeds/studio.json"]
      : null;

if (!args) throw new Error("Choose migrate or seed.");

const cli = createRequire(import.meta.url).resolve("cf/package.json");
const result = spawnSync(
  process.execPath,
  [
    join(dirname(cli), "bin", "cf"),
    "d1",
    ...args,
    "--mode",
    "development",
    "--local",
  ],
  { stdio: ["ignore", "inherit", "inherit"] },
);

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
