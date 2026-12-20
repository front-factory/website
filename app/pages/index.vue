<script setup lang="ts">
import {
    SHOW_PROJECTS,
    SHOW_STATS,
    SITE_DESCRIPTION
} from '~~/config';

import {
    featuredTools,
    method,
    projectsIntro,
    services,
    stack,
    stats,
    toolsIntro
} from '~/data/home';

const { site } = useAppConfig();

usePageSeo({
    description: SITE_DESCRIPTION
});

// Not queried while Réalisations is hidden: project paths would leak into the payload and get crawled.
const { data: projects } = await useAsyncData('home-projects', () => SHOW_PROJECTS
    ? queryCollection('projects')
        .where('featured', '=', true)
        .order('order', 'ASC')
        .all()
    : Promise.resolve([]));

const hasProjects = useProjectsAvailable();
const yearsOfExperience = useYearsOfExperience();

// Lime share (%) at the start and end of each Méthode step rule.
const methodRule = [
    [
        15,
        40
    ],
    [
        40,
        65
    ],
    [
        65,
        85
    ],
    [
        85,
        100
    ]
];

// Section numbers after Réalisations (02) shift down by one while it is hidden.
const sectionNumber = (n: number) => String(hasProjects.value ? n : n - 1).padStart(2, '0');
</script>

<template>
    <div class="bg-grid">
        <section class="container-site relative flex flex-col gap-10 pb-14 pt-20">
            <div class="flex flex-wrap items-center gap-4">
                <AvailabilityBadge />
                <p class="label-mono-lg text-muted">
                    Développeur front-end senior — Freelance — Nantes
                </p>
            </div>
            <h1 class="font-display text-[clamp(50px,7.2vw,104px)] font-bold leading-[0.98] tracking-[-0.036em]">
                Des interfaces qui <HeroAccent>tiennent</HeroAccent> la route.
            </h1>
            <div class="flex flex-wrap items-end justify-between gap-10 pt-3">
                <p class="max-w-[560px] text-xl leading-[1.55] text-body">
                    Boris Damevin, développeur front-end freelance à Nantes, plus de {{ yearsOfExperience }} ans d'expérience, dont plusieurs postes de lead technique. Vue et Nuxt au cœur, TypeScript partout, au service de refontes d'architecture, de Design Systems et de workflows de qualité.
                </p>
                <div class="flex flex-col items-start gap-3">
                    <HeroInspector tag="a.cta">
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
                            <template #trailing>
                                <Icon
                                    name="tabler:arrow-right"
                                    size="20"
                                />
                            </template>
                        </BaseButton>
                    </HeroInspector>
                    <span class="font-mono text-[13px] text-muted">{{ site.email }}</span>
                </div>
            </div>
            <!-- Decorative stickers, desktop only. -->
            <span
                aria-hidden="true"
                class="pointer-events-none absolute right-16 top-[88px] hidden rotate-[5deg] select-none rounded-[12px] bg-lime px-4 py-2.5 font-mono text-sm font-medium text-navy lg:block"
            >&lt;NuxtPage /&gt;</span>
            <span
                aria-hidden="true"
                class="pointer-events-none absolute right-6 top-[158px] hidden -rotate-[4deg] select-none rounded-[12px] bg-inv px-4 py-2.5 font-mono text-sm font-medium text-white lg:block"
            >TypeScript strict</span>
            <span
                aria-hidden="true"
                class="pointer-events-none absolute right-[150px] top-[236px] hidden rotate-[3deg] select-none rounded-[12px] border-[1.5px] border-ink bg-bg px-4 py-2.5 font-mono text-sm font-medium text-ink lg:block"
            >a11y · AA</span>
        </section>
    </div>

    <div class="container-site grid grid-cols-1 gap-4 pb-10 md:grid-cols-2 lg:grid-cols-4">
        <component
            :is="hasProjects ? resolveComponent('NuxtLink') : 'div'"
            :to="hasProjects ? '/realisations' : undefined"
            class="flex min-h-[168px] flex-col justify-between gap-4 rounded-card bg-inv p-6 text-white md:col-span-2"
        >
            <span class="label-mono text-dark-label">Réalisations</span>
            <span class="flex items-end justify-between gap-4">
                <span class="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.018em]">Refontes d'architecture, Design Systems, sites Nuxt</span>
                <Icon
                    name="tabler:arrow-up-right"
                    size="28"
                    class="shrink-0"
                />
            </span>
        </component>
        <div class="flex min-h-[168px] flex-col justify-between gap-3 rounded-card bg-cyan p-6">
            <span class="label-mono text-cyan-ink">Expérience</span>
            <p class="flex items-baseline gap-2.5">
                <span class="font-display text-[56px] font-bold leading-none tracking-[-0.036em] text-navy">{{ yearsOfExperience }}+</span>
                <span class="text-[15px] text-navy">ans de front&#8209;end</span>
            </p>
        </div>
        <div class="flex min-h-[168px] flex-col justify-between gap-3 rounded-card bg-surface p-6">
            <span class="label-mono text-muted">Cœur de stack</span>
            <ul class="flex flex-wrap gap-2">
                <li
                    v-for="item in stack"
                    :key="item"
                    class="rounded-pill bg-bg px-3 py-1.5 text-sm font-medium"
                >
                    {{ item }}
                </li>
            </ul>
        </div>
    </div>

    <section
        v-if="SHOW_STATS"
        class="container-site pt-6"
        aria-label="Chiffres clés"
    >
        <ul class="grid grid-cols-2 gap-px bg-line py-px lg:grid-cols-4">
            <li class="flex flex-col gap-2 bg-bg px-6 py-8 max-md:px-4 max-md:py-6">
                <span class="font-display text-[64px] font-bold leading-none tracking-[-0.04em] max-md:text-[44px]">{{ yearsOfExperience }}+</span>
                <span class="text-base text-body">ans de front&#8209;end</span>
            </li>
            <li
                v-for="stat in stats"
                :key="stat.label"
                class="flex flex-col gap-2 bg-bg px-6 py-8 max-md:px-4 max-md:py-6"
            >
                <span class="font-display text-[64px] font-bold leading-none tracking-[-0.04em] max-md:text-[44px]">{{ stat.value }}</span>
                <span class="text-base text-body">{{ stat.label }}</span>
            </li>
        </ul>
    </section>

    <div class="tint-band">
        <section
            id="offre"
            aria-labelledby="offre-title"
            class="container-site flex flex-col gap-12"
        >
            <SectionHeader
                label="01 — Offre"
                title="Ce que j'apporte à vos"
                mark="équipes"
                title-id="offre-title"
            >
                <template #intro>
                    Je m'intègre à votre équipe produit, en régie ou au forfait. L'objectif : un produit qui évolue vite et que vos équipes maîtrisent.
                </template>
            </SectionHeader>
            <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <li
                    v-for="service in services"
                    :key="service.title"
                    class="grid-odd-full"
                >
                    <FeatureCard
                        :icon="service.icon"
                        :title="service.title"
                        :text="service.text"
                        :footer="service.footer"
                        home
                    />
                </li>
            </ul>
        </section>
    </div>

    <section
        v-if="projects?.length"
        id="realisations"
        aria-labelledby="realisations-title"
        class="container-site flex flex-col gap-12 pt-[120px]"
    >
        <SectionHeader
            label="02 — Réalisations"
            title="Quelques projets récents"
            title-id="realisations-title"
        >
            <template #intro>
                {{ projectsIntro }}
            </template>
        </SectionHeader>
        <ul class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <li
                v-for="project in projects"
                :key="project.path"
                class="grid-odd-full"
            >
                <ProjectCard
                    :to="project.path"
                    :type="project.type"
                    :year="project.year"
                    :title="project.title"
                    :summary="project.summary"
                    :image="project.cover"
                />
            </li>
        </ul>
    </section>

    <ClientLogos v-if="hasProjects" />

    <section
        id="outils"
        aria-labelledby="outils-title"
        class="container-site flex flex-col gap-12 pt-[120px]"
    >
        <SectionHeader
            :label="`${sectionNumber(3)} — Outils`"
            title="Outils open source"
            title-id="outils-title"
        >
            <template #intro>
                {{ toolsIntro }}
            </template>
        </SectionHeader>
        <ul class="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <li
                v-for="tool in featuredTools"
                :key="tool.name"
                class="grid min-w-0 grid-rows-subgrid gap-y-5 [grid-row:span_4]"
            >
                <ToolCard :tool="tool" />
            </li>
        </ul>
        <NuxtLink
            to="/outils"
            class="inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold text-accent underline underline-offset-4"
        >
            Voir tous les outils
            <Icon
                name="tabler:arrow-right"
                size="18"
                aria-hidden="true"
            />
        </NuxtLink>
    </section>

    <section
        id="methode"
        aria-labelledby="methode-title"
        class="container-site flex flex-col gap-12 pt-[120px]"
    >
        <SectionHeader
            :label="`${sectionNumber(4)} — Méthode`"
            title="Quatre étapes, aucune"
            mark="surprise"
            title-id="methode-title"
            centered
        />
        <ol class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <li
                v-for="(step, index) in method"
                :key="step.title"
                class="flex flex-col gap-3 pt-6"
                :style="{ background: `linear-gradient(90deg, color-mix(in srgb, var(--lime) ${methodRule[index]?.[0]}%, var(--line)), color-mix(in srgb, var(--lime) ${methodRule[index]?.[1]}%, var(--line))) top / 100% 4px no-repeat` }"
            >
                <span class="font-display text-[56px] font-bold leading-none tracking-[-0.04em] text-ink">{{ String(index + 1).padStart(2, '0') }}</span>
                <h3 class="font-display text-[22px] font-semibold tracking-[-0.018em]">
                    {{ step.title }}
                </h3>
                <p class="text-base leading-[1.6] text-body">
                    {{ step.text }}
                </p>
            </li>
        </ol>
    </section>

    <ContactBand
        id="contact"
        :label="`${sectionNumber(5)} — Contact`"
    />
</template>
