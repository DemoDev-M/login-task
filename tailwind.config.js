/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                TK: {
                    background: '#131921',
                    default: '#131921',
                },
            },
            clipPath: {
                'polygon-custom': 'polygon(0 0, 100% 0, 70% 100%, 0% 100%)',
            },
        },
    },
    plugins: [],
};
