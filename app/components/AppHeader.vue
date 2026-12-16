<script setup lang="ts">
const { site } = useAppConfig();
const navLinks = useNavLinks();
const { open: openPalette } = useCommandPalette();
const isActive = useNavActive();
const { toggle: toggleTheme } = useTheme();
const menuOpen = ref(false);
const scrolled = ref(false);

function onScroll() {
    scrolled.value = window.scrollY > 0;
}

onMounted(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
    <header
        class="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200"
        :class="scrolled ? 'bg-glass-bar shadow-[0_1px_0_var(--line)] backdrop-blur-md' : ''"
    >
        <div class="container-site grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <AppLogo priority class="max-md:[&_img]:h-8"/>

            <nav
                aria-label="Navigation principale"
                class="hidden gap-1 rounded-pill border border-line bg-glass p-1.5 shadow-[0_10px_30px_rgba(11,18,32,0.08)] backdrop-blur-md lg:flex"
            >
                <NuxtLink
                    v-for="link in navLinks"
                    :key="link.to"
                    :to="link.to"
                    :aria-current="isActive(link.to) ? 'page' : undefined"
                    class="inline-flex min-h-10 items-center rounded-pill px-[18px] text-[15px] font-medium"
                    :class="isActive(link.to) ? 'bg-sel text-sel-fg' : 'text-ink'"
                >
                    {{ link.label }}
                </NuxtLink>
            </nav>

            <div class="flex items-center gap-2 justify-self-end">
                <button
                    type="button"
                    aria-label="Changer de thème"
                    class="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-line bg-bg text-ink"
                    @click="toggleTheme"
                >
                    <span class="flex dark:hidden"><Icon name="tabler:moon" size="18"/></span>
                    <span class="hidden dark:flex"><Icon name="tabler:sun" size="18"/></span>
                </button>
                <button
                    type="button"
                    aria-label="Rechercher"
                    aria-haspopup="dialog"
                    class="hidden size-11 cursor-pointer items-center justify-center rounded-pill border border-line bg-bg text-muted lg:inline-flex"
                    @click="openPalette"
                >
                    <Icon name="tabler:search" size="18"/>
                </button>
                <div class="hidden lg:block">
                    <BaseButton :href="`mailto:${ site.email }`">
                        <template #leading>
                            <Icon name="tabler:mail" size="18"/>
                        </template>
                        Écrire un email
                    </BaseButton>
                </div>
                <div class="lg:hidden">
                    <BaseButton variant="dark" size="sm" aria-haspopup="dialog" @click="menuOpen = true">
                        <template #leading>
                            <Icon name="tabler:menu-2" size="18"/>
                        </template>
                        Menu
                    </BaseButton>
                </div>
            </div>
        </div>
    </header>
    <MobileMenu v-model:open="menuOpen"/>
</template>
