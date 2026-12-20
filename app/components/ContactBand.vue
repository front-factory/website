<script setup lang="ts">
withDefaults(defineProps<{
    label?: string;
}>(), {
    label: 'Contact'
});

const { site } = useAppConfig();
</script>

<template>
    <section
        aria-labelledby="contact-band-title"
        class="container-site pt-[120px]"
    >
        <div class="flex flex-wrap items-end justify-between gap-10 rounded-band bg-inv px-6 py-10 text-white md:px-16 md:py-[72px]">
            <div class="flex max-w-[640px] flex-col gap-5">
                <span class="label-mono-lg text-dark-label">{{ label }}</span>
                <h2
                    id="contact-band-title"
                    class="font-display text-[clamp(36px,6vw,64px)] font-bold leading-none tracking-[-0.036em]"
                >
                    Un projet front&#8209;end en <span class="text-lime">t&ecirc;te</span>&nbsp;?
                </h2>
                <p class="text-lg leading-[1.6] text-dark-text">
                    Décrivez votre contexte en quelques lignes, un email suffit pour démarrer.
                </p>
            </div>
            <div class="flex flex-col items-start gap-3">
                <BaseButton
                    to="/contact"
                    size="xl"
                    variant="inverse"
                >
                    <template #leading>
                        <Icon
                            name="tabler:mail"
                            size="20"
                        />
                    </template>
                    Me contacter
                    <template #trailing>
                        <Icon
                            name="tabler:arrow-right"
                            size="20"
                        />
                    </template>
                </BaseButton>
                <span class="font-mono text-[13px] text-dark-text">{{ site.email }}</span>
            </div>
        </div>
    </section>
</template>
