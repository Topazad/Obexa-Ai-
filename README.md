# Multi‑Disciplinary Portfolio (Full‑Stack)

Sleek, modern portfolio showcasing Full‑Stack development, web/app builds, graphic design, and UI/UX.

## Tech
- Frontend: React + Vite + TypeScript, Tailwind CSS, Framer Motion
- Backend: Node.js + Express, Nodemailer, CORS
- Styling: white/light with teal (#0ea5a4) and pink (#ff7ab6), rounded corners, soft shadows, fluid animations

## Local Setup
1) Frontend
- cd frontend
- cp .env.example .env
- npm i
- npm run dev
- Visit http://localhost:5173

2) Backend
- cd backend
- cp .env.example .env
- Optionally fill SMTP_* and CONTACT_* (otherwise Ethereal dev SMTP is used)
- npm i
- npm run dev
- API at http://localhost:8080

3) Connect Frontend ↔ Backend
- Ensure frontend .env has VITE_API_URL=http://localhost:8080
- Ensure backend .env FRONTEND_ORIGIN=http://localhost:5173

## Deploy
Frontend (Vercel or Netlify)
- Build command: npm run build
- Output dir: dist
- Environment: VITE_API_URL=https://your-backend-domain

Backend (Render/Railway/Heroku)
- Start command: npm start
- Environment: SMTP_* and CONTACT_*; FRONTEND_ORIGIN=https://your-frontend-domain

## Sections
- Sticky navbar (blur, semi‑transparent)
- Hero with parallax laptop/phone mockups
- Projects grid (Development, Design)
- UI/UX carousel (auto‑scroll)
- Graphic design gallery
- Contact form POST /api/contact with success confirmation
- Footer with LinkedIn, Dribbble, Behance, GitHub

## Screenshots
- Capture at ~1200px width for LinkedIn. Prefer hero + nav; projects grid for second.