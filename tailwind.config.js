/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    darkMode: "class",
    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", "ui-sans-serif", "system-ui"],
                inter: ["Inter", "sans-serif"],
                dmsans: ["DM Sans", "sans-serif"],
                spacegrotesk: ["Space Grotesk", "sans-serif"],
                lato: ["Lato", "sans-serif"]


            },
            colors: {
                "california-gold": "#B6842D",
                "kawaii-yellow": "#EBDA8D",
                "gold": "#B7862F",
                "dark-charcoal": "#333333",
                "blackMain": "#1B1B1B",
                "purple": "#705CFE",

            },
            spacing: {
                128: "32rem",
            },
            keyframes: {
                scroll: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-100%)" },
                },
            },
            animation: {
                scroll: "scroll 15s linear infinite",
            },
            screens: {
                "3xl": "1600px",
            },
        },
    },
    plugins: [],
};
