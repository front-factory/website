<script setup lang="ts">
import { SHOW_AVAILABILITY } from '~~/config';

const navLinks = useNavLinks();
const isActive = useNavActive();
const { toggle: toggleTheme } = useTheme();
const menuOpen = ref(false);
const scrolled = ref(false);

const nav = useTemplateRef<HTMLElement>('nav');

const indicator = reactive({
    left: 0,
    width: 0,
    visible: false
});

// Becomes true once the sliding indicator is measured: until then the active link paints its own background (SSR).
const placed = ref(false);
// Link under the indicator: the active one (-1: none, indicator hidden).
const activeIndex = computed(() => navLinks.value.findIndex(link => isActive(link.to)));

function placeIndicator() {
    // The indicator is the last child of the nav, after the links.
    const link = nav.value?.children[activeIndex.value] as HTMLElement | undefined;

    if (link && link.offsetWidth > 0) {
        indicator.left = link.offsetLeft;
        indicator.width = link.offsetWidth;
        indicator.visible = true;
    } else {
        indicator.visible = false;
    }

    placed.value = true;
}

function onScroll() {
    scrolled.value = window.scrollY > 0;
}

watch([
    activeIndex,
    () => navLinks.value.length
], placeIndicator, {
    flush: 'post'
});

onMounted(() => {
    onScroll();

    window.addEventListener('scroll', onScroll, {
        passive: true
    });

    placeIndicator();
    // Link widths depend on the font; the observer also covers resizes and the nav leaving `display: none`.
    document.fonts.ready.then(placeIndicator);
    const observer = new ResizeObserver(placeIndicator);

    if (nav.value) {
        observer.observe(nav.value);
    }

    onBeforeUnmount(() => observer.disconnect());
});

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
    <header
        class="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200"
        :class="scrolled ? 'bg-glass-bar shadow-[0_1px_0_var(--line)] backdrop-blur-md' : ''"
    >
        <div class="container-site grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-6 nav:grid-cols-[auto_minmax(0,1fr)_auto]">
            <AppLogo
                priority
                class="max-md:[&_img]:h-8"
            />

            <nav
                ref="nav"
                aria-label="Navigation principale"
                class="relative hidden gap-1 justify-self-center rounded-pill border border-line bg-glass p-1.5 shadow-[0_10px_30px_rgba(11,18,32,0.08)] backdrop-blur-md nav:flex"
            >
                <NuxtLink
                    v-for="(link, index) in navLinks"
                    :key="link.to"
                    :to="link.to"
                    :aria-current="isActive(link.to) ? 'page' : undefined"
                    class="relative z-10 inline-flex min-h-10 items-center rounded-pill px-[18px] text-[15px] font-medium transition-[color,background-color] duration-200 motion-reduce:transition-none"
                    :class="placed ? (index === activeIndex ? 'text-sel-fg' : 'text-ink hover:bg-line') : (isActive(link.to) ? 'bg-sel text-sel-fg' : 'text-ink hover:bg-line')"
                >
                    {{ link.label }}
                </NuxtLink>
                <span
                    aria-hidden="true"
                    class="pointer-events-none absolute top-1.5 h-10 rounded-pill bg-sel transition-[left,width,opacity] duration-[.35s,.35s,.2s] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                    :class="indicator.visible ? 'opacity-100' : 'opacity-0'"
                    :style="{ left: `${indicator.left}px`, width: `${indicator.width}px` }"
                />
            </nav>

            <div class="flex items-center gap-2 justify-self-end">
                <button
                    type="button"
                    aria-label="Changer de thème"
                    class="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-line bg-bg text-ink"
                    @click="toggleTheme"
                >
                    <span class="flex dark:hidden"><Icon
                        name="tabler:moon"
                        size="18"
                    /></span>
                    <span class="hidden dark:flex"><Icon
                        name="tabler:sun"
                        size="18"
                    /></span>
                </button>
                <div
                    v-if="SHOW_AVAILABILITY"
                    class="hidden whitespace-nowrap md:block nav:hidden"
                >
                    <AvailabilityBadge />
                </div>
                <div class="hidden nav:block">
                    <BaseButton
                        to="/contact"
                        class="whitespace-nowrap"
                    >
                        <template #leading>
                            <Icon
                                name="tabler:mail"
                                size="18"
                            />
                        </template>
                        Me contacter
                    </BaseButton>
                </div>
                <div class="nav:hidden">
                    <BaseButton
                        variant="dark"
                        size="sm"
                        aria-haspopup="dialog"
                        @click="menuOpen = true"
                    >
                        <template #leading>
                            <Icon
                                name="tabler:menu-2"
                                size="18"
                            />
                        </template>
                        Menu
                    </BaseButton>
                </div>
            </div>
        </div>
    </header>
    <MobileMenu v-model:open="menuOpen" />
</template>
