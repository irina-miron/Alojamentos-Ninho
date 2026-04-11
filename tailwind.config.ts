import type { Config } from "tailwindcss";

export default {
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		fontFamily: {
  			sans: [
  				'Poppins',
  				'ui-sans-serif',
  				'system-ui',
  				'sans-serif',
  			],
  		},
  		colors: {
  			// Custom palette — used directly in components
  			green1: 'hsl(var(--green1))',
  			green2: 'hsl(var(--green2))',
  			green3: 'hsl(var(--green3))',
  			yellow1: 'hsl(var(--yellow1))',
  			yellow2: 'hsl(var(--yellow2))',
  			yellow3: 'hsl(var(--yellow3))',
  			almostwhite: 'hsl(var(--almostwhite))',
  			almostblack: 'hsl(var(--almostblack))',
  			almostred: 'hsl(var(--almostred))',
  			// Shadcn/ui semantic aliases (kept for library components)
  			border: 'hsl(var(--green3))',
  			input: 'hsl(var(--green3))',
  			ring: 'hsl(var(--green1))',
  			background: 'hsl(var(--almostwhite))',
  			foreground: 'hsl(var(--green1))',
  			primary: {
  				DEFAULT: 'hsl(var(--green1))',
  				foreground: 'hsl(var(--almostwhite))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--yellow2))',
  				foreground: 'hsl(var(--green1))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--almostred))',
  				foreground: 'hsl(var(--almostwhite))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--almostwhite))',
  				foreground: 'hsl(var(--green2))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--yellow1))',
  				foreground: 'hsl(var(--green1))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--almostwhite))',
  				foreground: 'hsl(var(--green1))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--yellow3))',
  				foreground: 'hsl(var(--green1))'
  			},
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'fade-in': {
  				from: {
  					opacity: '0',
  					transform: 'translateY(20px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-in': 'fade-in 0.6s ease-out forwards'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
