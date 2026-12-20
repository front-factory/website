// ============================================================================================= //
//                                           STYLELINT                                           //
// ============================================================================================= //

export default {
    extends: [
        '@front-factory/stylelint-config'
    ],
    ignoreFiles: [
        '.claude/**',
        '.data/**',
        '.nuxt/**',
        '.output/**',
        'dist/**',
        'public/**'
    ],
    rules: {
        // Plain CSS files: `//` is not valid CSS and breaks the Tailwind parser
        'scss/comment-no-loud': null,
        // Tailwind v4 at-rules
        'scss/at-rule-no-unknown': [
            true,
            {
                ignoreAtRules: [
                    'theme',
                    'utility',
                    'custom-variant',
                    'variant',
                    'apply',
                    'source',
                    'plugin',
                    'config',
                    'reference'
                ]
            }
        ]
    }
};
