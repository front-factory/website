import { SHOW_PROJECTS } from '~~/config';

// Tells whether Réalisations is shown: the switch is on and the `projects` collection has at least one entry (shared key: fetched once).
export function useProjectsAvailable() {
    if (!SHOW_PROJECTS) {
        return computed(() => false);
    }

    const { data: count } = useAsyncData('projects-count', () => queryCollection('projects').count());

    return computed(() => (count.value ?? 0) > 0);
}
