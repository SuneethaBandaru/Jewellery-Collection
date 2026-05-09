export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      
      serif: ['Playfair Display', 'Georgia', 'serif'],
      
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
    extend: {
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmerMove: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        badgePop: {
          '0%': { transform: 'scale(0)' },
          '70%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        slideUp: 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        fadeIn: 'fadeIn 0.4s ease forwards',
        shimmerMove: 'shimmerMove 2s linear infinite',
        scaleIn: 'scaleIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards',
        badgePop: 'badgePop 0.3s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      colors: {
        
        'canvas': 'var(--color-canvas)',
        'surface': 'var(--color-surface)',
        'ink': 'var(--color-ink)',
        'ink-light': 'var(--color-ink-light)',
        'divider': 'var(--color-divider)',
   
        'gem': 'var(--color-gem)',
        'gem-dark': 'var(--color-gem-dark)',
        'gem-light': 'var(--color-gem-light)',
     
        'amber': 'var(--color-amber)',
        
        'rarity-ultra': 'var(--color-rarity-ultra)',
        'rarity-rare': 'var(--color-rarity-rare)',
        'rarity-common': 'var(--color-rarity-common)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.10)',
        'modal': '0 24px 64px rgba(0,0,0,0.20)',
        'nav': '0 1px 0 rgba(0,0,0,0.06)',
      },
    },
  },
}
