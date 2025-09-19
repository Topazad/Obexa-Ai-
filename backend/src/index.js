import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()

const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
app.use(cors({ origin: allowedOrigin }))
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ ok: true }))

async function getTransporter() {
	if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_HOST) {
		return nodemailer.createTransport({
			host: process.env.SMTP_HOST,
			port: Number(process.env.SMTP_PORT || 587),
			secure: process.env.SMTP_SECURE === 'true',
			auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
		})
	}
	// Dev fallback: Ethereal test account
	const testAccount = await nodemailer.createTestAccount()
	return nodemailer.createTransport({
		host: 'smtp.ethereal.email',
		port: 587,
		secure: false,
		auth: { user: testAccount.user, pass: testAccount.pass },
	})
}

app.post('/api/contact', async (req, res) => {
	const { name, email, message } = req.body || {}
	if (!name || !email || !message) {
		return res.status(400).json({ error: 'Missing required fields' })
	}
	try {
		const transporter = await getTransporter()
		const mailFrom = process.env.CONTACT_FROM || process.env.SMTP_USER || 'no-reply@example.com'
		const mailTo = process.env.CONTACT_TO || process.env.SMTP_USER || 'no-reply@example.com'

		const info = await transporter.sendMail({
			from: `"Portfolio Contact" <${mailFrom}>`,
			to: mailTo,
			subject: `New inquiry from ${name}`,
			replyTo: email,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
			html: `
				<h3>New Portfolio Inquiry</h3>
				<p><strong>Name:</strong> ${name}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p>${String(message).replace(/\n/g, '<br/>')}</p>
			`,
		})

		const previewUrl = nodemailer.getTestMessageUrl(info)
		return res.json({ ok: true, previewUrl })
	} catch (err) {
		console.error('Contact error:', err)
		return res.status(500).json({ error: 'Failed to send message' })
	}
})

const port = process.env.PORT || 8080
app.listen(port, () => {
	console.log(`API listening on http://localhost:${port}`)
})