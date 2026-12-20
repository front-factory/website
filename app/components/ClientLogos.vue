<script setup lang="ts">
const { data: clients } = await useAsyncData('clients', () => queryCollection('clients').first());
</script>

<template>
    <section
        v-if="clients?.items.length"
        aria-labelledby="clients-title"
        class="container-site flex flex-col items-center gap-7 pt-[104px]"
    >
        <h2
            id="clients-title"
            class="label-mono-lg text-muted"
        >
            Ils m'ont fait confiance
        </h2>
        <ul class="grid w-full grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            <li
                v-for="(client, index) in clients.items"
                :key="index"
                class="grid h-20 place-items-center rounded-field border border-dashed border-line-strong text-[13px] text-muted"
            >
                {{ client.name }}
            </li>
        </ul>
    </section>
</template>
