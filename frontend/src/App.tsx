import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import UIUXCarousel from './components/UIUXCarousel'
import GraphicsGrid from './components/GraphicsGrid'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
	return (
		<>
			<Navbar />
			<main>
				<Hero />
				<Projects />
				<UIUXCarousel />
				<GraphicsGrid />
				<section id="about" className="py-20 md:py-28">
					<div className="max-w-5xl mx-auto px-6 md:px-10">
						<h2 className="text-3xl md:text-4xl font-semibold">About</h2>
						<p className="text-gray-600 mt-4 leading-relaxed">
							I’m a full‑stack developer and designer combining engineering rigor with visual craft.
							I ship robust systems, intuitive interfaces, and distinctive brands for startups and enterprise.
						</p>
					</div>
				</section>
				<ContactForm />
			</main>
			<Footer />
		</>
	)
}