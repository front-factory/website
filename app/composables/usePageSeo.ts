import { SITE_NAME, SITE_TITLE, SITE_URL } from '~~/config';

interface PageSeo {
    // Omit on the home page to use the full site title.
    title?: string;
    description: string;
    image?: string;
}

// Per-page SEO: title, description, Open Graph, Twitter card and canonical URL.
export function usePageSeo({ title, description, image }: PageSeo) {
    const route = useRoute();
    const fullTitle = title ? `${ title } | ${ SITE_NAME }` : SITE_TITLE;
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '');
    const url = `${ SITE_URL }${ path }`;

    useSeoMeta({
        title: fullTitle,
        description,
        ogTitle: fullTitle,
        ogDescription: description,
        ogUrl: url,
        ogType: 'website',
        ogImage: image ?? `${ SITE_URL }/images/logo.png`,
        twitterCard: 'summary'
    });

    useHead({
        link: [{ rel: 'canonical', href: url }]
    });
}
