import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
    test: {
        globals: true,
        environment: 'node',
        include: ['**/*.test.ts'],
        setupFiles: ['./test/setup.ts'],
        testTimeout: 30000,
        pool: 'forks',
        coverage: {
            provider: 'v8',
            reporter: ['text', 'lcov', 'html'],
            reportsDirectory: './coverage',
            include: ['src/**/*.ts'],
            exclude: ['**/*/index.ts', '**/*/Server.ts'],
        },
    },
    resolve: {
        alias: {
            '@application': resolve(__dirname, './src/application'),
            '@domain': resolve(__dirname, './src/domain'),
            '@infrastructure': resolve(__dirname, './src/infrastructure'),
            '@configuration': resolve(__dirname, './src/configuration'),
            '@util': resolve(__dirname, './src/util'),
        },
    },
});
