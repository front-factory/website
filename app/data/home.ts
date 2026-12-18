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

export type Tool = {
    name: string;
    subtitle: string;
    text: string;
    command: string;
    tags: string;
    github: string;
    site: string;
    category: string;
};

export const stack =['Vue', 'Nuxt', 'TypeScript', 'Sass'];

export type Stat = {
    value: string;
    label: string;
};

// Key figures band. The first figure (years of experience) is computed in the page template.
// Placeholders: figures to confirm.
export const stats: Stat[] = [
    {
        value: '300+',
        label: 'projets livrés'
    },
    {
        value: '4',
        label: 'design systems en production'
    },
    {
        value: '98',
        label: 'score Lighthouse moyen'
    }
];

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

export const tools: Tool[] = [
    {
        name: 'Charpente UI',
        subtitle: '@charpente-ui/vue · MIT',
        text: 'Composants Vue 3 headless : v‑model, focus, états désactivé ou lecture seule et attributs d\'accessibilité déjà gérés, sans CSS imposé.',
        command: 'npm i @charpente-ui/vue',
        tags: 'Vue 3 · Headless · TypeScript',
        github: 'https://github.com/charpente-ui/vue',
        site: 'https://charpente.frontfactory.dev',
        category: 'Vue'
    },
    {
        name: 'Readmore',
        subtitle: '@frontfactory/readmore · MIT',
        text: 'Plugin sans dépendance pour tronquer un texte à N lignes ou à une hauteur fixe, avec des points de suspension et un bouton « lire la suite / réduire » accessible.',
        command: 'npm i @frontfactory/readmore',
        tags: 'Vanilla JS · Zéro dépendance · Accessible',
        github: 'https://github.com/front-factory/readmore',
        site: 'https://readmore.frontfactory.dev',
        category: 'JavaScript'
    },
    {
        name: 'Thème VitePress',
        subtitle: '@frontfactory/vitepress-theme · MIT',
        text: 'Un thème VitePress éditorial : filets fins, sections numérotées et métadonnées en police monospace.',
        command: 'npm i @frontfactory/vitepress-theme',
        tags: 'VitePress · Thème · Documentation',
        github: 'https://github.com/front-factory/vitepress-theme',
        site: 'https://vitepress.frontfactory.dev',
        category: 'VitePress'
    },
    {
        name: 'Magnesium',
        subtitle: '@magnesium/theme · MIT',
        text: 'Boîte à outils Sass pour gérer vos design tokens sous forme de propriétés CSS personnalisées : déclarez-les dans des maps Sass, émettez-les avec un préfixe et une portée, puis consommez-les.',
        command: 'npm i @magnesium/theme',
        tags: 'Sass · Design tokens · CSS',
        github: 'https://github.com/magnesiumlabs/magnesium',
        site: 'https://magnesium.dev',
        category: 'Sass'
    },
    {
        name: 'UnSass',
        subtitle: 'github.com/unsass · MIT',
        text: 'Une collection d\'outils Sass publiés en paquets séparés (rem, em, breakpoint, css, selector, grid) pour unifier la gestion des unités, des media queries et des sélecteurs.',
        command: 'npm i @unsass/rem @unsass/breakpoint',
        tags: 'Sass · Mixins · Fonctions',
        github: 'https://github.com/unsass',
        site: 'https://unsass.dev',
        category: 'Sass'
    }
];

export const toolCategories = ['Tous', 'Vue', 'JavaScript', 'Sass', 'VitePress'];

// The two tools shown on the home page; the full list lives on /outils.
export const featuredTools = tools.slice(0, 2);

export const method:MethodStep[] = [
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
