import { motion } from 'framer-motion'
import type { Project } from '../types'

export default function ProjectCard({ project }: { project: Project }) {
	return (
		<motion.a
			href={project.link ?? '#'}
			target={project.link ? '_blank' : undefined}
			rel="noopener noreferrer"
			className="group block rounded-xl bg-white border border-gray-100 shadow-soft overflow-hidden"
			whileHover={{ y: -6 }}
			transition={{ type: 'spring', stiffness: 300, damping: 20 }}
		>
			<div className="aspect-[16/10] bg-gray-50">
				<img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
			</div>
			<div className="p-4">
				<div className="flex items-center justify-between">
					<h3 className="font-semibold">{project.title}</h3>
					<div className="w-2 h-2 rounded-full bg-teal group-hover:bg-pink transition-colors" />
				</div>
				<p className="mt-1 text-sm text-gray-600">{project.description}</p>
				<div className="mt-3 flex flex-wrap gap-2">
					{project.tags.map(t => (
						<span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-100">{t}</span>
					))}
				</div>
			</div>
		</motion.a>
	)
}