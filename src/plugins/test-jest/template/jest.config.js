const { resolve } = require('path');

module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['**/*.steps.ts', '**/*.test.ts'],
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*/index.ts',
        '!src/**/*/Server.ts',
        '!src/infrastructure/api/routers/**',
        '!src/infrastructure/api/middlewares/**',
        '!src/infrastructure/repositories/**',
        '!src/configuration/DependencyContainer.ts',
        '!src/infrastructure/api/Application.ts',
    ],
    coverageDirectory: './coverage/',
    collectCoverage: true,
    setupFilesAfterEnv: ['<rootDir>/test/setup.ts'],
    transform: {
        '^.+\\.ts$': [
            'ts-jest',
            {
                tsconfig: {
                    types: ['jest', 'node'],
                    typeRoots: ['node_modules/@types', 'test'],
                },
            },
        ],
    },
    moduleNameMapper: {
        '^@application/(.*)$': resolve(__dirname, './src/application/$1'),
        '^@domain/(.*)$': resolve(__dirname, './src/domain/$1'),
        '^@infrastructure/(.*)$': resolve(__dirname, './src/infrastructure/$1'),
        '^@configuration/(.*)$': resolve(__dirname, './src/configuration/$1'),
        '^@configuration': resolve(__dirname, './src/configuration/index'),
        '^@util': resolve(__dirname, './src/util/index'),
    },
    reporters: [
        'default',
        ['jest-junit', { outputDirectory: 'test-results', outputName: 'test-report.xml' }],
    ],
    testTimeout: 30000,
    maxWorkers: 1,
};
