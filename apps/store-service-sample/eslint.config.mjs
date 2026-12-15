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
                    prefix: 'nss',
                    style: 'camelCase',
                },
            ],
            '@angular-eslint/component-selector': [
                'error',
                {
                    type: 'element',
                    prefix: 'nss',
                    style: 'kebab-case',
                },
            ],
            '@angular-eslint/prefer-standalone': 'off',
            // Newly enabled by angular-eslint 22 presets; disabled to avoid refactoring during the upgrade.
            '@angular-eslint/prefer-inject': 'off',
            '@angular-eslint/prefer-on-push-component-change-detection': 'off',
        },
    },
    ...nx.configs['flat/angular-template'],
];

export default eslintConfig;
