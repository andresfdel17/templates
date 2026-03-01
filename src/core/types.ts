export interface UserOptions {
  name: string;
  server?: string;
  db?: string;
  format?: string;
  test?: string;
}

export interface GeneratorContext {
  projectName: string;
  targetDir: string;
  pkg: PackageJson;
  options: UserOptions;
  extendPackage(partial: Partial<PackageJson>): void;
}

export interface PackageJson {
  name: string;
  version: string;
  private?: boolean;
  type?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  [key: string]: unknown;
}

export interface PluginMeta {
  name: string;
  type: string;
  value: string;
  description: string;
}

export interface TemplatePlugin {
  meta: PluginMeta;
  validate?(ctx: GeneratorContext): Promise<void> | void;
  apply?(ctx: GeneratorContext): Promise<void> | void;
  extendPackage?(ctx: GeneratorContext): Partial<PackageJson>;
  afterInstall?(ctx: GeneratorContext): Promise<void> | void;
}
