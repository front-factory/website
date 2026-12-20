// ============================================================================================= //
//                                            ESLINT                                             //
// ============================================================================================= //

import { defineConfig } from 'eslint/config';
import frontFactory from '@front-factory/eslint-config';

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
        extends: [
            frontFactory({
                env: 'browser'
            })
        ],
        languageOptions: {
            globals: {
                // Nuxt config
                defineNuxtConfig: 'readonly',
                defineAppConfig: 'readonly',
                // Nuxt / Vue auto-imports
                useState: 'readonly',
                useRoute: 'readonly',
                useSeoMeta: 'readonly',
                useHead: 'readonly',
                onMounted: 'readonly',
                onBeforeUnmount: 'readonly'
            }
        }
    },
    {
        // Nuxt imposes these file names (pages, layouts, error)
        files: [
            'app/pages/**/*.vue',
            'app/layouts/**/*.vue',
            'app/error.vue'
        ],
        rules: {
            'vue/multi-word-component-names': 'off'
        }
    }
]);
