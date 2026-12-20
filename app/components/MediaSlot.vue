<script setup lang="ts">
withDefaults(defineProps<{
    src?: string;
    alt?: string;
    label?: string;
}>(), {
    src: undefined,
    alt: '',
    label: undefined
});
</script>

<template>
    <div class="overflow-hidden bg-surface">
        <NuxtImg
            v-if="src"
            :src="src"
            :alt="alt"
            class="size-full object-cover"
        />
        <span
            v-else
            class="grid size-full place-items-center text-[13px] text-muted"
        >{{ label }}</span>
    </div>
</template>
