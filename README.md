# NeedLink

A location-aware disaster response and community resource coordination platform. Final Year Project (BSc Computer Science, University of Wolverhampton / Herald College Kathmandu).

NeedLink connects people in need with individuals and verified Organizations (NGOs, hotels, orphanages, etc.) that can provide resources or coordinate support, across two modes: **Disaster Response Mode** and **Normal Assistance Mode**.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL (hosted on Supabase), Prisma ORM
- **Mapping:** Leaflet + OpenStreetMap (planned)
- **Styling:** Tailwind CSS (planned)

## Project structure

```
needlink/
  backend/    # Express API + Prisma
  frontend/   # React + Vite client
```

## Getting started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your real Supabase DATABASE_URL
npx prisma generate
npx prisma migrate dev --name init
npm run dev             # runs on http://localhost:4000
```

### Frontend

```bash
cd frontend
npm install
npm run dev             # runs on http://localhost:5173
```

With both running, open the frontend URL — it checks `/api/health` on the backend and displays the connection status.

## Status

🚧 In active development — see the project board for current sprint progress.
