<script setup lang="ts">
defineProps<{
    tag: string;
}>();

const box = useTemplateRef<HTMLElement>('box');
const width = ref(0);
const height = ref(0);

let observer: ResizeObserver | undefined;

onMounted(() => {
    if (!box.value) {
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

    observer.observe(box.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <span
        ref="box"
        class="relative inline-flex"
    >
        <slot />
        <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-[-7px] hidden rounded-pill border-[1.5px] border-dashed border-cyan lg:block"
        >
            <span
                v-if="width && height"
                class="absolute bottom-full left-[14px] mb-2 whitespace-nowrap bg-cyan px-2 py-[5px] font-mono text-xs font-medium leading-none text-navy"
            >
                {{ tag }} · {{ width }} × {{ height }}
            </span>
        </span>
    </span>
</template>
