export default errors;
declare namespace errors {
    let plugins: {
        '@stylistic': {
            rules: import("@stylistic/eslint-plugin").Rules;
            configs: import("eslint").ESLint.Plugin["configs"] & import("@stylistic/eslint-plugin").Configs;
        };
    };
    let rules: {
        'for-direction': string;
        'getter-return': (string | {
            allowImplicit: boolean;
        })[];
        'no-async-promise-executor': string;
        'no-await-in-loop': string;
        'no-compare-neg-zero': string;
        'no-cond-assign': string[];
        'no-console': string;
        'no-constant-binary-expression': string;
        'no-constant-condition': string;
        'no-control-regex': string;
        'no-debugger': string;
        'no-dupe-args': string;
        'no-dupe-else-if': string;
        'no-dupe-keys': string;
        'no-duplicate-case': string;
        'no-empty': string;
        'no-empty-character-class': string;
        'no-ex-assign': string;
        'no-extra-boolean-cast': string;
        '@stylistic/no-extra-parens': (string | {
            conditionalAssign: boolean;
            nestedBinaryExpressions: boolean;
            returnAssign: boolean;
            ignoreJSX: string;
            enforceForArrowConditionals: boolean;
        })[];
        '@stylistic/no-extra-semi': string;
        'no-func-assign': string;
        'no-import-assign': string;
        'no-inner-declarations': string;
        'no-invalid-regexp': string;
        'no-irregular-whitespace': string;
        'no-loss-of-precision': string;
        'no-misleading-character-class': string;
        'no-obj-calls': string;
        'no-new-native-nonconstructor': string;
        'no-promise-executor-return': string;
        'no-prototype-builtins': string;
        'no-regex-spaces': string;
        'no-setter-return': string;
        'no-sparse-arrays': string;
        'no-template-curly-in-string': string;
        'no-unexpected-multiline': string;
        'no-unreachable': string;
        'no-unreachable-loop': (string | {
            ignore: never[];
        })[];
        'no-unsafe-finally': string;
        'no-unsafe-negation': string;
        'no-unsafe-optional-chaining': (string | {
            disallowArithmeticOperators: boolean;
        })[];
        'no-unused-private-class-members': string;
        'no-useless-backreference': string;
        'require-atomic-updates': string;
        'use-isnan': string;
        'valid-typeof': (string | {
            requireStringLiterals: boolean;
        })[];
    };
}
