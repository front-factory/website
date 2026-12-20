<script setup lang="ts">
import { categories, realisationsIntro } from '~/data/realisations';
import type { CategoryValue } from '~/data/realisations';
import { SHOW_PROJECTS } from '~~/config';

if (!SHOW_PROJECTS) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Page introuvable',
        fatal: true
    });
}

usePageSeo({
    title: 'Réalisations',
    description: realisationsIntro,
    breadcrumb: [
        {
            name: 'Réalisations',
            path: '/realisations'
        }
    ]
});

const route = useRoute();

const { data: projects } = await useAsyncData('projects', () => queryCollection('projects')
    .order('order', 'ASC')
    .all());

// The query string only exists at runtime on a static site: read it after mount so the
// first client render matches the prerendered HTML.
const mounted = ref(false);

onMounted(() => {
    mounted.value = true;
});

const selected = computed<CategoryValue | null>(() => {
    const value = mounted.value ? route.query.categorie : undefined;

    return categories.find(category => category.value === value)?.value ?? null;
});

const filtered = computed(() => (projects.value ?? []).filter(project => !selected.value || project.category === selected.value));

function select(value: CategoryValue | null) {
    navigateTo({
        query: value
            ? {
                categorie: value
            }
            : {}
    }, {
        replace: true
    });
}

const filters = [
    {
        value: null,
        label: 'Tous'
    },
    ...categories
];
</script>

<template>
    <section class="container-site flex flex-col gap-6 pt-[72px]">
        <span class="label-mono-lg text-accent">Réalisations</span>
        <h1 class="max-w-[12em] font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
            Projets &amp; études de cas
        </h1>
        <p class="max-w-[640px] text-lg leading-[1.6] text-body">
            {{ realisationsIntro }}
        </p>
        <div
            role="group"
            aria-label="Filtrer les projets"
            class="flex flex-wrap gap-2 pt-4"
        >
            <button
                v-for="filter in filters"
                :key="filter.label"
                type="button"
                :aria-pressed="selected === filter.value"
                class="min-h-11 cursor-pointer rounded-pill px-[18px] text-[15px] font-medium"
                :class="selected === filter.value ? 'bg-sel text-sel-fg' : 'bg-surface text-ink'"
                @click="select(filter.value)"
            >
                {{ filter.label }}
            </button>
        </div>
    </section>

    <section
        aria-label="Liste des projets"
        class="container-site pt-12"
    >
        <ul class="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
            <li
                v-for="project in filtered"
                :key="project.path"
            >
                <ProjectCard
                    :to="project.path"
                    :type="project.type"
                    :year="project.year"
                    :title="project.title"
                    :summary="project.summary"
                    :image="project.cover"
                    :stack="project.stack"
                    variant="list"
                />
            </li>
        </ul>
    </section>

    <ContactBand />
</template>
