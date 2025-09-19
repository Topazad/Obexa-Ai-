import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import Section from './Section'
import { uiUxSlides } from '../lib/constants'

export default function UIUXCarousel() {
	const x = useMotionValue(0)
	const width = 320
	const gap = 16
	const total = uiUxSlides.length
	const trackWidth = total * (width + gap)

	useEffect(() => {
		const controls = animate(x, [-trackWidth, 0], {
			duration: 18,
			repeat: Infinity,
			ease: 'linear'
		})
		return () => controls.stop()
	}, [trackWidth, x])

	const translateX = useTransform(x, latest => latest % trackWidth)

	return (
		<Section>
			<h2 className="text-3xl md:text-4xl font-semibold">UI/UX Highlights</h2>
			<p className="text-gray-600 mt-2">Mobile screens and dashboard previews.</p>
			<div className="overflow-hidden mt-8">
				<motion.div style={{ x: translateX }} className="flex" aria-hidden>
					{uiUxSlides.concat(uiUxSlides).map((src, i) => (
						<div key={i} className="mr-4 last:mr-0 w-[320px]">
							<div className="rounded-2xl shadow-soft overflow-hidden bg-white">
								<img src={src} alt={`UI slide ${i+1}`} className="w-full h-[620px] object-cover" />
							</div>
						</div>
					))}
				</motion.div>
			</div>
		</Section>
	)
}