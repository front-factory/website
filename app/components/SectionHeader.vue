<script setup lang="ts">
withDefaults(defineProps<{
    label: string;
    title: string;
    mark?: string;
    titleId?: string;
    as?: 'h1' | 'h2';
    centered?: boolean;
}>(), {
    mark: undefined,
    titleId: undefined,
    as: 'h2',
    centered: false
});
</script>

<template>
    <div
        class="flex flex-wrap items-end justify-between gap-6"
        :class="{ 'justify-center': centered }"
    >
        <div
            class="flex flex-col gap-4"
            :class="{ 'items-center text-center': centered }"
        >
            <span class="label-mono-lg text-accent">{{ label }}</span>
            <component
                :is="as"
                :id="titleId"
                :class="centered ? 'max-w-[16em]' : 'max-w-[13em]'"
                class="font-display text-[clamp(34px,4.5vw,52px)] font-bold leading-[1.02] tracking-[-0.032em]"
            >
                {{ mark ? `${title} ` : title }}<span
                    v-if="mark"
                    class="ff-mark"
                >{{ mark }}</span>
            </component>
        </div>
        <p
            v-if="$slots.intro"
            class="max-w-[420px] text-lg leading-[1.6] text-body"
        >
            <slot name="intro" />
        </p>
    </div>
</template>
