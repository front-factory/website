<script setup lang="ts">
const { site } = useAppConfig();
</script>

<template>
    <span class="inline-flex items-center gap-2.5 rounded-pill border border-line bg-bg px-3.5 py-2 text-sm font-medium">
        <span class="size-2 rounded-full bg-accent text-accent motion-safe:animate-pulse-ring" aria-hidden="true"/>
        Disponible · {{ site.availability }}
    </span>
</template>
