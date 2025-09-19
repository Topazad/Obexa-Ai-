import type { Config } from 'tailwindcss'

export default {
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				teal: {
					DEFAULT: '#0ea5a4',
				},
				pink: {
					DEFAULT: '#ff7ab6',
				},
			},
			boxShadow: {
				soft: '0 10px 30px rgba(0,0,0,0.08)',
			},
			borderRadius: {
				xl: '1.25rem',
			},
		},
	},
	plugins: [],
} satisfies Config