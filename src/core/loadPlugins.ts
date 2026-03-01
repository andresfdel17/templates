import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import type { PluginMeta, TemplatePlugin } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function loadPlugins(): Promise<TemplatePlugin[]> {
  const pluginsDir = path.join(__dirname, "../plugins");
  const entries = fs.readdirSync(pluginsDir, { withFileTypes: true });

  const plugins: TemplatePlugin[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const metaPath = path.join(pluginsDir, entry.name, "plugin.json");

    if (!fs.existsSync(metaPath)) continue;

    const meta: PluginMeta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    const modulePath = path.join(pluginsDir, entry.name, "index.js");
    const mod = await import(pathToFileURL(modulePath).href);

    plugins.push({
      meta,
      ...mod.default,
    });
  }

  return plugins;
}
