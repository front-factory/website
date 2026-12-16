<script setup lang="ts">
withDefaults(defineProps<{
    label: string;
    title: string;
    titleId?: string;
    as?: 'h1' | 'h2';
}>(), {
    titleId: undefined,
    as: 'h2'
});
</script>

<template>
    <div class="flex flex-wrap items-end justify-between gap-6">
        <div class="flex flex-col gap-4">
            <span class="label-mono-lg text-accent">{{ label }}</span>
            <component
                :is="as"
                :id="titleId"
                class="max-w-[13em] font-display text-[clamp(34px,4.5vw,52px)] font-bold leading-[1.02] tracking-[-0.032em]"
            >
                {{ title }}
            </component>
        </div>
        <p v-if="$slots.intro" class="max-w-[420px] text-lg leading-[1.6] text-body">
            <slot name="intro"/>
        </p>
    </div>
</template>
