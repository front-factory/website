<script setup lang="ts">
const { site } = useAppConfig();
const navLinks = useNavLinks();
const { reopen } = useConsent();
</script>

<template>
    <footer class="container-site flex flex-col gap-7 pb-10 pt-16">
        <div class="flex flex-wrap items-center justify-between gap-6 max-md:flex-col max-md:items-start">
            <AppLogo />
            <nav
                aria-label="Navigation du pied de page"
                class="flex flex-wrap gap-8 text-[15px] font-medium max-md:grid max-md:w-full max-md:grid-cols-[repeat(2,minmax(0,1fr))] max-md:gap-x-6 max-md:gap-y-0"
            >
                <NuxtLink
                    v-for="link in navLinks"
                    :key="link.to"
                    :to="link.to"
                    class="max-md:flex max-md:min-h-11 max-md:items-center"
                >
                    {{ link.label }}
                </NuxtLink>
            </nav>
        </div>

        <hr class="border-line">

        <div class="flex flex-wrap items-center justify-between gap-4 font-mono max-lg:flex-col-reverse max-lg:items-start max-lg:gap-3 text-xs uppercase tracking-[0.04em] text-muted">
            <p>© 2026 Front Factory — Entreprise individuelle · Nantes</p>
            <nav
                aria-label="Mentions légales et réseaux"
                class="flex flex-wrap gap-6"
            >
                <NuxtLink
                    to="/mentions-legales"
                    class="text-muted"
                >
                    Mentions légales
                </NuxtLink>
                <button
                    type="button"
                    class="cursor-pointer uppercase text-muted"
                    @click="reopen"
                >
                    Gérer les cookies
                </button>
                <a
                    v-for="social in site.socials"
                    :key="social.label"
                    :href="social.url"
                    :target="social.url.startsWith('http') ? '_blank' : undefined"
                    rel="noopener noreferrer"
                    class="text-muted"
                >{{ social.label }}</a>
            </nav>
        </div>
    </footer>
</template>
