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

export const stack = ['Vue 3', 'Nuxt', 'TypeScript', 'Tailwind'];

export const services: Service[] = [
    {
        icon: 'tabler:code',
        title: 'Développement front‑end',
        text: 'Applications Vue 3 et Nuxt en TypeScript, de l\'intégration aux fonctionnalités métier les plus complexes.',
        footer: 'Vue 3 · Nuxt · TypeScript'
    },
    {
        icon: 'tabler:components',
        title: 'Design systems',
        text: 'Tokens, composants et documentation pour que vos équipes livrent plus vite, avec une interface cohérente.',
        footer: 'Tokens · Composants · Docs'
    },
    {
        icon: 'tabler:refresh',
        title: 'Migration & audit',
        text: 'Migration Vue 2 vers Vue 3, montée de version Nuxt, audit de performance et de qualité de code.',
        footer: 'Vue 2 → 3 · Nuxt · Perf'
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
