import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // CUI Grade Colors
                'cui-1': '#52C41A', // Green - No damage
                'cui-2': '#A0D911', // Light green - Minor
                'cui-3': '#FAAD14', // Orange - Moderate
                'cui-4': '#FF7875', // Light red - Significant
                'cui-5': '#F5222D', // Red - Severe
                // App colors
                primary: '#1677ff',
                'background-light': '#FFFFFF',
                'background-dark': '#0f1923',
            },
        },
    },
    plugins: [],
    // Disable Tailwind's preflight to avoid conflicts with Ant Design
    corePlugins: {
        preflight: false,
    },
};

export default config;
