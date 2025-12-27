/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#51bebd', // existing theme-color1
                    50: '#f0fdfd',
                    100: '#ccfbfb',
                    200: '#99f6f6',
                    300: '#5eead',
                    400: '#2dd4d3',
                    500: '#51bebd',
                    600: '#0d9488', // darker teal for hover
                    700: '#0f766e',
                },
                secondary: {
                    DEFAULT: '#5d4794', // existing theme-color2
                    50: '#f5f3ff',
                    100: '#ede9fe',
                    200: '#ddd6fe',
                    300: '#c4b5fd',
                    400: '#a78bfa',
                    500: '#8b5cf6',
                    600: '#7c3aed',
                    700: '#5d4794',
                },
                accent: {
                    DEFAULT: '#a470ad', // existing theme-color3
                }
            },
            fontFamily: {
                sans: ['var(--font-figtree)', 'Figtree', 'Poppins', 'Inter', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
            },
            container: {
                center: true,
                padding: '1rem',
            },
        },
    },
    plugins: [],
}
