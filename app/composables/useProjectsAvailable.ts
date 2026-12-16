// Tells whether the `projects` collection has at least one entry (shared key: fetched once).
export function useProjectsAvailable() {
    const { data: count } = useAsyncData('projects-count', () => queryCollection('projects').count());

    return computed(() => (count.value ?? 0) > 0);
}
