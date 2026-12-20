# Raynott International School — Full-Stack Web Application

A modern, responsive international school website built with **React + Vite** on the frontend and **Node.js + Express + MongoDB (Mongoose)** on the backend.

---

## Features

### Frontend (`frontend/`)
- **Editorial Homepage** — Full-bleed hero banner, overlapping 4-pillar bar, split editorial sections, academic programmes, leadership messages, campus mosaic, news & events, testimonials, gallery preview, and a live Admission Enquiry form.
- **Complete Navigation & Search** — Deep-navy header with top utility strip (phone, email, WhatsApp, Pay Fees, language selector, Portal Login), working hover/click dropdown menus, modal site search, and responsive mobile drawer.
- **Full Page Suite** — About Us, Academics, Admissions (procedure, fee & age tables, 5-step Online Admission Form, Application Status Tracker, Campus Visit Booking, FAQs), Infrastructure, Facilities, Student Life, Activities & Events, Gallery (filterable with lightbox), News & Updates, Parent Corner, Student Corner, Careers, and Contact Us.
- **Portal Login Pages** — Split-screen login interface for Parent, Student, and Staff portals with role switcher tabs, password visibility toggle, and Remember Me. *(The homepage always opens first.)*

### Backend (`server/`)
- **RESTful API** built with Express and Mongoose.
- **MongoDB Atlas / Local MongoDB** storage using a dedicated `raynott_school` database.
- **Authentication** with `bcryptjs` password hashing and `jsonwebtoken` (JWT) tokens.
- **Reference ID Generation** for admission applications (`RIS-XXXXXX`) and campus visit bookings (`VIS-XXXXXX`).

---

## Tech Stack

- **Frontend:** React 18, Vite, React Router DOM, Lucide React, CSS3
- **Backend:** Node.js, Express, MongoDB, Mongoose, CORS, dotenv, bcryptjs, jsonwebtoken

---

## Folder Structure

```text
Raynott/
├── frontend/
│   ├── src/
│   │   ├── assets/        # Campus & student photography
│   │   ├── components/    # Header, Footer, SchoolLogo, PageBanner, ScrollManager
│   │   ├── data/          # Navigation, contact details, homepage data
│   │   ├── layouts/       # Shared MainLayout wrapper
│   │   ├── pages/         # All school & portal login pages
│   │   ├── services/      # Frontend API client (api.js)
│   │   ├── styles/        # Design tokens (variables.css), global & shared page CSS
│   │   ├── App.jsx        # Route definitions
│   │   └── main.jsx       # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/            # MongoDB connection helper
│   ├── models/            # Mongoose schemas
│   ├── routes/            # REST API & Auth routes
│   ├── .env.example       # Environment variable template
│   ├── package.json
│   └── server.js          # Express server entry point
└── .gitignore
```

---

## Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Ashfak7878/YOUR_REPO_NAME.git
cd Raynott
```

### 2. Configure & run the Backend
```bash
cd server
npm install
```
Create a `.env` file inside `server/` (copying from `server/.env.example`):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string/raynott_school?retryWrites=true&w=majority
JWT_SECRET=your_random_secret_key
CLIENT_URL=http://localhost:5173
```
Start the API server:
```bash
npm run dev
```

### 3. Install & run the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API server status |
| `POST` | `/api/enquiries` | Submit a homepage admission enquiry |
| `GET` | `/api/enquiries` | List recent enquiries |
| `POST` | `/api/admissions` | Submit 5-step admission application (`RIS-XXXXXX`) |
| `GET` | `/api/admissions/:applicationId` | Track admission status by Application ID |
| `POST` | `/api/visits` | Book a campus visit (`VIS-XXXXXX`) |
| `POST` | `/api/contact` | Submit a Contact Us message |
| `POST` | `/api/careers` | Submit a career application |
| `POST` | `/api/auth/register` | Register a Parent / Student / Staff account |
| `POST` | `/api/auth/login` | Sign in and receive a JWT token |

---

## Contact (Configured in App)
- **Phone:** `8087659654`
- **Email:** `raynottinfo@gmail.com`

---

*Built as a full-stack web development project. Replace placeholder school details, fee schedules, and media with official institutional records before live deployment.*
