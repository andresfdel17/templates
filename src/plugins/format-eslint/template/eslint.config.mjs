import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
    {
        ignores: ['node_modules/**', 'dist/**', 'coverage/**', '*.js', '*.mjs', '!eslint.config.mjs'],
    },
    {
        files: ['**/*.ts'],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                ecmaVersion: 2018,
                sourceType: 'module',
                project: './tsconfig.json',
            },
            globals: {
                ...globals.node,
            },
        },
        plugins: {
            '@typescript-eslint': tsPlugin,
            prettier: eslintPluginPrettier,
        },
        rules: {
            ...tsPlugin.configs.recommended.rules,
            ...eslintConfigPrettier.rules,
            ...eslintPluginPrettier.configs.recommended.rules,
            'prettier/prettier': 'error',
            '@typescript-eslint/no-dynamic-delete': 'error',
            '@typescript-eslint/no-require-imports': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            indent: [
                'error',
                4,
                {
                    SwitchCase: 1,
                },
            ],
            'linebreak-style': ['error', 'unix'],
            'comma-spacing': [
                'error',
                {
                    before: false,
                    after: true,
                },
            ],
            'no-multi-spaces': 2,
            'no-trailing-spaces': 2,
            quotes: [
                'error',
                'single',
                {
                    allowTemplateLiterals: true,
                },
            ],
            'one-var': ['error', 'never'],
            'no-unreachable': 'error',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                },
            ],
            'no-return-await': 'error',
            'no-eq-null': 'error',
            eqeqeq: 'error',
            'no-else-return': 'error',
            'no-self-compare': 'error',
            'max-params': ['error', 4],
            'default-param-last': ['error'],
            'no-delete-var': 'error',
        },
    },
];
