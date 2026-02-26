/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'robot-blue': '#00d2ff',
                'robot-orange': '#ff9000',
                'robot-dark': '#0a0a0c',
                'robot-panel': 'rgba(15, 15, 20, 0.7)',
            },
            backgroundImage: {
                'cockpit': "url('/images/bg.png')",
                'carbon': "radial-gradient(circle, #1a1a1a 0%, #0a0a0a 100%)",
            },
            animation: {
                'scan': 'scan 2s linear infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
            },
            keyframes: {
                scan: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100%)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: 0.5, filter: 'brightness(1)' },
                    '50%': { opacity: 1, filter: 'brightness(1.5)' },
                }
            }
        },
    },
    plugins: [],
}
