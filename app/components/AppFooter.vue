<script setup lang="ts">
const { site } = useAppConfig();
const navLinks = useNavLinks();
</script>

<template>
    <footer class="container-site flex flex-col gap-7 pb-10 pt-16">
        <div class="flex flex-wrap items-center justify-between gap-6">
            <AppLogo/>
            <nav aria-label="Navigation du pied de page" class="flex flex-wrap gap-8 text-[15px] font-medium">
                <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to">
                    {{ link.label }}
                </NuxtLink>
            </nav>
        </div>

        <hr class="border-line">

        <div class="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.04em] text-muted">
            <p>© 2026 Front Factory — Entreprise individuelle · Nantes</p>
            <nav aria-label="Mentions légales et réseaux" class="flex flex-wrap gap-6">
                <NuxtLink to="/mentions-legales" class="text-muted">
                    Mentions légales
                </NuxtLink>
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
