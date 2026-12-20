<script setup lang="ts">
const props = withDefaults(defineProps<{
    variant?: 'cta' | 'dark' | 'inverse' | 'outline';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    to?: string;
    href?: string;
}>(), {
    variant: 'cta',
    size: 'md',
    to: undefined,
    href: undefined
});

const component = computed(() => {
    if (props.to) {
        return resolveComponent('NuxtLink');
    }

    return props.href ? 'a' : 'button';
});

const variants = {
    cta: 'bg-cta text-cta-fg',
    dark: 'bg-sel text-sel-fg',
    // On dark surfaces (contact band, mobile menu): same in both themes.
    inverse: 'bg-cyan text-navy',
    outline: 'border-[1.5px] border-ink text-ink'
};

const sizes = {
    sm: 'min-h-11 gap-2.5 px-[18px] text-[15px]',
    md: 'min-h-11 gap-2.5 px-5 text-[15px]',
    lg: 'min-h-14 gap-3 px-7 text-[17px]',
    xl: 'min-h-[60px] gap-3 px-[30px] text-lg'
};
</script>

<template>
    <component
        :is="component"
        :to="to"
        :href="href"
        :type="component === 'button' ? 'button' : undefined"
        class="inline-flex cursor-pointer items-center rounded-pill font-semibold"
        :class="[variants[variant], sizes[size]]"
    >
        <slot name="leading" />
        <slot />
        <slot name="trailing" />
    </component>
</template>
