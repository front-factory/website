<script setup lang="ts">
const { isOpen, init, decide } = useConsent();
const dialog = ref<HTMLElement | null>(null);
const hasInitialized = ref(false);

onMounted(() => {
    init();
    hasInitialized.value = true;
});

// Move focus to the dialog only when it is reopened on demand (footer link), not on first load.
watch(isOpen, async (open) => {
    if (open && hasInitialized.value) {
        await nextTick();
        dialog.value?.querySelector<HTMLElement>('button')?.focus();
    }
});
</script>

<template>
    <ClientOnly>
        <div
            v-if="isOpen"
            ref="dialog"
            role="dialog"
            aria-label="Gestion des cookies"
            class="fixed inset-x-4 bottom-4 z-[70] mx-auto flex max-w-[720px] flex-col gap-4 rounded-card border border-line bg-bg p-5 shadow-lg md:flex-row md:items-center md:gap-6"
        >
            <p class="text-[15px] leading-[1.55] text-body">
                Ce site utilise Google Analytics pour mesurer son audience, uniquement si vous l’acceptez.
                <NuxtLink
                    to="/mentions-legales#cookies"
                    class="font-medium text-ink underline underline-offset-2"
                >En savoir plus</NuxtLink>
            </p>
            <div class="flex shrink-0 gap-3">
                <BaseButton
                    variant="outline"
                    @click="decide('denied')"
                >
                    Refuser
                </BaseButton>
                <BaseButton
                    variant="outline"
                    @click="decide('granted')"
                >
                    Accepter
                </BaseButton>
            </div>
        </div>
    </ClientOnly>
</template>
