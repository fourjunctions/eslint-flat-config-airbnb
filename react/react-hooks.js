import reactHooksPlugin from 'eslint-plugin-react-hooks';

const reactHooks = {
    plugins: {
        'react-hooks': reactHooksPlugin,
    },
    languageOptions: {
        parserOptions: {
            ecmaFeatures: { jsx: true },
        },
    },
    rules: {
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'error',
    },
};

export default reactHooks;
