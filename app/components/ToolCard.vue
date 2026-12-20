<script setup lang="ts">
import type { Tool } from '~/data/home';

const props = defineProps<{
    tool: Tool;
}>();

// A link is only rendered once its `[…]` placeholder is replaced by a real URL.
const links = computed(() => [
    {
        label: 'GitHub',
        href: props.tool.github
    },
    {
        label: 'Site',
        href: props.tool.site
    }
].filter(link => !link.href.startsWith('[')));

const copied = ref(false);

let resetTimer: ReturnType<typeof setTimeout> | undefined;

// Copies the command without the `$` prompt; silently ignores unavailable or denied clipboard.
async function copyCommand() {
    try {
        await navigator.clipboard.writeText(props.tool.command);
    } catch {
        return;
    }

    copied.value = true;
    clearTimeout(resetTimer);

    resetTimer = setTimeout(() => {
        copied.value = false;
    }, 2000);
}

onBeforeUnmount(() => clearTimeout(resetTimer));
</script>

<template>
    <article class="grid min-w-0 grid-rows-subgrid gap-y-5 rounded-card bg-surface p-8 [grid-row:span_4]">
        <div class="flex min-w-0 flex-col gap-1.5">
            <h3 class="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.018em]">
                {{ tool.name }}
            </h3>
            <span class="font-mono text-[13px] text-muted">{{ tool.subtitle }}</span>
        </div>
        <p class="text-base leading-[1.6] text-body">
            {{ tool.text }}
        </p>
        <div class="flex min-w-0 items-center gap-2 rounded-field bg-inv pl-[18px] pr-1">
            <code class="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-3.5 font-mono text-sm text-[#E3E7EF]"><span class="text-dark-label">$</span> {{ tool.command }}</code>
            <button
                type="button"
                class="inline-flex size-11 shrink-0 items-center justify-center rounded-field text-dark-label hover:text-[#E3E7EF]"
                aria-label="Copier la commande"
                @click="copyCommand"
            >
                <Icon
                    :name="copied ? 'tabler:check' : 'tabler:copy'"
                    size="18"
                    aria-hidden="true"
                />
            </button>
            <span
                class="sr-only"
                role="status"
                aria-live="polite"
            >{{ copied ? 'Commande copiée' : '' }}</span>
        </div>
        <div class="flex min-w-0 flex-col items-start gap-x-4 gap-y-3 sm:flex-row sm:items-center sm:justify-between">
            <span class="label-mono min-w-0 break-words text-muted">{{ tool.tags }}</span>
            <div class="flex shrink-0 flex-nowrap gap-x-5 whitespace-nowrap">
                <template v-if="links.length">
                    <a
                        v-for="link in links"
                        :key="link.label"
                        :href="link.href"
                        target="_blank"
                        rel="noopener"
                        class="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent underline underline-offset-4"
                    >
                        {{ link.label }}
                        <Icon
                            name="tabler:arrow-up-right"
                            size="16"
                            aria-hidden="true"
                        />
                    </a>
                </template>
            </div>
        </div>
    </article>
</template>
