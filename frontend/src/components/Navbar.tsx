import { useEffect, useState } from 'react'

const links = [
	{ href: '#work', label: 'Work' },
	{ href: '#design', label: 'Design' },
	{ href: '#about', label: 'About' },
	{ href: '#contact', label: 'Contact' },
	{ href: '#contact', label: 'Hire Me' }
]

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10)
		onScroll()
		window.addEventListener('scroll', onScroll)
		return () => window.removeEventListener('scroll', onScroll)
	}, [])
	return (
		<nav className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'glass shadow-soft' : 'bg-transparent'}`}>
			<div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
				<a href="#" className="font-semibold text-lg">Dev<span className="text-teal">Design</span></a>
				<div className="hidden md:flex items-center gap-6">
					{links.map(l => (
						<a key={l.label} href={l.href} className="text-sm hover:text-teal transition-colors">{l.label}</a>
					))}
				</div>
				<a href="#contact" className="md:hidden inline-flex items-center justify-center px-4 py-2 rounded-xl bg-teal text-white">Hire Me</a>
			</div>
		</nav>
	)
}