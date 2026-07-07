/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#16A34A',
        'primary-dark': '#15803D',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        'app-bg': '#F9FAFB',
        'app-border': '#E5E7EB',
        footerBg: '#111827',
      },
      borderRadius: {
        control: '12px',
        card: '20px',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(17, 24, 39, 0.08)',
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
      },
      backgroundImage: {
        'urgent-gradient': 'linear-gradient(90deg, #F97316, #EF4444)',
      },
    },
  },
  plugins: [],
};
