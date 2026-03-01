import { execa } from "execa";
import { detectPackageManager } from "./packageManager.js";

export async function installDependencies(cwd: string) {
  const pm = detectPackageManager();

  const commands = {
    npm: ["install"],
    pnpm: ["install"],
    yarn: [],
    bun: ["install"]
  };

  console.log(`Using ${pm} to install dependencies`);

  await execa(pm, commands[pm], {
    cwd,
    stdio: "inherit"
  });
}