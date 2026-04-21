/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#faf8f5',
        beige: '#f5f1eb',
        beige2: '#ede6dc',
        beige3: '#e4dccf',
        sakura: '#f7dede',
        sakura2: '#f1c8c8',
        sakura3: '#e5a7a7',
        ink: '#111111',
        ink2: '#2a2a2a',
        ink3: '#4a4a4a',
        mist: '#a8a39a',
        gold: '#c9a56b',
        gold2: '#a88447'
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        jp: ['"Noto Serif JP"', 'serif']
      },
      letterSpacing: {
        'mega': '0.35em',
        'giga': '0.5em'
      },
      transitionTimingFunction: {
        'zen': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'silk': 'cubic-bezier(0.65, 0, 0.35, 1)'
      },
      animation: {
        'slow-pulse': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 8s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}
