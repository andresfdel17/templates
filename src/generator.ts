import fs from "fs-extra";
import pc from "picocolors";

import type { UserOptions, TemplatePlugin } from "./core/types.js";
import { createContext } from "./core/createContext.js";
import { loadPlugins } from "./core/loadPlugins.js";
import { installDependencies } from "./core/install.js";

export async function generateProject(options: UserOptions) {
  const allPlugins = await loadPlugins();
  const selectedPlugins = resolvePlugins(allPlugins, options);

  if (selectedPlugins.length === 0) {
    console.log(pc.yellow("No plugins selected — nothing to generate."));
    return;
  }

  const ctx = createContext(options);

  console.log(pc.cyan(`\nCreating project ${pc.bold(ctx.projectName)}...\n`));

  // 1. Validate
  for (const plugin of selectedPlugins) {
    await plugin.validate?.(ctx);
  }

  // 2. Create project directory
  await fs.ensureDir(ctx.targetDir);

  // 3. Apply (generate files)
  for (const plugin of selectedPlugins) {
    console.log(pc.dim(`  → ${plugin.meta.name}`));
    await plugin.apply?.(ctx);
  }

  // 4. Extend package.json
  for (const plugin of selectedPlugins) {
    const partial = plugin.extendPackage?.(ctx);
    if (partial) ctx.extendPackage(partial);
  }

  // 5. Write package.json
  await fs.writeJSON(
    `${ctx.targetDir}/package.json`,
    ctx.pkg,
    { spaces: 2 },
  );

  // 6. Install dependencies
  console.log();
  await installDependencies(ctx.targetDir);

  // 7. After install
  for (const plugin of selectedPlugins) {
    await plugin.afterInstall?.(ctx);
  }

  console.log(pc.green(`\n✅ Project ready!\n`));
  console.log(`Next steps:\n`);
  console.log(`  cd ${ctx.projectName}`);
  console.log(`  npm run dev\n`);
}

const PLUGIN_ORDER: Record<string, number> = {
  server: 0,
  db: 1,
  format: 2,
  test: 3,
};

function resolvePlugins(
  allPlugins: TemplatePlugin[],
  options: UserOptions,
): TemplatePlugin[] {
  const optionsByType: Record<string, string | undefined> = {
    server: options.server,
    db: options.db,
    format: options.format,
    test: options.test,
  };

  return allPlugins
    .filter((p) => {
      const selected = optionsByType[p.meta.type];
      return selected !== undefined && selected === p.meta.value;
    })
    .sort((a, b) => (PLUGIN_ORDER[a.meta.type] ?? 99) - (PLUGIN_ORDER[b.meta.type] ?? 99));
}
