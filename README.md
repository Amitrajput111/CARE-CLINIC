# 🏥 CARE CLINIC — Multi-Specialty Healthcare Platform
> **"Trusted care. Closer to you."**  
> A production-quality, conversion-focused Indian multi-specialty healthcare clinic web platform engineered with **React 19, Vite, Tailwind CSS v4, Node.js, Express, and MongoDB**.

[![Live Production on Vercel](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://client-wheat-seven-38.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-CARE--CLINIC-181717?style=for-the-badge&logo=github)](https://github.com/Amitrajput111/CARE-CLINIC)
[![React 19](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)

---

## 🌐 Live Production Links

- 🚀 **Live Production Website (Vercel)**: **[https://client-wheat-seven-38.vercel.app](https://client-wheat-seven-38.vercel.app)**
- 🐙 **Official GitHub Repository**: **[https://github.com/Amitrajput111/CARE-CLINIC](https://github.com/Amitrajput111/CARE-CLINIC)**

---

## 👨‍💻 Developer & Engineering Leadership

- **Lead Full-Stack Architect**: **Amit Rajput**
- **Industry Experience**: **5+ Years of Production Full-Stack Web & Healthcare Systems Engineering**
- **Direct Contact / Hire Inquiries**:
  - 📞 **Phone**: `+91 9109265673`
  - 💬 **WhatsApp**: [Chat with Amit Rajput (+91 9109265673)](https://wa.me/919109265673?text=Hello%20Amit,%20I%20am%20interested%20in%20building%20a%20custom%20healthcare/web%20platform)
  - ✉️ **Email**: `amitrajput98267313@gmail.com`
- **Specializations**: Production Hospital & Clinic Platforms, High-Conversion Booking Funnels, Secure Node.js/Mongoose REST APIs, WCAG 2.1 AA Accessibility, Enterprise UI/UX Systems.

---

## 🌟 Executive Overview & Key Differentiators

**CARE CLINIC** is a modern, high-trust healthcare web application built for an Indian multi-specialty clinic (Indiranagar, Bengaluru). It bridges patient convenience with clinical precision, enabling patients to understand the clinic's offerings, review doctor qualifications, and book time-slot appointments in under 60 seconds with zero queue friction.

### 🎯 Primary Clinical Value Pillars
- **Zero Waiting Line Policy**: Scheduled time-slot consultations ensure patients are examined within 10 minutes of arrival.
- **Ethical Medical Practice**: 100% prescription audits, no unnecessary investigations, transparent consultation fees (from ₹700).
- **NABL Certified Diagnostic Lab**: Automated biochemistry analyzers with digital reports delivered on WhatsApp and email in 4–12 hours.
- **Doorstep Sample Collection**: Trained phlebotomists for early morning blood/urine tests across Bengaluru.
- **Lifetime Digital Health Records**: Paperless consultation slips, digital prescriptions, and instant booking vouchers (`CC-YYYY-XXXX`).

---

## 🏗️ Architecture & Technology Stack

```
CARE CLINIC/
├── client/                     # Frontend React 19 Application (Vite + Tailwind CSS v4)
│   ├── src/
│   │   ├── components/         # Reusable UI primitives, Navigation, Booking Wizard, Reviews
│   │   ├── context/            # AuthContext, ToastContext, BookingContext
│   │   ├── layouts/            # MainLayout (with integrated utility bar), AdminLayout
│   │   ├── pages/              # Home, Services, Doctors, BookAppointment, Track, Contact, Admin
│   │   ├── services/           # Axios API client with JWT interceptors & error handlers
│   │   └── utils/              # INR formatters, clinic constants, validation schemas
│   ├── vite.config.js          # Dedicated port 5180 with strictPort
│   ├── tailwind.config.js      # Warm-clinical design system tokens
│   └── vercel.json             # SPA rewrites for Vercel
├── server/                     # Backend Node.js & Express REST API
│   ├── config/                 # MongoDB connection with In-Memory fallback (mongodb-memory-server)
│   ├── controllers/            # Auth, Doctors, Services, Appointments, Contact, Admin analytics
│   ├── middleware/             # authMiddleware, validate, errorHandler, rateLimiter
│   ├── models/                 # User, Doctor, Service, Appointment, ContactMessage
│   ├── routes/                 # Express REST endpoint routers
│   ├── seed/                   # Realistic Indian multi-specialty demo dataset
│   ├── validators/             # Zod input validation schemas
│   └── server.js               # Central server entry point
├── vercel.json                 # Monorepo Vercel configuration
└── package.json                # Project root runner scripts
```

---

## 🧭 Complete Page Breakdown

| Page | Live Link | Description |
| :--- | :--- | :--- |
| **🏠 Homepage** | [Home](https://client-wheat-seven-38.vercel.app/) | 13-section clinic landing page, hero quick-booking, trust metrics, department cards, faculty showcase, patient reviews & FAQ |
| **🔬 What We Provide** | [Services](https://client-wheat-seven-38.vercel.app/services) | Health checkup packages (Executive Full Body, Cardiac Wellness, Well Woman, Diabetic Care) |
| **👨‍⚕️ Doctors Directory** | [Doctors](https://client-wheat-seven-38.vercel.app/doctors) | Specialty filter, doctor bios, credentials, and weekly OPD consultation schedules |
| **📅 Book Appointment** | [Book](https://client-wheat-seven-38.vercel.app/book-appointment) | 5-step frictionless booking wizard with live slot conflict detection & printable voucher |
| **🔍 Track Appointment** | [Tracker](https://client-wheat-seven-38.vercel.app/track-appointment) | Lookup booking status using Reference Code (`CC-2026-881901`) |
| **🏢 About Us** | [About](https://client-wheat-seven-38.vercel.app/about) | Clinic philosophy, clinical standards, and Indiranagar campus details |
| **📞 Contact & Emergency** | [Contact](https://client-wheat-seven-38.vercel.app/contact) | 24/7 Helplines, WhatsApp chat link, Google Maps, and online inquiry form |
| **🔐 Sign In / Register** | [Login](https://client-wheat-seven-38.vercel.app/login) | Patient registration & staff sign-in with **1-Click Demo Credentials** |
| **🛡️ Admin Operations Portal** | [Admin](https://client-wheat-seven-38.vercel.app/admin) | Real-time OPD metrics, appointment lifecycle manager, doctor directory & inbox |

---

## 🔐 Demo Credentials

| Role | Email | Password | Access Area |
| :--- | :--- | :--- | :--- |
| **Medical Director / Admin** | `admin@careclinic.in` | `Admin@123password` | Complete `/admin` Management Suite |
| **Registered Patient** | `patient@example.com` | `Patient@123` | Patient Portal & History |

> *Note: Both accounts can also be auto-filled with the 1-Click Demo Buttons on the `/login` page.*

---

## 🧪 Automated Testing Suite

The backend contains a complete end-to-end integration test suite verifying health checks, doctor listing, slot calculation, auth flow, admin protection, appointment conflict collision, and contact submissions:

```bash
cd server
npm test
```

```
--- Starting CARE CLINIC Backend API Tests ---
PASS: Health Check endpoint returns 200
PASS: GET /doctors returns doctor list
PASS: GET /doctors/:slug returns doctor details
PASS: GET /doctors/:id/available-slots calculates live slots
PASS: GET /services returns health checkup packages
PASS: POST /auth/register creates user and returns JWT
PASS: POST /auth/login returns valid token
PASS: GET /auth/me returns authenticated user profile
PASS: Admin login successful
PASS: GET /admin/stats accessible with Admin JWT
PASS: POST /appointments creates booking with reference code
PASS: Double booking rejected with 409 Conflict status
PASS: POST /contact submits message

========================================
Test Summary: 13 Passed, 0 Failed
========================================
```

---

## 🚀 Local Quickstart Guide

### 1. Clone the Repository
```bash
git clone https://github.com/Amitrajput111/CARE-CLINIC.git
cd CARE-CLINIC
```

### 2. Install Dependencies
```bash
# Server Dependencies
cd server
npm install

# Client Dependencies
cd ../client
npm install
```

### 3. Run Development Servers
```bash
# Terminal 1: Backend API (port 5000)
cd server
npm run dev

# Terminal 2: Frontend Client (dedicated port 5180)
cd client
npm run dev
```

*Frontend runs at `http://localhost:5180/` and Backend at `http://localhost:5000/api`.*

---

## ⚖️ Legal & Medical Disclaimer
*CARE CLINIC is a portfolio demonstration healthcare web platform. The medical faculty, doctor profiles, and clinic schedules shown are for demonstration purposes only. For real medical emergencies in India, please dial 112 / 108.*

---

© 2026 **CARE CLINIC**. Engineered with pride by **Amit Rajput** (`+91 9109265673` | `amitrajput98267313@gmail.com`).
