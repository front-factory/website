export function useCommandPalette() {
    const isOpen = useState('command-palette-open', () => false);

    function open() {
        isOpen.value = true;
    }

    function close() {
        isOpen.value = false;
    }

    return {
        isOpen,
        open,
        close
    };
}

// Registers the global Ctrl/Cmd+K shortcut. Call it once, client-side only (onMounted).
export function useCommandPaletteShortcut() {
    const { isOpen } = useCommandPalette();

    function onKeydown(event: KeyboardEvent) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            isOpen.value = !isOpen.value;
        }
    }

    onMounted(() => window.addEventListener('keydown', onKeydown));
    onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
}
