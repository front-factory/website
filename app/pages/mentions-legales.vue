<script setup lang="ts">
const { data: page } = await useAsyncData('legal', () => queryCollection('legal').first());

const description = 'Mentions légales du site Front Factory : éditeur, hébergement, propriété intellectuelle et données personnelles.';

usePageSeo({
    title: 'Mentions légales',
    description,
    breadcrumb: [
        {
            name: 'Mentions légales',
            path: '/mentions-legales'
        }
    ]
});
</script>

<template>
    <section
        v-if="page"
        class="container-site pt-[72px]"
    >
        <div class="flex max-w-[760px] flex-col gap-10">
            <header class="flex flex-col gap-5">
                <span class="label-mono-lg text-accent">Informations légales</span>
                <h1 class="font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
                    Mentions légales
                </h1>
                <p class="text-base leading-[1.6] text-muted">
                    Dernière mise à jour : {{ page.updated }}
                </p>
            </header>
            <ContentRenderer
                :value="page"
                class="[&_h2:not(:first-child)]:mt-10 [&_h2]:mb-3 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-7 [&_h2]:font-display [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:tracking-[-0.018em] [&_p]:text-[17px] [&_p]:leading-[1.6] [&_p]:text-body [&_p]:text-pretty [&_p]:break-words [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-ink [&_p_a]:text-accent [&_p_a]:underline [&_p_a]:underline-offset-4 [&_p_a]:transition-opacity hover:[&_p_a]:opacity-80"
            />
        </div>
    </section>
</template>
