import { cpSync, readdirSync, existsSync, chmodSync } from "node:fs";
import { join } from "node:path";

const pluginsDir = join("src", "plugins");
const distPluginsDir = join("dist", "plugins");

for (const entry of readdirSync(pluginsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;

  const srcTemplate = join(pluginsDir, entry.name, "template");
  const dstTemplate = join(distPluginsDir, entry.name, "template");

  if (existsSync(srcTemplate)) {
    cpSync(srcTemplate, dstTemplate, { recursive: true });
  }

  const srcMeta = join(pluginsDir, entry.name, "plugin.json");
  const dstMeta = join(distPluginsDir, entry.name, "plugin.json");

  if (existsSync(srcMeta)) {
    cpSync(srcMeta, dstMeta);
  }
}

const bin = join("dist", "index.js");
if (existsSync(bin)) {
  chmodSync(bin, 0o755);
}

console.log("Templates and plugin.json files copied to dist/");
