import baseConfig from '../../eslint.config.mjs';
import nx from '@nx/eslint-plugin';

const eslintConfig = [
    ...baseConfig,
    ...nx.configs['flat/angular'],
    {
        files: ['**/*.ts'],
        rules: {
            '@angular-eslint/directive-selector': [
                'error',
                {
                    type: 'attribute',
                    prefix: 'ngxp',
                    style: 'camelCase',
                },
            ],
            '@angular-eslint/component-selector': [
                'error',
                {
                    type: 'element',
                    prefix: 'ngxp',
                    style: 'kebab-case',
                },
            ],
            '@angular-eslint/prefer-standalone': 'off',
            // Newly enabled by angular-eslint 22 presets; disabled to avoid refactoring during the upgrade.
            '@angular-eslint/prefer-inject': 'off',
            '@angular-eslint/prefer-on-push-component-change-detection': 'off',
            // Newly enabled by typescript-eslint 8 / eslint presets; disabled during the upgrade.
            'no-prototype-builtins': 'off',
            '@typescript-eslint/no-unsafe-function-type': 'off',
            '@typescript-eslint/no-empty-function': 'off',
        },
    },
    ...nx.configs['flat/angular-template'],
    {
        files: ['**/package.json'],
        rules: {
            // tslib is required at runtime: tsconfig uses importHelpers, so compiled output imports it.
            '@nx/dependency-checks': [
                'error',
                { ignoredDependencies: ['tslib'] },
            ],
        },
    },
];

export default eslintConfig;
