<script setup lang="ts">
import { SHOW_PROJECTS } from '~~/config';

if (!SHOW_PROJECTS) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Page introuvable',
        fatal: true
    });
}

const route = useRoute();
const path = `/realisations/${route.params.slug}`;

const { data } = await useAsyncData(`project-${path}`, async () => {
    const [
        project,
        all
    ] = await Promise.all([
        queryCollection('projects').path(path).first(),
        queryCollection('projects').order('order', 'ASC').select('path', 'title').all()
    ]);

    const index = all.findIndex(item => item.path === path);

    return {
        project,
        next: all[(index + 1) % all.length]
    };
});

const project = computed(() => data.value?.project);
const next = computed(() => data.value?.next);

if (!project.value) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Projet introuvable',
        fatal: true
    });
}

usePageSeo({
    title: project.value.title,
    description: project.value.summary,
    image: project.value.cover,
    breadcrumb: [
        {
            name: 'Réalisations',
            path: '/realisations'
        },
        {
            name: project.value.title,
            path
        }
    ]
});

const meta = computed(() => project.value && [
    {
        label: 'Client',
        value: project.value.client
    },
    {
        label: 'Rôle',
        value: project.value.role
    },
    {
        label: 'Durée',
        value: project.value.duration
    },
    {
        label: 'Stack',
        value: project.value.stackText ?? project.value.stack.join(', ')
    }
]);

// Two screenshot slots, filled with the gallery images when there are some.
const gallery = computed(() => [
    project.value?.gallery?.[0],
    project.value?.gallery?.[1]
]);
</script>

<template>
    <article v-if="project">
        <header class="container-site flex flex-col gap-6 pt-14">
            <NuxtLink
                to="/realisations"
                class="label-mono-lg inline-flex min-h-11 items-center gap-2 self-start text-muted"
            >
                <Icon
                    name="tabler:arrow-left"
                    size="18"
                />
                Toutes les réalisations
            </NuxtLink>
            <span class="label-mono-lg text-accent">{{ project.type }} · {{ project.year }}</span>
            <h1 class="max-w-[12em] font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
                {{ project.title }}
            </h1>
            <p class="max-w-[760px] text-[21px] leading-[1.6] text-body">
                {{ project.lead }}
            </p>
            <dl class="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2 lg:grid-cols-4">
                <div
                    v-for="item in meta"
                    :key="item.label"
                    class="flex flex-col gap-1.5 border-t border-line pt-4"
                >
                    <dt class="label-mono text-muted">
                        {{ item.label }}
                    </dt>
                    <dd class="text-[17px] font-semibold">
                        {{ item.value }}
                    </dd>
                </div>
            </dl>
        </header>

        <div class="container-site pt-12">
            <MediaSlot
                :src="project.cover"
                :alt="`Visuel principal du projet ${project.title}`"
                label="Visuel principal du projet"
                class="aspect-video w-full rounded-block"
            />
        </div>

        <div class="container-site flex flex-col gap-14 pt-24">
            <CaseSection title="Contexte">
                <ContentRenderer
                    :value="project"
                    class="flex flex-col gap-4 text-lg leading-[1.6] text-body"
                />
            </CaseSection>
            <CaseSection title="Enjeux">
                <ul class="flex list-disc flex-col gap-2.5 pl-[22px] text-lg leading-[1.6] text-body">
                    <li
                        v-for="(challenge, index) in project.challenges"
                        :key="index"
                    >
                        {{ challenge }}
                    </li>
                </ul>
            </CaseSection>
            <CaseSection title="Ce que j'ai fait">
                <ul class="flex list-disc flex-col gap-2.5 pl-[22px] text-lg leading-[1.6] text-body">
                    <li
                        v-for="(action, index) in project.actions"
                        :key="index"
                    >
                        {{ action }}
                    </li>
                </ul>
            </CaseSection>
            <CaseSection title="Résultats">
                <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <li
                        v-for="(result, index) in project.results"
                        :key="index"
                        class="grid-odd-full flex flex-col gap-2 rounded-card bg-surface p-7"
                    >
                        <span class="font-display text-[44px] font-bold leading-none tracking-[-0.027em]">{{ result.value }}</span>
                        <span class="text-base leading-[1.6] text-body">{{ result.label }}</span>
                    </li>
                </ul>
            </CaseSection>
        </div>

        <ul class="container-site grid grid-cols-1 gap-6 pt-24 md:grid-cols-2">
            <li
                v-for="(image, index) in gallery"
                :key="index"
            >
                <MediaSlot
                    :src="image"
                    :alt="`Capture ${index + 1} du projet ${project.title}`"
                    label="Capture écran"
                    class="aspect-[4/3] w-full rounded-card"
                />
            </li>
        </ul>

        <nav
            v-if="next"
            aria-label="Projet suivant"
            class="container-site pt-24"
        >
            <NuxtLink
                :to="next.path"
                class="flex items-center justify-between gap-6 rounded-block bg-surface p-10 text-ink"
            >
                <span class="flex flex-col gap-2.5">
                    <span class="label-mono text-muted">Projet suivant</span>
                    <span class="font-display text-[36px] font-bold tracking-[-0.027em]">{{ next.title }}</span>
                </span>
                <span
                    class="grid size-16 shrink-0 place-items-center rounded-full bg-cyan text-navy"
                    aria-hidden="true"
                >
                    <Icon
                        name="tabler:arrow-right"
                        size="20"
                    />
                </span>
            </NuxtLink>
        </nav>

        <ContactBand />
    </article>
</template>
