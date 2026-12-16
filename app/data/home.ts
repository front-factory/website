// Home page content that does not live in @nuxt/content (projects and clients do). `[…]` placeholders stay in the data.

export type Service = {
    icon: string;
    title: string;
    text: string;
    footer: string;
};

export type MethodStep = {
    title: string;
    text: string;
};

export const stack = ['Vue', 'Nuxt', 'TypeScript', 'Sass'];

export const services: Service[] = [
    {
        icon: 'tabler:code',
        title: 'Développement front‑end',
        text: 'Applications Vue et Nuxt en TypeScript, de l\'intégration aux refontes d\'architecture, avec une exigence technique guidée par la sensibilité UX.',
        footer: 'Vue · Nuxt · TypeScript'
    },
    {
        icon: 'tabler:components',
        title: 'Design systems',
        text: 'Composants, documentation et accessibilité pour que vos équipes livrent plus vite, avec une interface cohérente.',
        footer: 'Composants · Docs · Accessibilité'
    },
    {
        icon: 'tabler:refresh',
        title: 'Migration & refonte',
        text: 'Migration Vue 2 vers Vue 3 (Composition API), refonte d\'architecture, workflow qualité : TypeScript, tests et CI.',
        footer: 'Vue 2 → 3 · Tests · CI'
    }
];

export const projectsIntro = '[Une phrase d\'introduction sur vos réalisations.]';

export const method: MethodStep[] = [
    {
        title: 'Échange',
        text: 'On cadre le besoin, le contexte technique et les délais, par email ou en visio.'
    },
    {
        title: 'Proposition',
        text: 'Périmètre, planning et budget posés par écrit avant de démarrer.'
    },
    {
        title: 'Développement',
        text: 'Livraisons régulières, code typé et relu, intégré à vos outils et à vos rituels.'
    },
    {
        title: 'Passation',
        text: 'Documentation et transmission pour que votre équipe reste autonome.'
    }
];
