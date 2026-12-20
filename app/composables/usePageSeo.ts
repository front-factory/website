import {
    SITE_NAME,
    SITE_TITLE,
    SITE_URL
} from '~~/config';

interface BreadcrumbItem {
    name: string;
    path: string;
}

interface PageSeo {
    // Omit on the home page to use the full site title.
    title?: string;
    description: string;
    // Absolute URL, or a path starting with `/`. Defaults to the 1200x630 share image.
    image?: string;
    // Trail after "Accueil", ending with the current page. Omit on the home page.
    breadcrumb?: BreadcrumbItem[];
    noindex?: boolean;
}

// Per-page SEO: title, description, Open Graph, Twitter card, canonical URL and breadcrumb.
export function usePageSeo({ title, description, image, breadcrumb, noindex }: PageSeo) {
    const route = useRoute();
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_TITLE;
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '');
    const url = `${SITE_URL}${path}`;
    const defaultImage = `${SITE_URL}/images/og.png`;
    const imageUrl = image ? (image.startsWith('/') ? `${SITE_URL}${image}` : image) : defaultImage;
    const isDefaultImage = imageUrl === defaultImage;
    const imageAlt = `${SITE_NAME} - Développeur front-end senior freelance`;

    useSeoMeta({
        title: fullTitle,
        description,
        ogTitle: fullTitle,
        ogDescription: description,
        ogUrl: url,
        ogType: 'website',
        ogSiteName: SITE_NAME,
        ogLocale: 'fr_FR',
        ogImage: imageUrl,
        // Project covers have an unknown size: dimensions are only declared for the default image.
        ogImageWidth: isDefaultImage ? 1200 : undefined,
        ogImageHeight: isDefaultImage ? 630 : undefined,
        ogImageAlt: imageAlt,
        twitterCard: 'summary_large_image',
        twitterTitle: fullTitle,
        twitterDescription: description,
        twitterImage: imageUrl,
        robots: noindex ? 'noindex, follow' : undefined
    });

    useHead({
        link: [
            {
                rel: 'canonical',
                href: url
            }
        ]
    });

    if (breadcrumb?.length) {
        useJsonLd({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
                {
                    name: 'Accueil',
                    path: '/'
                },
                ...breadcrumb
            ].map((item, index) => ({
                '@type': 'ListItem',
                'position': index + 1,
                'name': item.name,
                'item': `${SITE_URL}${item.path === '/' ? '' : item.path}`
            }))
        });
    }
}
