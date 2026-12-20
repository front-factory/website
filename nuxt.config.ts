// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

import {
    SHOW_PROJECTS,
    SITE_URL,
    SITE_NAME,
    SITE_DESCRIPTION,
    SITE_TITLE
} from './config';

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {
        enabled: true
    },
    modules: [
        '@nuxt/content',
        '@nuxt/fonts',
        '@nuxt/image',
        '@nuxt/icon',
        '@nuxtjs/sitemap',
        'nuxt-gtag'
    ],
    content: {
        experimental: {
            sqliteConnector: 'native'
        }
    },
    typescript: {
        strict: true
    },
    vite: {
        plugins: [
            tailwindcss()
        ]
    },
    fonts: {
        families: [
            {
                name: 'Geist',
                provider: 'google',
                weights: [
                    600,
                    700
                ],
                styles: [
                    'normal'
                ]
            },
            {
                name: 'Inter',
                provider: 'google',
                weights: [
                    400,
                    500,
                    600
                ],
                styles: [
                    'normal'
                ]
            },
            {
                name: 'JetBrains Mono',
                provider: 'google',
                weights: [
                    400,
                    500
                ],
                styles: [
                    'normal'
                ]
            }
        ]
    },
    icon: {
        serverBundle: {
            collections: [
                'tabler'
            ]
        },
        clientBundle: {
            scan: true
        },
        fallbackToApi: false
    },
    runtimeConfig: {
        // Private keys, overridden by NUXT_RESEND_API_KEY, NUXT_CONTACT_FROM, NUXT_CONTACT_TO.
        resendApiKey: '',
        contactFrom: 'Front Factory <onboarding@resend.dev>',
        contactTo: ''
    },
    nitro: {
        prerender: {
            crawlLinks: true,
            routes: [
                '/'
            ],
            ignore: SHOW_PROJECTS
                ? []
                : [
                    '/realisations'
                ]
        }
    },
    app: {
        head: {
            title: `${SITE_TITLE}`,
            htmlAttrs: {
                lang: 'fr'
            },
            meta: [
                {
                    name: 'description',
                    content: `${SITE_DESCRIPTION}`
                },
                {
                    name: 'color-scheme',
                    content: 'light dark'
                },
                {
                    name: 'theme-color',
                    content: '#FFFFFF',
                    media: '(prefers-color-scheme: light)'
                },
                {
                    name: 'theme-color',
                    content: '#0B1220',
                    media: '(prefers-color-scheme: dark)'
                },
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1, viewport-fit=cover'
                }
            ],
            script: [
                {
                    // Sets the theme class before first paint (no flash). Keep in sync with useTheme.
                    innerHTML: 'try{var t=localStorage.getItem(\'ff-theme\');if(t===\'dark\'||(t!==\'light\'&&matchMedia(\'(prefers-color-scheme: dark)\').matches))document.documentElement.classList.add(\'dark\')}catch(e){}',
                    tagPosition: 'head'
                }
            ],
            link: [
                {
                    rel: 'icon',
                    type: 'image/png',
                    href: '/favicon.png'
                },
                {
                    rel: 'apple-touch-icon',
                    href: '/favicon.png'
                },
                {
                    rel: 'manifest',
                    href: '/site.webmanifest'
                }
            ]
        }
    },
    css: [
        '~/assets/css/main.css'
    ],
    site: {
        url: `${SITE_URL}`,
        name: `${SITE_NAME}`
    },
    sitemap: {
        defaults: {
            lastmod: new Date().toISOString()
        },
        exclude: SHOW_PROJECTS
            ? []
            : [
                '/realisations',
                '/realisations/**'
            ]
    },
    gtag: {
        id: 'G-3Z9X6PCKWD',
        // The script is only added after consent (see useConsent).
        initMode: 'manual'
    }
});
