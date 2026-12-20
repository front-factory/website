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

export const stack = [
    'Vue',
    'Nuxt',
    'TypeScript',
    'Sass'
];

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
        title: 'Livrer plus vite, durablement',
        text: 'Des fonctionnalités livrées à un rythme régulier, dans un code lisible et typé. Votre équipe le reprend facilement, et les nouveaux arrivants deviennent vite autonomes.',
        footer: 'Vue · Nuxt · TypeScript'
    },
    {
        icon: 'tabler:components',
        title: 'Une interface cohérente, à coût maîtrisé',
        text: 'Un design system accélère chaque nouvel écran et réduit les retouches. Votre produit reste homogène et accessible, à mesure que l\'équipe grandit.',
        footer: 'Composants · Docs · Accessibilité'
    },
    {
        icon: 'tabler:refresh',
        title: 'Réduire la dette, en continu',
        text: 'Je modernise votre base de code par étapes, en parallèle des livraisons. Le produit gagne en maintenabilité, et le recrutement devient plus simple.',
        footer: 'Vue 2 → 3 · Tests · CI'
    }
];

export const projectsIntro = '[Une phrase d\'introduction sur vos réalisations.]';

// Intro shared by the home Outils section and the /outils page.
export const toolsIntro = 'En complément des standards de l\'écosystème, voici les outils open-source que j\'ai conçus en mission pour gagner en légèreté et en accessibilité.';

export const tools: Tool[] = [
    {
        name: 'Charpente UI',
        subtitle: '@charpente-ui/vue · MIT',
        text: 'Composants Vue 3 headless : v‑model, focus, états et accessibilité déjà gérés. Le CSS reste libre, votre design s\'applique directement et chaque écran gagne du temps.',
        command: 'npm i @charpente-ui/vue',
        tags: 'Vue 3 · Headless · TypeScript',
        github: 'https://github.com/charpente-ui/vue',
        site: 'https://charpente.frontfactory.dev',
        category: 'Vue'
    },
    {
        name: 'Readmore',
        subtitle: '@frontfactory/readmore · MIT',
        text: 'Plugin Vanilla JS, zéro dépendance, pour tronquer un texte à N lignes ou à une hauteur fixe. Bouton « lire la suite » accessible, bundle léger.',
        command: 'npm i @frontfactory/readmore',
        tags: 'Vanilla JS · Zéro dépendance · Accessible',
        github: 'https://github.com/front-factory/readmore',
        site: 'https://readmore.frontfactory.dev',
        category: 'JavaScript'
    },
    {
        name: 'Thème VitePress',
        subtitle: '@frontfactory/vitepress-theme · MIT',
        text: 'Thème éditorial sobre pour la documentation technique : filets fins, sections numérotées, métadonnées en police monospace. Une documentation lisible dès l\'installation.',
        command: 'npm i @frontfactory/vitepress-theme',
        tags: 'VitePress · Thème · Documentation',
        github: 'https://github.com/front-factory/vitepress-theme',
        site: 'https://vitepress.frontfactory.dev',
        category: 'VitePress'
    },
    {
        name: 'Magnesium',
        subtitle: '@magnesium/theme · MIT',
        text: 'Boîte à outils Sass pour gérer les design tokens en propriétés CSS personnalisées. Vous les déclarez dans des maps Sass, les émettez avec préfixe et portée, puis les consommez : une seule source de vérité.',
        command: 'npm i @magnesium/theme',
        tags: 'Sass · Design tokens · CSS',
        github: 'https://github.com/magnesiumlabs/magnesium',
        site: 'https://magnesium.dev',
        category: 'Sass'
    },
    {
        name: 'UnSass',
        subtitle: 'github.com/unsass · MIT',
        text: 'Paquets Sass modulaires, zéro dépendance : rem, em, breakpoint, css, selector, grid. Vous installez ce qui sert, et unités, media queries et sélecteurs restent homogènes.',
        command: 'npm i @unsass/rem @unsass/breakpoint',
        tags: 'Sass · Mixins · Fonctions',
        github: 'https://github.com/unsass',
        site: 'https://unsass.dev',
        category: 'Sass'
    }
];

export const toolCategories = [
    'Tous',
    'Vue',
    'JavaScript',
    'Sass',
    'VitePress'
];

// The two tools shown on the home page; the full list lives on /outils.
export const featuredTools = tools.slice(0, 2);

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
