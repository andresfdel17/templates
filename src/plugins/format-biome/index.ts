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
        lint: "biome lint ./src",
        format: "biome format --write ./src",
        check: "biome check --write ./src",
      },
      devDependencies: {
        "@biomejs/biome": "^2.4.1",
      },
    };
  },
};
