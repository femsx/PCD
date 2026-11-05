# PCD Career Discovery Platform – Core MVP & Discovery Studio

This workspace includes **two ready-to-use implementations** of the PCD Vocational Discovery & Career Direction Platform, focused purely on **initial self-discovery, overcoming choice paralysis, exploring work styles, identifying compounding skills, and mapping a 1-to-3 year direction** (with all secondary CV/portfolio/LinkedIn/interview jargon removed):

1. **Integrated PCD Next.js Career Discovery Studio (`/career-studio`)** — Built directly into your main PCD website (`app/career-studio` + `app/api/career-coach/route.ts`) and linked from `/programmes` and the main navigation bar. Runs immediately with `npm.cmd run dev` from the root directory.
2. **Standalone Cloud-Native Microservice & SPA (`career-guidance-platform/backend` & `career-guidance-platform/frontend`)** — A dedicated **NestJS + PostgreSQL + Firebase Auth + Gemini API** backend (`backend/`) paired with a **React + Vite + Material UI** SPA (`frontend/`) for standalone deployment on Railway/Render + Vercel.

---

## Core Vocational Discovery Modules Included

| Module | Interactive Discovery Features Built |
|---|---|
| **1. Career Assessment & Vocational Discovery** | 22-Prompt RIASEC Interest, Cognitive Strengths, Core Work Values & Work-Style Survey; dynamic 3-letter Holland Code calculation; ranked Career Pathway matches; Anti-Paralysis 3-Path Alignment Funnel. |
| **2. Strategic Planning & Career Roadmapping** | Interactive 1-to-3 Year Roadmap & Kanban Task Board (`Q1`–`Q4`, `Year 2`, `Year 3`); Path & Apprenticeship Trade-Off Decision Matrix. |
| **3. Navigating Diverse Career Styles & Paths** | 6-Path Modern Work Environment Matrix (Corporate, Startup, Freelance, Global Remote, Public Sector, Venture) + 30-Day Risk-Free Discovery Experiments. |
| **4. Skill Acquisition & Future-Proofing** | T-Shaped Skill Stack Fluency Audit (1–5 scale) + 70-20-10 Self-Directed Learning Sprint reflection templates. |

---

## Option A: Run Directly in Your Main PCD Website (Fastest)

From the root workspace (`C:\Users\FEMSX\Desktop\femsx website`):

```powershell
npm.cmd run dev
```

Then open:
- **Career Discovery Studio:** `http://localhost:3000/career-studio`
- **Programmes Page (with Launch CTA):** `http://localhost:3000/programmes`

---

## Option B: Run the Standalone NestJS Backend + React/Vite Frontend

### 1. Backend (`career-guidance-platform/backend`)
```powershell
cd career-guidance-platform/backend
cp .env.example .env
npm.cmd install
npm.cmd run start:dev  # Listens on http://localhost:3000/api
```

### 2. Frontend (`career-guidance-platform/frontend`)
```powershell
cd career-guidance-platform/frontend
npm.cmd install
npm.cmd run dev        # Opens http://localhost:5173
```
