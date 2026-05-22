import * as dotenv from "dotenv";

import { execSync } from "child_process";

export default async function globalSetup() {
  dotenv.config();

  // Push the Prisma schema directly to the test DB (no migration files needed)
  execSync("npx prisma db push --accept-data-loss", {
    env: { ...process.env},
    stdio: "inherit",
  });
}
