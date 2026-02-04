# IGWT PLATFORM

IGWT PLATFORM is a full-stack freelance marketplace built for network marketers and freelancers who want to keep 100% of their earnings. It includes a React + Vite frontend, a Node.js + Express backend, Stripe subscription billing, and MongoDB persistence.

## Tech Stack
- **Frontend:** React (Vite) + Framer Motion
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Payments:** Stripe subscription ($3/month with 7-day trial)
- **Auth:** Email/password + JWT (OAuth-ready)
- **Email:** NodeMailer (Klaviyo can be swapped in)

## Project Structure
```
frontend/    # React app
backend/     # Express API
utils/       # Shared helper scripts
```

## Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Environment variables (`frontend/.env`):
```
VITE_API_URL=http://localhost:5000/api
```

## Backend Setup
```bash
cd backend
npm install
npm run dev
```

Environment variables (`backend/.env`):
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/igwt
JWT_SECRET=replace_with_secure_secret
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
EMAIL_HOST=smtp.example.com
EMAIL_USER=user@example.com
EMAIL_PASS=password
```

## Key Features
- User registration and login with JWT
- Project posting and freelancer application flow
- Stripe subscription with 7-day free trial
- Email notifications for trial start and billing
- Admin dashboard insights
- Analytics API for projects and users
- Reviews and ratings
- Search and filter UI
- Multi-language support (English, Yoruba, French)
- Dark mode toggle

## Stripe Setup
1. Create a Stripe product with a recurring price of **$3/month**.
2. Copy the price ID to `STRIPE_PRICE_ID`.
3. Use the test key in development (`sk_test_...`).
4. Adjust the trial by changing `trial_period_days` in `backend/src/controllers/billingController.js`.

## Deployment
### Frontend (Vercel)
1. Push the repo to GitHub.
2. Import the `frontend` folder into Vercel.
3. Set `VITE_API_URL` to the backend URL.
4. Deploy.

### Backend (Render/Heroku)
1. Create a new Node service.
2. Point it at `/backend`.
3. Configure the environment variables.
4. Deploy.

## GitHub Actions
A sample GitHub Actions workflow is included at `.github/workflows/deploy.yml` for building the frontend and deploying to Vercel using repository secrets.

## Updating Pricing & Trial
- Update the Stripe Price ID in `STRIPE_PRICE_ID`.
- Change the trial duration in `backend/src/controllers/billingController.js`.
- Update the pricing text in `frontend/src/pages/Landing.jsx`.

## API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/projects`
- `POST /api/projects` (auth required)
- `POST /api/projects/:id/apply` (auth required)
- `POST /api/billing/subscribe`
- `GET /api/analytics`

## Notes
- Replace placeholder domains in `frontend/public/robots.txt` and `frontend/public/sitemap.xml`.
- Add OAuth by extending `authRoutes.js` and `authController.js`.

