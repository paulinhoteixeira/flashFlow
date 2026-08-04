/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
       
        sans: ["Inter", "sans-serif"],
       
        manrope: ["Manrope", "sans-serif"],
      },
      colors: {
       
        primary: {
          50: '#F3E8FF',
          400: '#7C3AED',
          600: '#6D28D9',
        },
       
        neutral: {
          50: '#F7F9FB',  
          100: '#F0F4F7', 
          200: '#D9E4EA', 
          400: '#E1E9EE',
          500: '#717C82', 
          600: '#566166', 
          900: '#2A3439', 
        }
      },
      backgroundImage: {
        
        'gradient-brand': 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
      }
    },
  },
  plugins: [],
};
