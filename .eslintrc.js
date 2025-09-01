// eslint-disable-next-line no-undef
module.exports = {
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true,
        },
    },
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
        'plugin:jsx-a11y/strict',
        'plugin:import/recommended',
        'plugin:import/typescript',
        'plugin:prettier/recommended', // Tích hợp Prettier
        'prettier',
    ],
    rules: {
        'prettier/prettier': [
            'error',
            {
                endOfLine: 'auto',
                tabWidth: 4, // 👈 Bắt buộc 4 space
                useTabs: false,
            },
        ],
        'no-use-before-define': 'error',
        'no-unused-vars': 'error',
        indent: 'off', // ❌ Tắt indent của ESLint để không conflict
        '@typescript-eslint/indent': 'off',
        'react/react-in-jsx-scope': 'off',
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
    overrides: [
        {
            files: ['*.config.js'],
            env: {
                node: true,
            },
        },
    ],
};
