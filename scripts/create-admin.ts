import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadEnvFile } from "node:process";
import { parseArgs } from "node:util";

import { hashAdminPassword } from "../src/lib/admin-password.ts";
import {
  adminEmailSchema,
  adminPasswordSchema,
} from "../src/validators/admin.validator.ts";

import { DEFAULT_LOCAL_D1_ID } from "./local-d1.ts";

const { values } = parseArgs({
  options: {
    local: { type: "boolean" },
    remote: { type: "boolean" },
    "env-file": { type: "string" },
  },
});

if (
  Boolean(values.local) === Boolean(values.remote) ||
  (values.remote && !values["env-file"])
) {
  throw new Error(
    "Choose --local or --remote. Remote creation requires --env-file.",
  );
}

loadEnvFile(values["env-file"] ?? ".env.local-admin");
const email = adminEmailSchema.safeParse(process.env.ADMIN_EMAIL);
const password = adminPasswordSchema.safeParse(process.env.ADMIN_PASSWORD);
const databaseId =
  process.env.ZENTONEST_D1_ID ??
  (values.local ? DEFAULT_LOCAL_D1_ID : undefined);

if (!email.success || !password.success) {
  throw new Error(
    "Set ADMIN_EMAIL and an ADMIN_PASSWORD of 15–128 characters in the private env file.",
  );
}
if (!databaseId || !/^[a-f0-9-]{36}$/i.test(databaseId)) {
  throw new Error(
    "Set ZENTONEST_D1_ID to the target Cloudflare database UUID.",
  );
}

const directory = mkdtempSync(join(tmpdir(), "zentonest-admin-"));
try {
  const query = join(directory, "account.json");
  writeFileSync(
    query,
    JSON.stringify([
      {
        sql: "INSERT INTO admins (id, email, password_hash, credential_version) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id",
        params: [
          randomUUID(),
          email.data,
          await hashAdminPassword(password.data),
          randomUUID(),
        ],
      },
    ]),
    { mode: 0o600 },
  );

  const environment = { ...process.env };
  delete environment.ADMIN_PASSWORD;
  const result = spawnSync(
    "cf",
    [
      "d1",
      "raw",
      databaseId,
      "--batch",
      `@${query}`,
      ...(values.local ? ["--local"] : []),
    ],
    { env: environment, encoding: "utf8" },
  );
  if (result.status !== 0)
    throw new Error(
      "Cloudflare D1 account creation failed. Check the database ID, migrations and account access.",
    );
  const response = JSON.parse(result.stdout) as {
    results?: { rows?: unknown[] };
  }[];
  console.log(
    response.some((entry) => entry.results?.rows?.length)
      ? "Admin account created."
      : "Admin account already exists. Its password was preserved.",
  );
} finally {
  rmSync(directory, { recursive: true, force: true });
}
