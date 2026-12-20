<script setup lang="ts">
withDefaults(defineProps<{
    to: string;
    type: string;
    year: string;
    title: string;
    summary: string;
    image?: string;
    stack?: string[];
    variant?: 'grid' | 'list';
}>(), {
    image: undefined,
    stack: undefined,
    variant: 'grid'
});
</script>

<template>
    <article class="h-full">
        <NuxtLink
            :to="to"
            class="flex h-full flex-col gap-4 text-ink"
        >
            <MediaSlot
                :src="image"
                :alt="`Capture du projet ${title}`"
                label="Capture du projet"
                class="w-full"
                :class="variant === 'list' ? 'aspect-[16/10] rounded-card' : 'aspect-[4/3] rounded-media'"
            />
            <span class="label-mono text-muted">{{ type }} · {{ year }}</span>
            <h3 class="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.018em]">{{ title }}</h3>
            <p class="text-base leading-[1.6] text-body">{{ summary }}</p>
            <ul
                v-if="stack?.length"
                class="flex flex-wrap gap-2"
                aria-label="Technologies"
            >
                <li
                    v-for="(item, index) in stack"
                    :key="index"
                    class="rounded-pill bg-surface px-3 py-1.5 text-sm font-medium"
                >{{ item }}</li>
            </ul>
        </NuxtLink>
    </article>
</template>
