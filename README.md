# Business Onboarding Portal

A portal where businesses register, fill in an onboarding application and upload documents. An AI review checks the documents against the application, and a reviewer approves or rejects it.

## Live Demo

- Frontend: https://business-onboarding-portal.vercel.app/login
- Backend API: https://business-onboarding-portal.onrender.com/api

The backend runs on Render's free tier, so the first request after a period of inactivity can take up to a minute.

## Features

- Email OTP verification before registration
- JWT authentication using httpOnly cookies (access and refresh tokens)
- Role-based access with two roles: `business` and `reviewer`
- Application drafts, document upload (Cloudinary) and submission
- A background worker that runs an AI review of submitted applications (Groq text and vision models), producing a recommendation, a risk level and field-by-field checks
- Reviewer dashboard to see applications and AI results, retry a failed AI review and approve or reject

**Application status flow:** `draft → submitted → ai_review_in_progress → ai_reviewed / ai_failed → approved / rejected`

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Redux Toolkit, TanStack Query, React Hook Form, Zod |
| Backend | Node.js 22, Express 5, TypeScript, MongoDB (Mongoose), tsyringe (DI), Zod, Winston |
| Services | Cloudinary (file storage), Nodemailer (email OTP), Groq (AI review) |
| Deployment | Vercel (frontend), Render with Docker (backend), MongoDB Atlas |

## Project Structure

```
backend/    Express API, organised in clean architecture layers
  src/domain/          models, policies, repository and service interfaces
  src/application/     use cases, DTOs, mappers, validation
  src/infrastructure/  MongoDB repositories, Cloudinary, Groq, mailer, AI worker
  src/presentation/    routes, controllers, middlewares
  src/di/              dependency injection container
frontend/   React single-page app
```

## Running Locally

**Prerequisites:** Node.js 22+, a MongoDB connection string, and Cloudinary, Gmail app password and (optionally) Groq credentials.

### Backend
```bash
cd backend
cp .env.example .env   # fill in the values
npm install
npm run dev            # http://localhost:3000
```

### Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:3000/api
npm install
npm run dev            # http://localhost:5173
```

## Environment Variables

The full list is in `backend/.env.example`. These are the main ones:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `CORS_FRONTEND_URL_DEV` / `CORS_FRONTEND_URL_PROD` | Frontend origins the API accepts |
| `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, `COOKIE_SECRET` | JWT signing secrets (`COOKIE_SECRET` is required at startup) |
| `COOKIE_SECURE`, `COOKIE_SAME_SITE` | Set to `true` and `none` in production (frontend and backend are on different domains) |
| `NODEMAILER_EMAIL`, `NODEMAILER_PASSWORD` | Gmail address and app password for sending OTPs |
| `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET` | Cloudinary credentials |
| `REVIEWER_SEED_EMAIL`, `REVIEWER_SEED_PASSWORD` | Reviewer account created automatically on first start |
| `AI_MODE` | `live` uses Groq; `mock` returns simulated reviews without an API key |
| `GROQ_API_KEY`, `GROQ_TEXT_MODEL`, `GROQ_VISION_MODEL` | Groq credentials and models |

Frontend: `VITE_API_BASE_URL` is the backend URL, including `/api`.

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/send-otp`, `/api/auth/verify-otp`, `/api/auth/register` | Public |
| POST | `/api/auth/login`, `/api/auth/refresh`, `/api/auth/logout` | Public / authenticated |
| POST | `/api/business-applications` | Business |
| GET | `/api/business-applications/me`, `/api/business-applications/:id` | Business |
| PATCH | `/api/business-applications/:id` | Business |
| POST | `/api/business-applications/:id/submit` | Business |
| GET | `/api/reviewer/applications`, `/api/reviewer/applications/:id` | Reviewer |
| POST | `/api/reviewer/applications/:id/ai-review/retry` | Reviewer |
| PATCH | `/api/reviewer/applications/:id/decision` | Reviewer |

## Tests

```bash
cd backend
npm test
```

## Security

- Passwords hashed with bcrypt
- Tokens stored in httpOnly cookies, so page scripts cannot read them
- Helmet security headers, CORS allow-list and rate limiting (100 requests per 15 minutes per IP)
- Request validation with Zod on both the frontend and the backend
