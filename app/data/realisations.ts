// Réalisations page content. `[…]` placeholders stay in the data.

export type CategoryValue = 'metier' | 'design-system' | 'migration-audit';

export const realisationsIntro = '[Une phrase d\'introduction sur vos réalisations : types de clients, de projets, ce qui les relie.]';

export const categories: {
    value: CategoryValue;
    label: string;
}[] = [
    {
        value: 'metier',
        label: 'Applications métier'
    },
    {
        value: 'design-system',
        label: 'Design systems'
    },
    {
        value: 'migration-audit',
        label: 'Migration & refonte'
    }
];
