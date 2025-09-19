import { socialLinks } from '../lib/constants'

export default function Footer() {
	return (
		<footer className="py-12">
			<div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
				<p className="text-sm text-gray-600">© {new Date().getFullYear()} DevDesign. All rights reserved.</p>
				<div className="flex items-center gap-5">
					<a className="hover:text-teal" href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
					<a className="hover:text-teal" href={socialLinks.dribbble} target="_blank" rel="noreferrer">Dribbble</a>
					<a className="hover:text-teal" href={socialLinks.behance} target="_blank" rel="noreferrer">Behance</a>
					<a className="hover:text-teal" href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
				</div>
			</div>
		</footer>
	)
}