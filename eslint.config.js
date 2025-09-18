import { base } from './index.js';

export default [
    {
        ignores: ['node_modules/'],
    },
    ...base,
    {
        rules: {
            '@stylistic/indent': [2, 4, {
                ignoredNodes: [
                    'TemplateLiteral > *',
                    'JSXElement',
                    'JSXElement > *',
                    'JSXAttribute',
                    'JSXIdentifier',
                    'JSXNamespacedName',
                    'JSXMemberExpression',
                    'JSXSpreadAttribute',
                    'JSXExpressionContainer',
                    'JSXOpeningElement',
                    'JSXClosingElement',
                    'JSXFragment',
                    'JSXOpeningFragment',
                    'JSXClosingFragment',
                    'JSXText',
                    'JSXEmptyExpression',
                    'JSXSpreadChild',
                ],
                SwitchCase: 1,
            }],
            'import/extensions': ['error', 'ignorePackages', { js: 'always', mjs: 'always', jsx: 'never' }],
        },
    },
];
