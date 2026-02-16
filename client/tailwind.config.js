/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                slate: {
                    850: '#1e293b',
                    900: '#0f172a',
                    950: '#020617',
                },
                navy: {
                    900: '#0a192f',
                },
                gold: {
                    400: '#fbbf24',
                    500: '#d4af37',
                    600: '#b89628',
                },
                'soft-white': '#F9FAFB',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            boxShadow: {
                'soft': '20px 20px 60px #d1d5db, -20px -20px 60px #ffffff',
                'floating': '0 10px 40px -10px rgba(0,0,0,0.05)',
                'glow': '0 0 20px rgba(212, 175, 55, 0.2)',
                'inner-soft': 'inset 5px 5px 10px #e2e8f0, inset -5px -5px 10px #ffffff',
            },
            borderRadius: {
                '4xl': '2rem',
            },
            backgroundImage: {
                'subtle-grid': "linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}
