<script setup lang="ts">
const open = defineModel<boolean>('open', {
    default: false
});

const { site } = useAppConfig();
const navLinks = useNavLinks();
const route = useRoute();
const isActive = useNavActive();
const dialog = useTemplateRef<HTMLDialogElement>('dialog');

watch(open, (value) => {
    const element = dialog.value;

    if (!element) {
        return;
    }

    if (value && !element.open) {
        element.showModal();
    } else if (!value && element.open) {
        element.close();
    }
});

watch(() => route.fullPath, () => {
    open.value = false;
});

// The dialog is hidden from 1201px up: close it so the scroll lock does not outlive it.
onMounted(() => {
    const desktop = window.matchMedia('(min-width: 1201px)');

    function onChange(event: MediaQueryListEvent) {
        if (event.matches) {
            open.value = false;
        }
    }

    desktop.addEventListener('change', onChange);
    onBeforeUnmount(() => desktop.removeEventListener('change', onChange));
});
</script>

<template>
    <dialog
        ref="dialog"
        aria-labelledby="mobile-menu-title"
        class="fixed inset-0 m-0 size-full max-h-none max-w-none bg-navy p-0 text-white nav:hidden"
        @close="open = false"
    >
        <div class="flex min-h-full flex-col gap-8 px-6 pb-10 pt-8 md:px-10">
            <div class="flex items-center justify-between">
                <span
                    id="mobile-menu-title"
                    class="label-mono text-dark-label"
                >Menu ouvert</span>
                <button
                    type="button"
                    aria-label="Fermer le menu"
                    class="grid size-12 cursor-pointer place-items-center rounded-full border border-dark-line text-white"
                    @click="open = false"
                >
                    <Icon
                        name="tabler:x"
                        size="20"
                    />
                </button>
            </div>

            <div class="mt-auto grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-end md:gap-12">
                <nav aria-label="Navigation principale">
                    <ul class="flex flex-col gap-2">
                        <li
                            v-for="(link, index) in navLinks"
                            :key="link.to"
                        >
                            <NuxtLink
                                :to="link.to"
                                :aria-current="isActive(link.to) ? 'page' : undefined"
                                class="flex items-baseline gap-5"
                                :class="isActive(link.to) ? 'text-cyan' : 'text-white'"
                                @click="open = false"
                            >
                                <span class="label-mono text-dark-label">{{ String(index + 1).padStart(2, '0') }}</span>
                                <span class="font-display text-[clamp(40px,10vw,64px)] font-bold leading-[1.05] tracking-[-0.036em]">{{ link.label }}</span>
                            </NuxtLink>
                        </li>
                    </ul>
                </nav>

                <div class="flex flex-col gap-6">
                    <div class="flex flex-col gap-2">
                        <span class="label-mono text-dark-label">Email</span>
                        <a
                            :href="`mailto:${site.email}`"
                            class="text-lg font-medium text-white"
                        >{{ site.email }}</a>
                    </div>
                    <div class="flex flex-col gap-2">
                        <span class="label-mono text-dark-label">Réseaux</span>
                        <ul class="flex gap-5 text-lg font-medium">
                            <li
                                v-for="social in site.socials"
                                :key="social.label"
                            >
                                <a
                                    :href="social.url"
                                    :target="social.url.startsWith('http') ? '_blank' : undefined"
                                    rel="noopener noreferrer"
                                    class="text-white"
                                >{{ social.label }}</a>
                            </li>
                        </ul>
                    </div>
                    <BaseButton
                        to="/contact"
                        variant="inverse"
                        class="self-start"
                        @click="open = false"
                    >
                        <template #leading>
                            <Icon
                                name="tabler:mail"
                                size="18"
                            />
                        </template>
                        Écrire un email
                    </BaseButton>
                </div>
            </div>
        </div>
    </dialog>
</template>
