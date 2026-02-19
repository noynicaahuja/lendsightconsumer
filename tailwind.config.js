/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sidebar: '#111111',
        'sidebar-section': '#2a2a2a',
        'sidebar-active': '#2d2d2d',
        'pill-amber': '#C98B1A',
        'pill-coral': '#C04A2E',
        'pill-olive': '#4A6020',
        'stat-bg': '#F7F7F7',
        'table-header': '#6B7280',
        'trend-green': '#16A34A',
        'trend-bg': '#DCFCE7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
