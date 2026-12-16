// Tells whether a nav target is the current page or one of its children (`/realisations/[slug]`).
export function useNavActive() {
    const route = useRoute();

    return (to: string) => to === '/'
        ? route.path === '/'
        : route.path === to || route.path.startsWith(`${ to }/`);
}
