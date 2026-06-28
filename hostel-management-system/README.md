# Hostel Management System

A beginner-friendly full-stack Hostel Management Website with premium hotel-style UI, secure backend APIs, JWT authentication, MongoDB models, Razorpay order creation, QR check-in and admin dashboard.

## Tech Stack

- Frontend: Next.js, React, Tailwind CSS, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Auth: JWT, bcrypt
- Security: Helmet, CORS, validation, login rate limiting
- Payment: Razorpay
- Email: Nodemailer

## Folder Structure

```txt
hostel-management-system/
  backend/
    src/config
    src/controllers
    src/middleware
    src/models
    src/routes
    src/utils
  frontend/
    src/app
    src/components
    src/lib
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Update `.env` with MongoDB URI, JWT secret, Razorpay keys, and SMTP credentials.

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open: `http://localhost:3000`

## Important Flow

1. Register admin account.
2. Login and copy token automatically saved in browser.
3. Seed rooms using API: `POST /api/rooms/seed` with admin token.
4. Add customer from `/customers`.
5. Check available rooms from `/availability`.
6. Book room using customer ID and room ID.
7. Generate bill using booking ID.
8. Create Razorpay order using bill ID.
9. Use QR Check-In / Check-Out page for booking status.

## Main APIs

- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/customers`
- GET `/api/customers`
- GET `/api/customers/:id`
- POST `/api/rooms/book`
- GET `/api/rooms/availability`
- GET `/api/bookings`
- POST `/api/checkin`
- POST `/api/checkout`
- POST `/api/bill/generate`
- POST `/api/payment/create-order`
- POST `/api/payment/verify`
- POST `/api/service-request`
- POST `/api/email/send`

## Security Notes

- Never commit `.env` files.
- Replace JWT secret with a strong random value.
- Use HTTPS in production.
- Configure CORS only for your deployed frontend domain.
- Use real Razorpay keys only from environment variables.
- Verify payment signature before marking bills as paid.
