<script setup lang="ts">
withDefaults(defineProps<{
    icon: string;
    title: string;
    text: string;
    footer?: string;
    /** Home offer cards: larger title. */
    home?: boolean;
}>(), {
    footer: undefined,
    home: false
});
</script>

<template>
    <div class="flex h-full flex-col gap-5 rounded-card bg-bg p-8">
        <span class="grid size-[52px] place-items-center rounded-full bg-cyan text-navy">
            <Icon
                :name="icon"
                size="24"
            />
        </span>
        <h3
            class="font-display font-semibold tracking-[-0.018em]"
            :class="home ? 'text-[26px] leading-[1.15]' : 'text-2xl leading-[1.2]'"
        >
            {{ title }}
        </h3>
        <p class="text-base leading-[1.6] text-body">
            {{ text }}
        </p>
        <p
            v-if="footer"
            class="label-mono mt-auto text-muted"
        >
            {{ footer }}
        </p>
    </div>
</template>
