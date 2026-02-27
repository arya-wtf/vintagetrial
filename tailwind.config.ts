/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#f0f4ff',
                    100: '#dde7ff',
                    200: '#c3d2fe',
                    300: '#9db4fd',
                    400: '#748ef9',
                    500: '#5165f4',
                    600: '#3a44e8',
                    700: '#3035cc',
                    800: '#2a2ea5',
                    900: '#282e83',
                    950: '#191c4d',
                },
                gold: {
                    400: '#f5c542',
                    500: '#e8a820',
                    600: '#c98900',
                }
            },
            letterSpacing: {
                tighter: '-0.04em',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            boxShadow: {
                'card': '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px -1px rgba(0,0,0,0.05)',
                'card-hover': '0 10px 25px -5px rgba(58,68,232,0.12), 0 4px 6px -2px rgba(58,68,232,0.07)',
                'feature': '0 20px 60px -10px rgba(58,68,232,0.15)',
            },
            animation: {
                'fade-up': 'fadeUp 0.6s ease-out both',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(24px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
        },
    },
    plugins: [],
}
