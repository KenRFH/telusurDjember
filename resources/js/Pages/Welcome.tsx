import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
                <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    Welcome to Inertia.js with React & Tailwind v4!
                </h1>
            </div>
        </>
    );
}
