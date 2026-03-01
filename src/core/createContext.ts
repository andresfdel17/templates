import path from "node:path";

import type { GeneratorContext, PackageJson, UserOptions } from "./types.js";
import { deepMerge } from "./merge.js";

export function createContext(options: UserOptions): GeneratorContext {
  const pkg: PackageJson = {
    name: options.name,
    version: "0.0.1",
    private: true,
    type: "module",
    scripts: {},
    dependencies: {},
    devDependencies: {},
  };

  return {
    projectName: options.name,
    targetDir: path.resolve(process.cwd(), options.name),
    pkg,
    options,

    extendPackage(partial) {
      deepMerge(pkg, partial);
    },
  };
}
