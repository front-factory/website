<script setup lang="ts">
defineProps<{
    priority?: boolean;
}>();
</script>

<template>
    <NuxtLink to="/" class="block">
        <NuxtImg
            src="/images/logo.png"
            alt="Front Factory"
            :width="195"
            :height="40"
            :fetchpriority="priority ? 'high' : undefined"
            :loading="priority ? 'eager' : 'lazy'"
            class="block h-10 w-auto dark:hidden"
        />
        <NuxtImg
            src="/images/logo-dark.png"
            alt="Front Factory"
            :width="195"
            :height="40"
            :loading="priority ? 'eager' : 'lazy'"
            class="hidden h-10 w-auto dark:block"
        />
    </NuxtLink>
</template>
