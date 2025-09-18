export default variables;
declare namespace variables {
    let rules: {
        'init-declarations': string;
        'no-catch-shadow': string;
        'no-delete-var': string;
        'no-label-var': string;
        'no-restricted-globals': (string | {
            name: string;
            message: string;
        })[];
        'no-shadow': string;
        'no-shadow-restricted-names': string;
        'no-undef': string;
        'no-undef-init': string;
        'no-undefined': string;
        'no-unused-vars': (string | {
            vars: string;
            args: string;
            ignoreRestSiblings: boolean;
        })[];
        'no-use-before-define': (string | {
            functions: boolean;
            classes: boolean;
            variables: boolean;
        })[];
    };
}
