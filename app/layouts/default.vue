<template>
    <div class="flex min-h-screen flex-col pt-[92px] lg:pt-[102px]">
        <a
            href="#main"
            class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-sel focus:px-5 focus:py-3 focus:text-sel-fg"
        >Aller au contenu</a>
        <AppHeader />
        <main
            id="main"
            tabindex="-1"
            class="flex-1 focus:outline-none"
        >
            <slot />
        </main>
        <AppFooter />
        <ConsentBanner />
        <!-- Search palette intentionally disabled for now (also disables Ctrl+K): <CommandPalette/> -->
    </div>
</template>
