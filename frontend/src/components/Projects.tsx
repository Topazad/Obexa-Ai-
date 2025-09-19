import Section from './Section'
import ProjectCard from './ProjectCard'
import { developmentProjects, designProjects } from '../lib/constants'

export default function Projects() {
	return (
		<Section id="work">
			<h2 className="text-3xl md:text-4xl font-semibold">Development Projects</h2>
			<p className="text-gray-600 mt-2">Web apps, SaaS, and e‑commerce builds.</p>
			<div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{developmentProjects.map(p => <ProjectCard key={p.id} project={p} />)}
			</div>

			<div className="mt-16" id="design">
				<h2 className="text-3xl md:text-4xl font-semibold">Design Projects</h2>
				<p className="text-gray-600 mt-2">Branding, logos, and UI/UX case studies.</p>
				<div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{designProjects.map(p => <ProjectCard key={p.id} project={p} />)}
				</div>
			</div>
		</Section>
	)
}