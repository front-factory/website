// ============================================================================================= //
//                                            ESLINT                                             //
// ============================================================================================= //

import { defineConfig } from 'eslint/config';
import frontFactoryConfig from '@front-factory/eslint-config';


export default defineConfig([
    {
        ignores: [
            '.nuxt/**',
            '.output/**',
            'node_modules/**',
            'dist/**'
        ]
    },
    {
        files: [
            '**/*.js',
            '**/*.mjs',
            '**/*.cjs',
            '**/*.ts',
            '**/*.mts',
            '**/*.cts'
        ],
        ...frontFactoryConfig[0]
    }
]);
