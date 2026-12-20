<script setup lang="ts">
defineProps<{
    priority?: boolean;
}>();
</script>

<template>
    <NuxtLink
        to="/"
        class="block"
    >
        <img
            src="/images/logo.svg"
            alt="Front Factory"
            :width="202"
            :height="40"
            :fetchpriority="priority ? 'high' : undefined"
            :loading="priority ? 'eager' : 'lazy'"
            class="block h-10 w-auto dark:hidden"
        >
        <img
            src="/images/logo-dark.svg"
            alt="Front Factory"
            :width="202"
            :height="40"
            :loading="priority ? 'eager' : 'lazy'"
            class="hidden h-10 w-auto dark:block"
        >
    </NuxtLink>
</template>
