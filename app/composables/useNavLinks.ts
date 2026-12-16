// Site nav, without the "Réalisations" entry when there are no projects.
export function useNavLinks() {
    const { site } = useAppConfig();
    const hasProjects = useProjectsAvailable();

    return computed(() => site.nav.filter(link => link.to !== '/realisations' || hasProjects.value));
}
