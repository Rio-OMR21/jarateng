/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media', // Automatically detects dark mode based on device preferences
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"], // Tailwind will scan these files for classes
  theme: {
    extend: {
      fontFamily: {
        mokoto: ['Mokoto', 'Arial', 'sans-serif'], // Define the custom font family
      },
      colors: {
        primary: {
          light: '#B2EBF2',
          DEFAULT: '#00BCD4',
          dark: '#00838F',
        },
        background: {
          light: '#F7FAFC',
          dark: '#1A202C',
        },
        card: {
          light: '#FFFFFF',
          dark: '#2D3748',
        },
        text: {
          light: '#2D3748',
          dark: '#E2E8F0',
        },
        accent: '#FF4081',
        success: '#4CAF50',
        warning: '#FFC107',
        error: '#F44336',
      },
      boxShadow: {
        glow: '0 4px 20px rgba(0, 188, 212, 0.4)', // Cyan glow for effects
      },
    },
  },
  plugins: [],
};
