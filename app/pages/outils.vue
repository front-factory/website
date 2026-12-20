<script setup lang="ts">
import {
    toolCategories,
    tools,
    toolsIntro
} from '~/data/home';

const selected = ref('Tous');
const filtered = computed(() => selected.value === 'Tous' ? tools : tools.filter(tool => tool.category === selected.value));

usePageSeo({
    title: 'Outils open source pour Vue et Nuxt',
    description: 'Les outils open source de Front Factory : composants Vue 3 headless, plugin Readmore et thème VitePress.',
    breadcrumb: [
        {
            name: 'Outils',
            path: '/outils'
        }
    ]
});
</script>

<template>
    <section class="container-site flex flex-col gap-6 pt-[72px]">
        <span class="label-mono-lg text-accent">Outils</span>
        <h1 class="max-w-[12em] font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
            Outils open source pour Vue, Nuxt et Sass
        </h1>
        <p class="max-w-[640px] text-lg leading-[1.6] text-body">
            {{ toolsIntro }}
        </p>
        <div
            role="group"
            aria-label="Filtrer les outils"
            class="flex flex-wrap gap-2 pt-4"
        >
            <button
                v-for="category in toolCategories"
                :key="category"
                type="button"
                :aria-pressed="selected === category"
                class="min-h-11 cursor-pointer rounded-pill px-[18px] text-[15px] font-medium"
                :class="selected === category ? 'bg-sel text-sel-fg' : 'bg-surface text-ink'"
                @click="selected = category"
            >
                {{ category }}
            </button>
        </div>
    </section>

    <section
        id="outils"
        aria-label="Liste des outils"
        class="container-site pt-12"
    >
        <ul class="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <li
                v-for="tool in filtered"
                :key="tool.name"
                class="grid min-w-0 grid-rows-subgrid gap-y-5 [grid-row:span_4]"
            >
                <ToolCard :tool="tool" />
            </li>
        </ul>
    </section>

    <ContactBand />
</template>
