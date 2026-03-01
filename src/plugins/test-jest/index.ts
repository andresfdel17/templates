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
        test: "NODE_ENV=test jest --color --verbose --no-cache --coverage --detectOpenHandles --forceExit",
        "test:watch": "NODE_ENV=test jest --watch",
        "test:ci": "NODE_ENV=test CI=true jest --color --coverage --detectOpenHandles --forceExit --silent",
      },
      devDependencies: {
        jest: "^30.2.0",
        "ts-jest": "^29.4.5",
        "@types/jest": "^30.0.0",
        "jest-junit": "^16.0.0",
      },
    };
  },
};
