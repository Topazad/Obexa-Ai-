import { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
	id?: string
	className?: string
	children: ReactNode
}

export default function Section({ id, className, children }: Props) {
	return (
		<section id={id} className={`py-20 md:py-28 ${className ?? ''}`}>
			<div className="container mx-auto px-6 md:px-10 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					{children}
				</motion.div>
			</div>
		</section>
	)
}