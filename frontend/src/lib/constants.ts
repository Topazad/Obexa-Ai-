import type { Project } from '../types'

export const developmentProjects: Project[] = [
	{ id: 'saas', title: 'SaaS Dashboard', description: 'Analytics & billing dashboard.', imageUrl: '/assets/dev-saas.svg', tags: ['React','Node','Stripe'], link: '#' },
	{ id: 'ecom', title: 'E‑commerce Store', description: 'High‑converting storefront.', imageUrl: '/assets/dev-ecom.svg', tags: ['Next.js','Tailwind'], link: '#' },
	{ id: 'collab', title: 'Team Collaboration App', description: 'Realtime chat & boards.', imageUrl: '/assets/dev-collab.svg', tags: ['WebSockets','Redis'], link: '#' }
]

export const designProjects: Project[] = [
	{ id: 'brand', title: 'Brand Identity', description: 'Logo + style system.', imageUrl: '/assets/design-brand.svg', tags: ['Branding','Logo'], link: '#' },
	{ id: 'mobile', title: 'Mobile UI Kit', description: 'iOS/Android components.', imageUrl: '/assets/design-mobile.svg', tags: ['UI','Figma'], link: '#' },
	{ id: 'poster', title: 'Poster Series', description: 'Bold typographic layouts.', imageUrl: '/assets/design-poster.svg', tags: ['Graphics','Print'], link: '#' }
]

export const uiUxSlides: string[] = [
	'/assets/ui-1.svg',
	'/assets/ui-2.svg',
	'/assets/ui-3.svg',
	'/assets/ui-4.svg'
]

export const graphics: string[] = [
	'/assets/gfx-1.svg','/assets/gfx-2.svg','/assets/gfx-3.svg','/assets/gfx-4.svg',
	'/assets/gfx-5.svg','/assets/gfx-6.svg'
]

export const socialLinks = {
	linkedin: 'https://www.linkedin.com/',
	dribbble: 'https://dribbble.com/',
	behance: 'https://www.behance.net/',
	github: 'https://github.com/'
}