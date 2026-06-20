import { createInertiaApp } from '@inertiajs/react';
import { route } from '@/lib/route';

// Register route helper globally
if (typeof window !== 'undefined') {
    (window as any).route = route;
}

const appName = import.meta.env.VITE_APP_NAME || 'Payroll Manager';

createInertiaApp({
    title: (title) => (title ? `${title} · ${appName}` : appName),
    resolve: (name) => {
        const pages = import.meta.glob('./pages/**/*.tsx', { eager: true });
        return pages[`./pages/${name}.tsx`];
    },
});
