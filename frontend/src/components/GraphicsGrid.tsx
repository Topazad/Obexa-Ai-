import Section from './Section'
import { graphics } from '../lib/constants'

export default function GraphicsGrid() {
	return (
		<Section>
			<h2 className="text-3xl md:text-4xl font-semibold">Graphic Design Showcase</h2>
			<p className="text-gray-600 mt-2">Posters, logos, and brand identities.</p>
			<div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{graphics.map((src, i) => (
					<figure key={i} className="rounded-xl overflow-hidden bg-white shadow-soft">
						<img src={src} alt={`Graphic ${i+1}`} className="w-full h-48 md:h-56 object-cover" />
					</figure>
				))}
			</div>
		</Section>
	)
}