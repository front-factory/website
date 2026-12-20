import {
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL
} from '~~/config';

export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const SERVICE_ID = `${SITE_URL}/#service`;

// Injects a JSON-LD block in the head. `<` is escaped so the data can never close the script tag.
export function useJsonLd(data: Record<string, unknown>) {
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(data).replace(/</g, '\\u003c')
        }]
    });
}

// Site-wide graph (WebSite, Person, ProfessionalService), injected once from app.vue.
export function useSiteJsonLd() {
    const { site } = useAppConfig();

    const address = {
        '@type': 'PostalAddress',
        'addressLocality': 'Saint-Sébastien-sur-Loire',
        'addressRegion': 'Pays de la Loire',
        'addressCountry': 'FR'
    };

    useJsonLd({
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                'url': SITE_URL,
                'name': SITE_NAME,
                'description': SITE_DESCRIPTION,
                'inLanguage': 'fr-FR',
                'publisher': {
                    '@id': PERSON_ID
                }
            },
            {
                '@type': 'Person',
                '@id': PERSON_ID,
                'name': 'Boris Damevin',
                'jobTitle': 'Développeur front-end senior freelance',
                'url': SITE_URL,
                'image': `${SITE_URL}/images/logo.png`,
                'sameAs': site.socials.map(social => social.url),
                'knowsAbout': [
                    'Vue',
                    'Nuxt',
                    'TypeScript',
                    'Design Systems'
                ],
                'worksFor': {
                    '@id': SERVICE_ID
                }
            },
            {
                '@type': 'ProfessionalService',
                '@id': SERVICE_ID,
                'name': SITE_NAME,
                'url': SITE_URL,
                'description': SITE_DESCRIPTION,
                'logo': `${SITE_URL}/images/logo.png`,
                'image': `${SITE_URL}/images/og.png`,
                'email': site.email,
                'founder': {
                    '@id': PERSON_ID
                },
                address,
                'areaServed': [
                    {
                        '@type': 'City',
                        'name': 'Nantes'
                    },
                    {
                        '@type': 'Country',
                        'name': 'France'
                    }
                ]
            }
        ]
    });
}
