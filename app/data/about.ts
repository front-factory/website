// About page content that does not live in @nuxt/content (experience does). `[…]` placeholders stay in the data.

export type Principle = {
    icon: string;
    title: string;
    text: string;
};

export type StackGroup = {
    label: string;
    items: string[];
};

export const principles: Principle[] = [
    {
        icon: 'tabler:code',
        title: 'Du code qui dure',
        text: 'Lisible, typé, testé et documenté: un code que votre équipe peut reprendre et faire évoluer sans moi.'
    },
    {
        icon: 'tabler:components',
        title: 'Le design au service du produit',
        text: 'Des interfaces cohérentes, appuyées sur un Design System et guidées par la sensibilité UX plutôt que sur des retouches au cas par cas.'
    },
    {
        icon: 'tabler:message',
        title: 'Une communication directe',
        text: 'Un seul interlocuteur, des points réguliers, et une alerte au plus tôt quand quelque chose coince.'
    }
];

export const stackGroups: StackGroup[] = [
    {
        label: 'Cœur',
        items: [
            'Vue',
            'Nuxt',
            'TypeScript'
        ]
    },
    {
        label: 'Interface',
        items: [
            'Sass',
            'Design System',
            'Accessibilité'
        ]
    },
    {
        label: 'Qualité',
        items: [
            'Tests unitaires',
            'Playwright',
            'Cypress',
            'CI'
        ]
    },
    {
        label: 'Outillage',
        items: [
            'Vite',
            'Docker',
            'Figma',
            'Vercel',
            'Netlify',
            'AWS',
            'Supabase',
            'Claude'
        ]
    }
];
