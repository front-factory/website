<script setup lang="ts">
import { SHOW_AVAILABILITY, SITE_URL } from '~~/config';

const { site } = useAppConfig();

const description = 'Un projet front-end en tête ? Écrivez-moi : décrivez votre contexte, vos délais et vos attentes, je reviens vers vous personnellement.';

usePageSeo({
    title: 'Contact - développeur front-end à Nantes',
    description,
    breadcrumb: [
        {
            name: 'Contact',
            path: '/contact'
        }
    ]
});

useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'url': `${SITE_URL}/contact`,
    'name': 'Contact',
    description,
    'inLanguage': 'fr-FR',
    'isPartOf': {
        '@id': WEBSITE_ID
    },
    'about': {
        '@id': SERVICE_ID
    }
});

const projectTypes = PROJECT_TYPES;

const initialForm = () => ({
    name: '',
    email: '',
    company: '',
    type: projectTypes[0] as string,
    message: '',
    website: ''
});

const form = reactive(initialForm());

const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle');

const fieldClass = 'min-h-[52px] w-full rounded-field border border-field bg-bg px-4 py-3 text-base text-ink disabled:opacity-60';

// Posts the form to the server API, which sends it through Resend; `website` is the honeypot field.
async function submit() {
    status.value = 'sending';

    try {
        await $fetch('/api/contact', {
            method: 'POST',
            body: form
        });

        Object.assign(form, initialForm());
        status.value = 'success';
    } catch {
        status.value = 'error';
    }
}
</script>

<template>
    <section class="container-site pt-[72px]">
        <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div class="flex flex-col gap-6">
                <span class="label-mono-lg text-accent">Contact</span>
                <h1 class="font-display text-[clamp(44px,6vw,80px)] font-bold leading-none tracking-[-0.036em]">
                    Parlons de votre projet.
                </h1>
                <p class="text-lg leading-[1.6] text-body">
                    Un email suffit pour démarrer : décrivez votre contexte, vos délais et ce que vous attendez. Je reviens vers vous personnellement.
                </p>
                <a
                    :href="`mailto:${site.email}`"
                    class="flex items-center justify-between gap-4 rounded-block bg-inv p-7 text-white"
                >
                    <span class="flex min-w-0 flex-col gap-2">
                        <span class="label-mono text-dark-label">Email</span>
                        <span class="break-all font-display md:whitespace-nowrap md:break-normal text-[clamp(19px,5vw,28px)] font-semibold tracking-[-0.018em]">{{ site.email }}</span>
                    </span>
                    <span
                        class="grid size-14 shrink-0 place-items-center rounded-full bg-cyan text-navy"
                        aria-hidden="true"
                    >
                        <Icon
                            name="tabler:arrow-right"
                            size="20"
                        />
                    </span>
                </a>
                <dl class="border-b border-line">
                    <div
                        v-if="SHOW_AVAILABILITY"
                        class="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-4 border-t border-line py-[18px]"
                    >
                        <dt class="label-mono text-muted">
                            Disponibilité
                        </dt>
                        <dd class="inline-flex items-center gap-2.5 text-[17px] font-medium">
                            <span
                                class="size-2 rounded-full bg-accent"
                                aria-hidden="true"
                            />
                            {{ site.availability }}
                        </dd>
                    </div>
                    <div class="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-4 border-t border-line py-[18px]">
                        <dt class="label-mono text-muted">
                            Localisation
                        </dt>
                        <dd class="text-[17px] font-medium">
                            Nantes · télétravail ou présentiel
                        </dd>
                    </div>
                    <div class="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-4 border-t border-line py-[18px]">
                        <dt class="label-mono text-muted">
                            Réseaux
                        </dt>
                        <dd class="flex gap-5 text-[17px] font-medium">
                            <a
                                v-for="social in site.socials"
                                :key="social.label"
                                :href="social.url"
                            >{{ social.label }}</a>
                        </dd>
                    </div>
                </dl>
            </div>

            <form
                class="relative grid grid-cols-1 gap-5 rounded-block bg-surface p-10 md:grid-cols-2"
                @submit.prevent="submit"
            >
                <h2 class="mb-1 font-display text-[28px] font-semibold tracking-[-0.018em] md:col-span-2">
                    Ou décrivez votre besoin ici
                </h2>
                <fieldset
                    :disabled="status === 'sending'"
                    class="contents"
                >
                    <div class="flex flex-col gap-2">
                        <label
                            for="contact-name"
                            class="text-sm font-semibold"
                        >Nom</label>
                        <input
                            id="contact-name"
                            v-model="form.name"
                            type="text"
                            name="name"
                            autocomplete="name"
                            required
                            :class="fieldClass"
                        >
                    </div>
                    <div class="flex flex-col gap-2">
                        <label
                            for="contact-email"
                            class="text-sm font-semibold"
                        >Email</label>
                        <input
                            id="contact-email"
                            v-model="form.email"
                            type="email"
                            name="email"
                            autocomplete="email"
                            required
                            :class="fieldClass"
                        >
                    </div>
                    <div class="flex flex-col gap-2 md:col-span-2">
                        <label
                            for="contact-company"
                            class="text-sm font-semibold"
                        >Entreprise</label>
                        <input
                            id="contact-company"
                            v-model="form.company"
                            type="text"
                            name="company"
                            autocomplete="organization"
                            :class="fieldClass"
                        >
                    </div>
                    <fieldset class="flex flex-col gap-2.5 md:col-span-2">
                        <legend class="mb-2.5 text-sm font-semibold">
                            Type de projet
                        </legend>
                        <div class="flex flex-wrap gap-2">
                            <label
                                v-for="type in projectTypes"
                                :key="type"
                                class="relative"
                            >
                                <input
                                    v-model="form.type"
                                    type="radio"
                                    name="type"
                                    :value="type"
                                    class="peer absolute inset-0 size-full cursor-pointer opacity-0"
                                >
                                <span class="inline-flex min-h-11 items-center rounded-pill border border-line-strong bg-bg px-4 text-[15px] font-medium text-ink peer-disabled:opacity-60 peer-checked:border-sel peer-checked:bg-sel peer-checked:text-sel-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent">{{ type }}</span>
                            </label>
                        </div>
                    </fieldset>
                    <div class="flex flex-col gap-2 md:col-span-2">
                        <label
                            for="contact-message"
                            class="text-sm font-semibold"
                        >Message</label>
                        <textarea
                            id="contact-message"
                            v-model="form.message"
                            name="message"
                            rows="6"
                            required
                            :class="[fieldClass, 'resize-y']"
                        />
                    </div>
                    <div
                        class="absolute -left-[9999px] size-px overflow-hidden"
                        aria-hidden="true"
                    >
                        <label for="contact-website">Ne pas remplir</label>
                        <input
                            id="contact-website"
                            v-model="form.website"
                            type="text"
                            name="website"
                            tabindex="-1"
                            autocomplete="off"
                        >
                    </div>
                </fieldset>
                <div class="flex flex-col items-start gap-4 md:col-span-2">
                    <BaseButton
                        type="submit"
                        size="lg"
                        :disabled="status === 'sending'"
                        class="disabled:cursor-wait disabled:opacity-60"
                    >
                        {{ status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message' }}
                        <template #trailing>
                            <Icon
                                name="tabler:arrow-right"
                                size="20"
                            />
                        </template>
                    </BaseButton>
                    <p
                        v-if="status === 'success'"
                        role="status"
                        class="text-base font-medium"
                    >
                        Merci, votre message est bien parti. Je reviens vers vous très vite.
                    </p>
                    <p
                        v-else-if="status === 'error'"
                        role="alert"
                        class="text-base font-medium"
                    >
                        L’envoi a échoué. Réessayez, ou écrivez-moi directement à
                        <a
                            :href="`mailto:${site.email}`"
                            class="underline"
                        >{{ site.email }}</a>.
                    </p>
                </div>
            </form>
        </div>
    </section>
</template>
