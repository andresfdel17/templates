import fs from "node:fs";
import path from "node:path";

export type PackageManager =
  | "pnpm"
  | "npm"
  | "yarn"
  | "bun";

export function detectPackageManager(): PackageManager {
  const userAgent = process.env.npm_config_user_agent;

  if (userAgent) {
    if (userAgent.startsWith("pnpm")) return "pnpm";
    if (userAgent.startsWith("yarn")) return "yarn";
    if (userAgent.startsWith("bun")) return "bun";
    return "npm";
  }

  // fallback por lockfiles
  const cwd = process.cwd();

  if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml")))
    return "pnpm";

  if (fs.existsSync(path.join(cwd, "yarn.lock")))
    return "yarn";

  if (fs.existsSync(path.join(cwd, "bun.lockb")))
    return "bun";

  return "npm";
}