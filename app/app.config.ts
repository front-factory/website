export default defineAppConfig({
    site: {
        email: 'contact@frontfactory.dev',
        availability: 'mars 2027',
        nav: [
            { label: 'Accueil', to: '/' },
            { label: 'Réalisations', to: '/realisations' },
            { label: 'À propos', to: '/a-propos' },
            { label: 'Contact', to: '/contact' }
        ],
        socials: [
            { label: 'LinkedIn', url: '#linkedin' },
            { label: 'GitHub', url: '#github' }
        ]
    }
});
