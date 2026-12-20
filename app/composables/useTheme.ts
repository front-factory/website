const STORAGE_KEY = 'ff-theme';

type Theme = 'light' | 'dark';

function readStored(): Theme | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY);

        return value === 'light' || value === 'dark' ? value : null;
    } catch {
        return null;
    }
}

function apply(theme: Theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
}

// The initial class is set by the inline head script (nuxt.config) before paint.
// No state is rendered from JS: icons and logos switch through the `dark:` variant.
// Call once, from a component that is always mounted: it follows the system
// setting while the visitor has not forced a theme.
export function useTheme() {
    function toggle() {
        const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';

        apply(next);

        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Storage unavailable (private mode): the choice only lasts for the page.
        }
    }

    onMounted(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)');

        function onChange(event: MediaQueryListEvent) {
            if (!readStored()) {
                apply(event.matches ? 'dark' : 'light');
            }
        }

        media.addEventListener('change', onChange);
        onBeforeUnmount(() => media.removeEventListener('change', onChange));
    });

    return {
        toggle
    };
}
