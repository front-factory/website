<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{
    error: NuxtError;
}>();

const hasProjects = useProjectsAvailable();
const isNotFound = computed(() => props.error.statusCode === 404);

useSeoMeta({
    title: () => isNotFound.value ? 'Page introuvable' : 'Une erreur est survenue',
    robots: 'noindex'
});
</script>

<template>
    <NuxtLayout>
        <section class="container-site flex flex-col items-center gap-6 pb-16 pt-24 text-center">
            <span
                v-if="isNotFound"
                class="font-display text-[clamp(120px,18vw,240px)] font-bold leading-[0.9] tracking-[-0.045em] text-accent"
                aria-hidden="true"
            >404</span>
            <h1 class="font-display text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.032em]">
                {{ isNotFound ? 'Cette page s\'est camouflée.' : 'Une erreur est survenue.' }}
            </h1>
            <p
                v-if="isNotFound"
                class="max-w-[520px] text-lg leading-[1.6] text-body"
            >
                Même notre caméléon ne la trouve pas. Elle a peut-être été déplacée ou supprimée.
            </p>
            <div class="flex flex-wrap justify-center gap-3 pt-2">
                <BaseButton
                    to="/"
                    variant="dark"
                    size="lg"
                >
                    Retour à l'accueil
                </BaseButton>
                <BaseButton
                    v-if="hasProjects"
                    to="/realisations"
                    variant="outline"
                    size="lg"
                >
                    Voir les réalisations
                    <template #trailing>
                        <Icon
                            name="tabler:arrow-right"
                            size="20"
                        />
                    </template>
                </BaseButton>
            </div>
        </section>
    </NuxtLayout>
</template>
