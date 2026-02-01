/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
                serif: ['Cormorant Garamond', 'serif'],
            },
            colors: {
                champagne: {
                    100: '#F9F5EB',
                    200: '#E8DFC5',
                    300: '#D6C89F',
                    400: '#C5B279',
                    500: '#B49B53',
                    600: '#907C42',
                    700: '#6C5D32',
                },
                midnight: {
                    950: '#020408',
                    900: '#0B0F17',
                    800: '#151B26',
                }
            },
            backgroundImage: {
                'noise': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E')",
            }
        },
    },
    plugins: [],
}
