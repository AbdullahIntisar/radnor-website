/**
 * Open/closed state of the quote list drawer, shared by the header button,
 * "Add to Quote" buttons and the drawer itself.
 */

let open = false;
const listeners = new Set<() => void>();

function set(value: boolean) {
  if (open === value) return;
  open = value;
  listeners.forEach((l) => l());
}

export const quoteDrawer = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => open,
  getServerSnapshot: () => false,
  open: () => set(true),
  close: () => set(false),
};
