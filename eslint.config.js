// ============================================================================================= //
//                                            ESLINT                                             //
// ============================================================================================= //

import { defineConfig } from 'eslint/config';
import frontFactoryConfig from '@front-factory/eslint-config';
import tseslint from 'typescript-eslint';


export default defineConfig([
    {
        ignores: [
            '.claude/**',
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
        ...frontFactoryConfig[0],
        languageOptions: {
            ...frontFactoryConfig[0].languageOptions,
            globals: {
                ...frontFactoryConfig[0].languageOptions?.globals,
                defineNuxtConfig: 'readonly',
                defineAppConfig: 'readonly'
            }
        }
    },
    {
        files: [
            '**/*.ts',
            '**/*.mts',
            '**/*.cts'
        ],
        languageOptions: {
            parser: tseslint.parser,
            globals: {
                // Browser
                window: 'readonly',
                KeyboardEvent: 'readonly',
                MediaQueryListEvent: 'readonly',
                document: 'readonly',
                localStorage: 'readonly',
                // Nuxt / Vue auto-imports
                useState: 'readonly',
                useRoute: 'readonly',
                useSeoMeta: 'readonly',
                useHead: 'readonly',
                onMounted: 'readonly',
                onBeforeUnmount: 'readonly'
            }
        }
    }
]);
