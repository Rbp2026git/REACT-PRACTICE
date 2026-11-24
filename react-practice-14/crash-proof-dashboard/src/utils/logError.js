// Tiny error store
let errors = [];
const listeners = new Set();

export function logError({widget, message, stack}) {
    errors = [
        { 
            id: crypto.randomUUID(), 
            time: new Date().toLocaleDateString(), 
            widget, 
            message, 
            stack
        },
        ...errors,
    ];
    listeners.forEach((l) => l());
}

export function clearErrors() {
    errors = [];
    listeners.forEach((l) => l());
}

export const subscribe = (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
}

// Must return the SAME array reference until something changes
export const getSnapshot = () => errors;