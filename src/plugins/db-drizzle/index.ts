import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "fs-extra";

import type { GeneratorContext, PackageJson } from "../../core/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DB_ENVS = `
// Database
export const DB_HOST = process.env.DB_HOST ?? '';
export const DB_USER = process.env.DB_USER ?? '';
export const DB_PASS = process.env.DB_PASS ?? '';
export const DB_PORT = Number(process.env.DB_PORT ?? '5432');
export const DB_DATABASE = process.env.DB_DATABASE ?? '';
`;

const DB_ENV_EXAMPLE = `
# Database
DB_HOST=localhost
DB_USER=postgres
DB_PASS=postgres
DB_PORT=5432
DB_DATABASE=my_database
`;

async function appendIfMissing(filePath: string, content: string, marker: string) {
  await fs.ensureFile(filePath);
  const existing = await fs.readFile(filePath, "utf-8");
  if (!existing.includes(marker)) {
    await fs.appendFile(filePath, content);
  }
}

export default {
  async apply(ctx: GeneratorContext) {
    await fs.copy(path.join(__dirname, "template"), ctx.targetDir, {
      overwrite: false,
    });

    const envsPath = path.join(ctx.targetDir, "src/util/Envs.ts");
    const envExamplePath = path.join(ctx.targetDir, ".env.example");
    await appendIfMissing(envsPath, DB_ENVS, "DB_HOST");
    await appendIfMissing(envExamplePath, DB_ENV_EXAMPLE, "DB_HOST");
  },

  extendPackage(): Partial<PackageJson> {
    return {
      scripts: {
        "db:generate": "drizzle-kit generate",
        "db:migrate": "drizzle-kit migrate",
        "db:studio": "drizzle-kit studio",
      },
      dependencies: {
        "drizzle-orm": "^0.43.1",
        pg: "^8.16.0",
      },
      devDependencies: {
        "drizzle-kit": "^0.31.9",
        "@types/pg": "^8.15.2",
      },
    };
  },
};
