<script setup lang="ts">
type PaletteItem = {
    id: string;
    label: string;
    kind: 'Page' | 'Action';
    icon: string;
    to?: string;
};

const { site } = useAppConfig();
const { isOpen, close } = useCommandPalette();

useCommandPaletteShortcut();

const dialog = useTemplateRef<HTMLDialogElement>('dialog');
const query = ref('');
const activeIndex = ref(0);
const copyStatus = ref<'copied' | 'failed' | null>(null);

let copyTimer: ReturnType<typeof setTimeout> | undefined;

const copyLabels = {
    copied: 'Copié',
    failed: 'Copie impossible'
};

const copyAnnouncements = {
    copied: 'Adresse email copiée',
    failed: 'Copie impossible'
};

const pageIcons: Record<string, string> = {
    '/': 'tabler:home',
    '/realisations': 'tabler:briefcase',
    '/outils': 'tabler:tool',
    '/a-propos': 'tabler:user',
    '/contact': 'tabler:mail'
};

const navLinks = useNavLinks();

const items = computed<PaletteItem[]>(() => [
    ...navLinks.value.map(link => ({
        id: link.to,
        label: link.label,
        kind: 'Page' as const,
        icon: pageIcons[link.to] ?? 'tabler:home',
        to: link.to
    })),
    {
        id: 'copy-email',
        label: 'Copier l’adresse email',
        kind: 'Action',
        icon: 'tabler:copy'
    }
]);

function normalize(value: string) {
    return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

const results = computed(() => {
    const search = normalize(query.value.trim());

    return items.value.filter(item => normalize(item.label).includes(search));
});

const activeId = computed(() => results.value[activeIndex.value] ? optionId(activeIndex.value) : undefined);

function optionId(index: number) {
    return `command-palette-option-${index}`;
}

watch(query, () => {
    activeIndex.value = 0;
});

watch(isOpen, (value) => {
    const element = dialog.value;

    if (!element) {
        return;
    }

    if (value && !element.open) {
        query.value = '';
        activeIndex.value = 0;
        element.showModal();
    } else if (!value && element.open) {
        element.close();
    }
});

async function run(item: PaletteItem | undefined) {
    if (!item) {
        return;
    }

    if (item.to) {
        close();
        await navigateTo(item.to);

        return;
    }

    try {
        await navigator.clipboard.writeText(site.email);
        copyStatus.value = 'copied';
    } catch {
        copyStatus.value = 'failed';
    }

    clearTimeout(copyTimer);

    copyTimer = setTimeout(() => {
        const copied = copyStatus.value === 'copied';

        copyStatus.value = null;

        if (copied) {
            close();
        }
    }, 1200);
}

function onKeydown(event: KeyboardEvent) {
    const count = results.value.length;

    if (event.key === 'ArrowDown' && count) {
        event.preventDefault();
        activeIndex.value = (activeIndex.value + 1) % count;
    } else if (event.key === 'ArrowUp' && count) {
        event.preventDefault();
        activeIndex.value = (activeIndex.value - 1 + count) % count;
    } else if (event.key === 'Enter') {
        event.preventDefault();
        run(results.value[activeIndex.value]);
    }
}

// A click on the backdrop targets the (full-viewport, transparent) dialog itself.
function onDialogClick(event: MouseEvent) {
    if (event.target === dialog.value) {
        close();
    }
}

onBeforeUnmount(() => clearTimeout(copyTimer));
</script>

<template>
    <dialog
        ref="dialog"
        aria-label="Palette de commandes"
        class="fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 text-ink backdrop:bg-[rgba(11,18,32,0.35)]"
        @click="onDialogClick"
        @close="close"
    >
        <div class="mx-auto mt-[92px] w-[min(560px,calc(100%-32px))] overflow-hidden rounded-card bg-bg shadow-[0_24px_60px_rgba(11,18,32,0.25)]">
            <div class="flex items-center gap-3 border-b border-line px-5 py-[18px] text-muted">
                <Icon
                    name="tabler:search"
                    size="20"
                />
                <input
                    v-model="query"
                    type="text"
                    role="combobox"
                    aria-label="Rechercher une page ou une action"
                    aria-autocomplete="list"
                    aria-controls="command-palette-list"
                    :aria-expanded="results.length > 0"
                    :aria-activedescendant="activeId"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="Rechercher une page ou une action…"
                    class="min-w-0 flex-1 bg-transparent text-[17px] text-ink caret-accent outline-none placeholder:text-muted"
                    @keydown="onKeydown"
                >
            </div>

            <ul
                id="command-palette-list"
                role="listbox"
                aria-label="Résultats"
                class="max-h-[min(60vh,360px)] overflow-y-auto p-2"
            >
                <li
                    v-for="(item, index) in results"
                    :id="optionId(index)"
                    :key="item.id"
                    role="option"
                    :aria-selected="index === activeIndex"
                    class="flex cursor-pointer items-center gap-3.5 rounded-field px-3.5 py-3"
                    :class="index === activeIndex ? 'bg-accent-soft' : ''"
                    @click="run(item)"
                    @mousemove="activeIndex = index"
                >
                    <Icon
                        :name="item.icon"
                        size="18"
                        :class="index === activeIndex ? 'text-accent' : 'text-muted'"
                    />
                    <span class="flex-1 text-[15px] font-medium">{{ item.label }}</span>
                    <span class="font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
                        {{ !item.to && copyStatus ? copyLabels[copyStatus] : item.kind }}
                    </span>
                </li>
            </ul>
            <p
                v-if="!results.length"
                class="px-5 pb-6 pt-4 text-[15px] text-muted"
            >
                Aucun résultat.
            </p>

            <p
                class="sr-only"
                aria-live="polite"
            >
                {{ copyStatus ? copyAnnouncements[copyStatus] : '' }}
            </p>
        </div>
    </dialog>
</template>
