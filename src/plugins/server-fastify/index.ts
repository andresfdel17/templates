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
        dev: "tsx watch src/infrastructure/api/Server.ts",
        build: "tsc -p tsconfig.build.json && tsc-alias -p tsconfig.build.json",
        start: "node dist/infrastructure/api/Server.js",
      },
      dependencies: {
        fastify: "^5.7.4",
        "@fastify/cors": "^11.0.0",
        "@fastify/formbody": "^8.0.2",
        "@fastify/helmet": "^13.0.1",
        "fastify-type-provider-zod": "^6.1.0",
        zod: "^4.3.6",
        inversify: "^7.5.1",
        "reflect-metadata": "^0.2.2",
        winston: "^3.19.0",
        dotenv: "^16.5.0",
      },
      devDependencies: {
        tsx: "^4.21.0",
        "tsc-alias": "^1.8.11",
        typescript: "^5.9.3",
        "@types/node": "^24.0.0",
      },
    };
  },
};
