import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
	const ref = useRef<HTMLDivElement>(null)
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
	const yLaptop = useTransform(scrollYProgress, [0, 1], [0, -40])
	const yPhone = useTransform(scrollYProgress, [0, 1], [0, -80])
	return (
		<div ref={ref} className="pt-24 md:pt-28">
			<div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center">
				<div>
					<h1 className="text-4xl md:text-6xl font-bold leading-tight">
						I build, design, and transform digital experiences
					</h1>
					<p className="mt-5 text-gray-600 max-w-xl">
						Full‑Stack Developer & Multi‑Disciplinary Designer. I create performant web apps, delightful mobile UIs, and premium brand visuals.
					</p>
					<div className="mt-7 flex gap-3">
						<a href="#contact" className="px-5 py-3 rounded-xl bg-teal text-white shadow-soft">Work with Me</a>
						<a href="#work" className="px-5 py-3 rounded-xl border border-gray-200 hover:border-teal transition-colors">See Portfolio</a>
					</div>
				</div>
				<div className="relative h-[360px] md:h-[420px]">
					<motion.div style={{ y: yLaptop }} className="absolute right-4 top-0 left-0 md:left-auto md:right-12">
						<div className="rounded-xl shadow-soft bg-white p-3 w-[90%] md:w-[420px]">
							<div className="h-[220px] md:h-[260px] rounded-lg bg-gradient-to-br from-teal/15 to-pink/20 flex items-center justify-center">
								<span className="text-gray-500">Laptop mockup (website)</span>
							</div>
						</div>
					</motion.div>
					<motion.div style={{ y: yPhone }} className="absolute bottom-0 right-0">
						<div className="rounded-[24px] shadow-soft bg-white p-3 w-[160px]">
							<div className="h-[280px] rounded-[20px] bg-gradient-to-br from-pink/20 to-teal/15 flex items-center justify-center">
								<span className="text-gray-500 text-sm">Phone mockup (app)</span>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</div>
	)
}