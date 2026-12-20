<script setup lang="ts">
defineProps<{
    title: string;
}>();

const titleId = useId();
</script>

<template>
    <section
        :aria-labelledby="titleId"
        class="grid grid-cols-1 gap-12 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
        <h2
            :id="titleId"
            class="font-display text-[28px] font-semibold tracking-[-0.018em]"
        >
            {{ title }}
        </h2>
        <div class="flex flex-col gap-4">
            <slot />
        </div>
    </section>
</template>
