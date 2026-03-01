import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "fs-extra";

import type { GeneratorContext, PackageJson } from "../../core/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  async apply(ctx: GeneratorContext) {
    await fs.copy(path.join(__dirname, "template"), ctx.targetDir, {
      overwrite: false,
    });
  },

  extendPackage(): Partial<PackageJson> {
    return {
      scripts: {
        lint: "eslint . --ext .ts --fix",
        format: 'prettier --write "./src/**/*.ts"',
        "format:check": 'prettier --list-different "./src/**/*.ts"',
      },
      devDependencies: {
        eslint: "^9.39.1",
        "@typescript-eslint/eslint-plugin": "^8.47.0",
        "@typescript-eslint/parser": "^8.47.0",
        "eslint-config-prettier": "^10.1.8",
        "eslint-plugin-prettier": "^5.5.4",
        globals: "^16.5.0",
        prettier: "^3.6.2",
      },
    };
  },
};
