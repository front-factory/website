const STORAGE_KEY = 'ff-consent';
// CNIL: the choice is asked again after 6 months at most.
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 183;

type Consent = 'granted' | 'denied';

function readStored(): Consent | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        const parsed = raw
            ? JSON.parse(raw) as {
                value?: string;
                ts?: number;
            }
            : null;

        if ((parsed?.value === 'granted' || parsed?.value === 'denied') && typeof parsed.ts === 'number' && Date.now() - parsed.ts < MAX_AGE_MS) {
            return parsed.value;
        }

        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Storage unavailable or corrupted: treated as no choice.
    }

    return null;
}

function store(value: Consent) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            value,
            ts: Date.now()
        }));
    } catch {
        // Storage unavailable (private mode): the choice only lasts for the page.
    }
}

// Google Analytics (nuxt-gtag, `initMode: 'manual'`) is never loaded before an explicit "granted".
// Vercel Analytics is cookieless and not gated.
export function useConsent() {
    const choice = useState<Consent | null>('consent-choice', () => null);
    const isOpen = useState<boolean>('consent-open', () => false);
    const { gtag } = useRuntimeConfig().public;

    function loadAnalytics() {
        // Google's documented opt-out switch, cleared when consent is (re)granted.
        (window as unknown as Record<string, boolean>)[`ga-disable-${gtag.id}`] = false;

        if (document.querySelector('script[data-gtag]')) {
            return;
        }

        // The manual mode already queued the `config` commands in `dataLayer`: only the script is missing.
        const script = document.createElement('script');

        script.async = true;
        script.src = `${gtag.url}?id=${gtag.id}`;
        script.dataset.gtag = '';
        document.head.appendChild(script);
    }

    function unloadAnalytics() {
        (window as unknown as Record<string, boolean>)[`ga-disable-${gtag.id}`] = true;

        // Remove the `_ga` and `_ga_*` cookies on the host and its parent domains.
        const parts = location.hostname.split('.');

        const domains = [
            '',
            ...parts.map((_, i) => `;domain=${parts.slice(i).join('.')}`)
        ];

        for (const name of document.cookie.split(';').map(cookie => cookie.split('=')[0]!.trim())) {
            if (name === '_ga' || name.startsWith('_ga_')) {
                for (const domain of domains) {
                    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
                }
            }
        }
    }

    function decide(value: Consent) {
        choice.value = value;
        isOpen.value = false;
        store(value);

        if (value === 'granted') {
            loadAnalytics();
        } else {
            unloadAnalytics();
        }
    }

    // Call once on mount: applies the stored choice or opens the banner.
    function init() {
        const stored = readStored();

        choice.value = stored;

        if (stored === 'granted') {
            loadAnalytics();
        } else if (!stored) {
            isOpen.value = true;
        }
    }

    function reopen() {
        isOpen.value = true;
    }

    return {
        choice,
        isOpen,
        init,
        decide,
        reopen
    };
}
