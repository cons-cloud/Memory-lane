/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // ===== BREAKPOINTS RESPONSIVES =====
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
      
      // ===== TYPOGRAPHY RESPONSIVE =====
      fontSize: {
        'responsive-xs': ['clamp(0.75rem, 2vw, 0.875rem)', { lineHeight: '1.4' }],
        'responsive-sm': ['clamp(0.875rem, 2.5vw, 1rem)', { lineHeight: '1.5' }],
        'responsive-base': ['clamp(1rem, 3vw, 1.125rem)', { lineHeight: '1.6' }],
        'responsive-lg': ['clamp(1.125rem, 3.5vw, 1.25rem)', { lineHeight: '1.5' }],
        'responsive-xl': ['clamp(1.25rem, 4vw, 1.5rem)', { lineHeight: '1.4' }],
        'responsive-2xl': ['clamp(1.5rem, 5vw, 2rem)', { lineHeight: '1.3' }],
        'responsive-3xl': ['clamp(2rem, 6vw, 3rem)', { lineHeight: '1.2' }],
        'responsive-4xl': ['clamp(2.5rem, 8vw, 4rem)', { lineHeight: '1.1' }],
        'responsive-5xl': ['clamp(3rem, 10vw, 5rem)', { lineHeight: '1.1' }],
      },
      
      // ===== SPACING RESPONSIVE =====
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem',
      },
      
      // ===== COLORS OPTIMISEES =====
      colors: {
        primary: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        secondary: {
          50: '#fef7ff',
          100: '#fdf2ff',
          200: '#fce7ff',
          300: '#fbcfe8',
          400: '#f7a7d3',
          500: '#f472b6',
          600: '#ec4899',
          700: '#db2777',
          800: '#be185d',
          900: '#9d174d',
          950: '#831843',
        },
        accent: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
      },
      
      // ===== ANIMATIONS OPTIMISEES =====
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      
      // ===== KEYFRAMES PERSONNALISES =====
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' }
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #d946ef' },
          '100%': { boxShadow: '0 0 20px #d946ef, 0 0 30px #d946ef' }
        }
      },
      
      // ===== TRANSITIONS OPTIMISEES =====
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
        'transform': 'transform',
        'all': 'all',
      },
      
      transitionDuration: {
        '0': '0ms',
        '75': '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '700': '700ms',
        '1000': '1000ms',
      },
      
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      // ===== SHADOWS OPTIMISEES =====
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'large': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(217, 70, 239, 0.3)',
        'glow-lg': '0 0 40px rgba(217, 70, 239, 0.4)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      },
      
      // ===== BORDER RADIUS OPTIMISEES =====
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      
      // ===== GRADIENTS OPTIMISEES =====
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-memory': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-primary': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'gradient-accent': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'gradient-warm': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'gradient-cool': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      },
      
      // ===== BACKDROP BLUR OPTIMISEES =====
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '40px',
      },
      
      // ===== Z-INDEX OPTIMISEES =====
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      
      // ===== ASPECT RATIO OPTIMISEES =====
      aspectRatio: {
        'auto': 'auto',
        'square': '1 / 1',
        'video': '16 / 9',
        'photo': '4 / 3',
        'wide': '21 / 9',
        'ultrawide': '32 / 9',
      },
      
      // ===== CONTAINER OPTIMISEES =====
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
        },
      },
      
      // ===== FONT FAMILY OPTIMISEES =====
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'],
        'serif': ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        'mono': ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
        'display': ['Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
      
      // ===== LINE HEIGHT OPTIMISEES =====
      lineHeight: {
        'extra-tight': '1.1',
        'tight': '1.2',
        'snug': '1.3',
        'normal': '1.4',
        'relaxed': '1.5',
        'loose': '1.6',
        'extra-loose': '1.8',
      },
      
      // ===== LETTER SPACING OPTIMISEES =====
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'normal': '0em',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
      
      // ===== OPACITY OPTIMISEES =====
      opacity: {
        '0': '0',
        '5': '0.05',
        '10': '0.1',
        '15': '0.15',
        '20': '0.2',
        '25': '0.25',
        '30': '0.3',
        '35': '0.35',
        '40': '0.4',
        '45': '0.45',
        '50': '0.5',
        '55': '0.55',
        '60': '0.6',
        '65': '0.65',
        '70': '0.7',
        '75': '0.75',
        '80': '0.8',
        '85': '0.85',
        '90': '0.9',
        '95': '0.95',
        '100': '1',
      },
    },
  },
  plugins: [
    // ===== PLUGIN POUR LES UTILITAIRES RESPONSIVES =====
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.text-responsive-xs': {
          fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
          lineHeight: '1.4',
        },
        '.text-responsive-sm': {
          fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',
          lineHeight: '1.5',
        },
        '.text-responsive-base': {
          fontSize: 'clamp(1rem, 3vw, 1.125rem)',
          lineHeight: '1.6',
        },
        '.text-responsive-lg': {
          fontSize: 'clamp(1.125rem, 3.5vw, 1.25rem)',
          lineHeight: '1.5',
        },
        '.text-responsive-xl': {
          fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
          lineHeight: '1.4',
        },
        '.text-responsive-2xl': {
          fontSize: 'clamp(1.5rem, 5vw, 2rem)',
          lineHeight: '1.3',
        },
        '.text-responsive-3xl': {
          fontSize: 'clamp(2rem, 6vw, 3rem)',
          lineHeight: '1.2',
        },
        '.text-responsive-4xl': {
          fontSize: 'clamp(2.5rem, 8vw, 4rem)',
          lineHeight: '1.1',
        },
        '.text-responsive-5xl': {
          fontSize: 'clamp(3rem, 10vw, 5rem)',
          lineHeight: '1.1',
        },
        '.container-responsive': {
          width: '100%',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          '@screen sm': {
            maxWidth: '640px',
            paddingLeft: '1.5rem',
            paddingRight: '1.5rem',
          },
          '@screen md': {
            maxWidth: '768px',
            paddingLeft: '2rem',
            paddingRight: '2rem',
          },
          '@screen lg': {
            maxWidth: '1024px',
            paddingLeft: '2.5rem',
            paddingRight: '2.5rem',
          },
          '@screen xl': {
            maxWidth: '1280px',
            paddingLeft: '3rem',
            paddingRight: '3rem',
          },
          '@screen 2xl': {
            maxWidth: '1536px',
            paddingLeft: '4rem',
            paddingRight: '4rem',
          },
        },
        '.grid-responsive': {
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: '1fr',
          '@screen sm': {
            gap: '1.5rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          },
          '@screen lg': {
            gap: '2rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          },
        },
        '.card-responsive': {
          backgroundColor: 'white',
          borderRadius: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          padding: '1.5rem',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          '@screen md': {
            padding: '2rem',
          },
          '@screen lg': {
            padding: '2.5rem',
          },
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },
        },
        '.btn-responsive': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0.75rem 1.5rem',
          fontSize: '0.875rem',
          fontWeight: '600',
          borderRadius: '0.5rem',
          transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          border: 'none',
          textDecoration: 'none',
          whiteSpace: 'nowrap',
          minHeight: '2.75rem',
          '@screen md': {
            padding: '0.875rem 2rem',
            fontSize: '1rem',
            minHeight: '3rem',
          },
          '&:focus': {
            outline: '2px solid #667eea',
            outlineOffset: '2px',
          },
        },
        '.form-responsive': {
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          width: '100%',
          maxWidth: '100%',
          '@screen md': {
            gap: '2rem',
          },
        },
        '.input-responsive': {
          width: '100%',
          padding: '0.875rem 1rem',
          fontSize: '1rem',
          border: '2px solid #e5e7eb',
          borderRadius: '0.5rem',
          transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
          backgroundColor: 'white',
          '@screen md': {
            padding: '1rem 1.25rem',
            fontSize: '1.125rem',
          },
          '&:focus': {
            outline: 'none',
            borderColor: '#667eea',
            boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
          },
        },
        '.nav-responsive': {
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          zIndex: '50',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          '&.dark': {
            backgroundColor: 'rgba(17, 24, 39, 0.95)',
            borderBottomColor: 'rgba(255, 255, 255, 0.1)',
          },
        },
        '.nav-content': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem',
          maxWidth: '1280px',
          margin: '0 auto',
          '@screen md': {
            padding: '1.5rem 2rem',
          },
        },
        '.sidebar-responsive': {
          position: 'fixed',
          top: '0',
          left: '0',
          height: '100vh',
          width: '100%',
          backgroundColor: 'white',
          transform: 'translateX(-100%)',
          transition: 'transform 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: '40',
          overflowY: 'auto',
          '@screen lg': {
            width: '280px',
            transform: 'translateX(0)',
            position: 'relative',
            height: 'auto',
          },
          '&.open': {
            transform: 'translateX(0)',
          },
        },
        '.main-responsive': {
          paddingTop: '4rem',
          minHeight: '100vh',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          '@screen lg': {
            paddingTop: '2rem',
            paddingLeft: '280px',
          },
        },
        '.dashboard-responsive': {
          display: 'grid',
          gap: '1.5rem',
          padding: '1rem',
          '@screen md': {
            gap: '2rem',
            padding: '2rem',
          },
          '@screen lg': {
            gap: '2.5rem',
            padding: '2.5rem',
          },
        },
        '.memory-card-responsive': {
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          padding: '1.5rem',
          backgroundColor: 'white',
          borderRadius: '1rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          '@screen md': {
            padding: '2rem',
            gap: '1.5rem',
          },
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
        '.modal-responsive': {
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '100',
          padding: '1rem',
        },
        '.modal-content-responsive': {
          backgroundColor: 'white',
          borderRadius: '1rem',
          padding: '1.5rem',
          maxWidth: '90vw',
          maxHeight: '90vh',
          overflowY: 'auto',
          width: '100%',
          '@screen md': {
            padding: '2rem',
            maxWidth: '600px',
          },
          '@screen lg': {
            maxWidth: '800px',
          },
        },
        '.loading-responsive': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          minHeight: '200px',
          '@screen md': {
            padding: '4rem',
            minHeight: '300px',
          },
        },
        '.animate-fade-in': {
          animation: 'fadeIn 0.3s ease-out',
        },
        '.animate-slide-in': {
          animation: 'slideIn 0.3s ease-out',
        },
        '.animate-pulse': {
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        '.transform-gpu': {
          transform: 'translateZ(0)',
          willChange: 'transform',
        },
        '.img-responsive': {
          maxWidth: '100%',
          height: 'auto',
          objectFit: 'cover',
        },
        '.font-display': {
          fontDisplay: 'swap',
        },
        '.focus-visible': {
          outline: '2px solid #667eea',
          outlineOffset: '2px',
        },
        '.skip-link': {
          position: 'absolute',
          top: '-40px',
          left: '6px',
          backgroundColor: '#667eea',
          color: 'white',
          padding: '8px',
          textDecoration: 'none',
          borderRadius: '4px',
          zIndex: '1000',
          '&:focus': {
            top: '6px',
          },
        },
      };
      addUtilities(newUtilities);
    },
  ],
};
