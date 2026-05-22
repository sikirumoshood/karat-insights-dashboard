import * as dotenv from "dotenv";
import { execSync } from "child_process";
import path from "path";

export default async function globalSetup() {
  dotenv.config({ path: path.resolve(__dirname, "../.env") });

  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set in .env");

  execSync("npx prisma migrate deploy", {
    env: { ...process.env },
    stdio: "inherit",
  });
}
