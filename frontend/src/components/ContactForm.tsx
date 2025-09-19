import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
	const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
	const [error, setError] = useState<string>('')

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault()
		setStatus('sending'); setError('')
		const form = new FormData(e.currentTarget)
		const payload = {
			name: String(form.get('name') || ''),
			email: String(form.get('email') || ''),
			message: String(form.get('message') || '')
		}
		try {
			const res = await fetch((import.meta as any).env.VITE_API_URL + '/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			})
			if (!res.ok) throw new Error('Failed to send')
			setStatus('success')
			;(e.currentTarget as HTMLFormElement).reset()
		} catch (err: any) {
			setError(err?.message || 'Something went wrong')
			setStatus('error')
		}
	}

	return (
		<section id="contact" className="py-20 md:py-28 bg-gray-50">
			<div className="container mx-auto px-6 md:px-10 max-w-3xl">
				<h2 className="text-3xl md:text-4xl font-semibold">Let’s build something great</h2>
				<p className="text-gray-600 mt-2">Tell me about your project or role.</p>
				<motion.form onSubmit={onSubmit} className="mt-8 grid gap-4 bg-white p-6 rounded-2xl shadow-soft"
					initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
					<input name="name" required placeholder="Your name" className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-teal" />
					<input name="email" type="email" required placeholder="Your email" className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-teal" />
					<textarea name="message" required placeholder="Your message" rows={5} className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-teal" />
					<div className="flex items-center gap-4">
						<button disabled={status==='sending'} className="px-5 py-3 rounded-xl bg-teal text-white disabled:opacity-60">
							{status==='sending' ? 'Sending…' : 'Send Message'}
						</button>
						{status==='success' && <span className="text-teal">Thanks! I’ll get back to you shortly.</span>}
						{status==='error' && <span className="text-pink">{error}</span>}
					</div>
				</motion.form>
			</div>
		</section>
	)
}