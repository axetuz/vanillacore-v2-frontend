export default {
  content: [
    './pages/**/*.{vue,js}',
    './components/**/*.{vue,js}',
    './layouts/**/*.{vue,js}',
    './plugins/**/*.js',
    './nuxt.config.{js,ts}', // Убедитесь, что ваши пути верны
  ],
  theme: {
    extend: {
      typography: (theme) => ({
        DEFAULT: {
          css: {
            h1: {
              color: white,
              fontSize: '2.25rem',
              fontWeight: '700',
            },
            h2: {
              color: theme('colors.white'),
              fontSize: '1.875rem',
              fontWeight: '600',
            },
            h3: {
              color: theme('colors.white'),
              fontSize: '1.5rem',
              fontWeight: '500',
            },
            // Настройте другие элементы по необходимости
          },
        },
      }),
    },
    fontFamily: {
      'Ermilov': ['Ermilov', 'sans-serif' ]
    },
    keyframes: {
      fadeIn: {
        '0%': { opacity: '0' },
        '100%': { opacity: '1' },
      },
      slideDown: {
        '0%': { transform: 'translateY(-10px)', opacity: '0' },
        '100%': { transform: 'translateY(0)', opacity: '1' },
      },
      slideDownOpen: {
        '0%': { transform: 'translateY(-5px)', opacity: '0', filter: 'blur(5px)'},
        '100%': { transform: 'translateY(0)', opacity: '1', filter: 'blur(0px)'},
      },
      textanimation: {
        '0%': { transform: 'scale(-50px)', opacity: '0'},
        '50%': { transform: 'scale(0)', opacity: '1'},
        '100%': { transform: 'scale(50px)', opacity: '0'}
      },
      // Добавьте свои ключевые кадры здесь
    },
    animation: {
      fadeIn: 'fadeIn 0.3s ease-in-out forwards',
      slideDown: 'slideDown 0.3s ease-in-out 0s 1 normal both',
      slideDownOpen: 'slideDownOpen 0.6s ease-in-out 0.2s 1 normal both',
      textanimation: 'textanimation 4.5s ease-in-out 0.1s'
      // Добавьте свои анимации здесь
    },
    extend: {},
  },
  plugins: [],
}
