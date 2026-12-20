<script setup lang="ts">
const word = useTemplateRef<HTMLElement>('word');
const width = ref(0);
const height = ref(0);

let observer: ResizeObserver | undefined;

onMounted(() => {
    if (!word.value) {
        return;
    }

    observer = new ResizeObserver(([
        entry
    ]) => {
        if (entry) {
            width.value = Math.round(entry.contentRect.width);
            height.value = Math.round(entry.contentRect.height);
        }
    });

    observer.observe(word.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <span
        ref="word"
        class="relative inline-block text-accent"
    >
        <slot />
        <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-[6px_-10px_-4px] hidden border-[1.5px] border-dashed border-cyan bg-cyan/8 lg:block"
        >
            <span
                v-if="width && height"
                class="absolute -left-[1.5px] top-full mt-1.5 whitespace-nowrap bg-cyan px-2 py-[5px] font-mono text-xs font-medium leading-none tracking-normal text-navy"
            >
                span.accent · {{ width }} × {{ height }}
            </span>
        </span>
    </span>
</template>
