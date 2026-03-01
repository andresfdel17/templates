import { Command } from "commander";
import prompts from "prompts";

import type { UserOptions } from "./core/types.js";
import { generateProject } from "./generator.js";

const program = new Command();

program
  .argument("[name]", "Project name")
  .option("--server <server>", "Server framework (fastify)")
  .option("--db <db>", "Database (pgpromise, drizzle, sequelize)")
  .option("--format <format>", "Formatter (biome, eslint)")
  .option("--test <test>", "Test framework (vitest, jest)");

program.parse();

const opts = program.opts();
const argName = program.args[0];

async function run() {
  const answers = await prompts(
    [
      {
        type: argName ? null : "text",
        name: "name",
        message: "Project name:",
      },
      {
        type: opts.server ? null : "select",
        name: "server",
        message: "Server framework:",
        choices: [
          { title: "Fastify", value: "fastify" },
        ],
      },
      {
        type: opts.db ? null : "select",
        name: "db",
        message: "Database:",
        choices: [
          { title: "pg-promise", value: "pgpromise" },
          { title: "Drizzle ORM", value: "drizzle" },
          { title: "Sequelize", value: "sequelize" },
          { title: "None", value: undefined },
        ],
      },
      {
        type: opts.format ? null : "select",
        name: "format",
        message: "Linter / Formatter:",
        choices: [
          { title: "Biome", value: "biome" },
          { title: "ESLint", value: "eslint" },
          { title: "None", value: undefined },
        ],
      },
      {
        type: opts.test ? null : "select",
        name: "test",
        message: "Testing framework:",
        choices: [
          { title: "Vitest", value: "vitest" },
          { title: "Jest", value: "jest" },
          { title: "None", value: undefined },
        ],
      },
    ],
    { onCancel: () => process.exit(0) },
  );

  const options: UserOptions = {
    name: argName ?? answers.name,
    server: opts.server ?? answers.server,
    db: opts.db ?? answers.db,
    format: opts.format ?? answers.format,
    test: opts.test ?? answers.test,
  };

  await generateProject(options);
}

run();
