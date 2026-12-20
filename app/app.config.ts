export default defineAppConfig({
    site: {
        email: 'contact@frontfactory.dev',
        availability: 'mars 2027',
        nav: [
            {
                label: 'Accueil',
                to: '/'
            },
            {
                label: 'Réalisations',
                to: '/realisations'
            },
            {
                label: 'Outils',
                to: '/outils'
            },
            {
                label: 'À propos',
                to: '/a-propos'
            },
            {
                label: 'Contact',
                to: '/contact'
            }
        ],
        socials: [
            {
                label: 'LinkedIn',
                url: 'https://www.linkedin.com/in/borisdamevin'
            },
            {
                label: 'GitHub',
                url: 'https://github.com/front-factory'
            }
        ]
    }
});
