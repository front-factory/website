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
        text: 'Lisible, typé et documenté : un code que votre équipe peut reprendre et faire évoluer sans moi.'
    },
    {
        icon: 'tabler:components',
        title: 'Le design au service du produit',
        text: 'Des interfaces cohérentes, appuyées sur un design system plutôt que sur des retouches au cas par cas.'
    },
    {
        icon: 'tabler:message',
        title: 'Une communication directe',
        text: 'Un seul interlocuteur, des points réguliers, et une alerte au plus tôt quand quelque chose coince.'
    }
];

export const stackGroups: StackGroup[] = [
    { label: 'Cœur', items: ['Vue 3', 'Nuxt', 'TypeScript'] },
    { label: 'Interface', items: ['Tailwind CSS', 'Design tokens'] },
    { label: 'Données', items: ['Pinia', 'Supabase'] },
    { label: 'Outillage', items: ['Vite', 'ESLint', 'Docker'] }
];
