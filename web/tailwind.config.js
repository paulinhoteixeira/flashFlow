/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Substitui a fonte padrão do Tailwind pela Inter
        sans: ["Inter", "sans-serif"],
        // Cria uma classe específica para a Manrope
        manrope: ["Manrope", "sans-serif"],
      },
      colors: {
        // Tons de roxo (Identidade Visual)
        primary: {
          50: '#F3E8FF',
          400: '#7C3AED',
          600: '#6D28D9',
        },
        // Tons de fundo e texto
        neutral: {
          50: '#F7F9FB',  // Fundo super claro
          100: '#F0F4F7', // Fundo levemente acinzentado
          200: '#D9E4EA', // Bordas ou divisórias
          400: '#E1E9EE',
          500: '#717C82', // Textos secundários
          600: '#566166', // Textos de destaque médio
          900: '#2A3439', // Títulos e textos principais
        }
      },
      backgroundImage: {
        // Gradiente pronto para uso em botões e ícones
        'gradient-brand': 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
      }
    },
  },
  plugins: [],
};
