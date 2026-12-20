<script setup lang="ts">
import { principles, stackGroups } from '~/data/about';
import { SHOW_PORTRAIT, SITE_URL } from '~~/config';

const description = 'Boris Damevin, développeur front-end senior freelance à Nantes : Vue, Nuxt, TypeScript, Design Systems et workflows de qualité.';

usePageSeo({
    title: 'À propos - développeur front-end freelance',
    description,
    breadcrumb: [
        {
            name: 'À propos',
            path: '/a-propos'
        }
    ]
});

useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    'url': `${SITE_URL}/a-propos`,
    'name': 'À propos',
    description,
    'inLanguage': 'fr-FR',
    'isPartOf': {
        '@id': WEBSITE_ID
    },
    'mainEntity': {
        '@id': PERSON_ID
    }
});

const hasProjects = useProjectsAvailable();
const yearsOfExperience = useYearsOfExperience();
</script>

<template>
    <section class="container-site pt-[72px]">
        <div
            class="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)]"
            :class="{ 'md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]': SHOW_PORTRAIT }"
        >
            <div
                class="flex flex-col gap-6"
                :class="{ 'max-w-3xl': !SHOW_PORTRAIT }"
            >
                <span class="label-mono-lg text-accent">À propos</span>
                <h1 class="font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
                    Bonjour, je suis <span class="text-accent">Boris</span>.
                </h1>
                <p class="text-lg leading-[1.6] text-body">
                    Développeur front&#8209;end senior depuis plus de {{ yearsOfExperience }} ans, dont plusieurs postes
                    de lead technique, je conçois des interfaces fiables, performantes et évolutives. Vue et Nuxt sont
                    mon cœur de métier, au service de refontes d'architecture, de Design Systems et de workflows de
                    qualité, avec une exigence technique guidée par la sensibilité UX.
                </p>
                <p class="text-lg leading-[1.6] text-body">
                    Basé à Nantes, j'interviens en télétravail ou en présentiel, en freelance sous le nom Front Factory.
                    J'accompagne mes clients du cadrage technique aux choix d'architecture, avec une vision stratégique
                    et des recommandations structurantes sur tout le cycle projet.
                </p>
                <div class="flex flex-wrap gap-3 pt-2">
                    <BaseButton
                        to="/contact"
                        size="lg"
                    >
                        <template #leading>
                            <Icon
                                name="tabler:mail"
                                size="20"
                            />
                        </template>
                        Me contacter
                    </BaseButton>
                    <BaseButton
                        v-if="hasProjects"
                        to="/realisations"
                        variant="outline"
                        size="lg"
                    >
                        Voir les réalisations
                        <template #trailing>
                            <Icon
                                name="tabler:arrow-right"
                                size="20"
                            />
                        </template>
                    </BaseButton>
                </div>
            </div>
            <MediaSlot
                v-if="SHOW_PORTRAIT"
                label="Portrait"
                class="aspect-[4/5] w-full rounded-block"
            />
        </div>
    </section>

    <div class="tint-band">
        <section
            aria-labelledby="principes-title"
            class="container-site flex flex-col gap-12"
        >
            <div class="flex flex-col gap-4">
                <span class="label-mono-lg text-accent">Ce qui me guide</span>
                <h2
                    id="principes-title"
                    class="font-display text-[clamp(32px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.032em]"
                >
                    Ma
                    façon de travailler
                </h2>
            </div>
            <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <li
                    v-for="principle in principles"
                    :key="principle.title"
                    class="grid-odd-full"
                >
                    <FeatureCard
                        :icon="principle.icon"
                        :title="principle.title"
                        :text="principle.text"
                    />
                </li>
            </ul>
        </section>
    </div>

    <section
        aria-labelledby="stack-title"
        class="container-site flex flex-col gap-12 pt-[120px]"
    >
        <div class="flex flex-col gap-4">
            <span class="label-mono-lg text-accent">Stack &amp; outils</span>
            <h2
                id="stack-title"
                class="font-display text-[clamp(32px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.032em]"
            >
                Mes outils
                au quotidien
            </h2>
        </div>
        <ul class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <li
                v-for="group in stackGroups"
                :key="group.label"
                class="grid-odd-full flex flex-col gap-4 border-t-2 border-ink pt-5"
            >
                <span class="label-mono text-muted">{{ group.label }}</span>
                <ul class="flex flex-wrap gap-2">
                    <li
                        v-for="item in group.items"
                        :key="item"
                        class="rounded-pill bg-surface px-3 py-1.5 text-sm font-medium"
                    >
                        {{ item }}
                    </li>
                </ul>
            </li>
        </ul>
    </section>

    <section
        aria-labelledby="parcours-title"
        class="container-site flex flex-col gap-8 pt-[120px]"
    >
        <div class="flex flex-col gap-4">
            <span class="label-mono-lg text-accent">Parcours</span>
            <h2
                id="parcours-title"
                class="font-display text-[clamp(32px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.032em]"
            >
                Expérience
            </h2>
        </div>
        <p class="max-w-3xl text-lg leading-[1.6] text-body">
            {{ yearsOfExperience }} ans de front‑end, dont plusieurs postes de lead technique. J'ai piloté des refontes d'architecture, mis en place des Design Systems et livré pour des grands comptes. Vous profitez de ce recul dès le cadrage : des choix techniques posés, et un code que votre équipe reprend et fait évoluer.
        </p>
    </section>

    <ContactBand label="Contact" />
</template>
