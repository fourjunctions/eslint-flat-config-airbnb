import baseConfig from './base/index.js';
import reactConfig from './react/index.js';

export default [
    ...baseConfig,
    ...reactConfig,
];
export {
    baseConfig as base,
    reactConfig as react,
};
