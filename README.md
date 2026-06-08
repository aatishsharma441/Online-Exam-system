# Online Exam System

This repository contains an online exam system with a React frontend and an Express/MongoDB backend.

## Repository Structure

- `client/` - React frontend built with Vite and Tailwind CSS
- `server/` - Express backend API with MongoDB via Mongoose

## Prerequisites

- Node.js 18+ or later
- npm 10+ or later
- MongoDB instance or Atlas connection string

## Setup

### Clone repository

```bash
git clone <repo-url>
cd online-exam-system-main
```

### Install dependencies

```bash
cd server
npm install
cd ../client
npm install
```

### Environment variables

Create `.env` files in both `server/` and `client/` if needed.

#### `server/.env`

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password
```

> The project currently uses email OTP verification in the backend. Configure SMTP values to enable email delivery.

## Development

### Run backend

```bash
cd server
npm run dev
```

### Run frontend

```bash
cd client
npm run dev
```

The frontend is configured to proxy `/api` requests to `http://127.0.0.1:5000` during development.

## Production

Build the frontend and serve it from the backend.

```bash
cd client
npm run build
cd ../server
npm start
```

## Notes

- The server uses `uploads/` for file uploads and preserves `uploads/.gitkeep` in version control.
- The repository includes root and subproject `.gitignore` files to exclude `node_modules`, environment files, and build artifacts.

## Recommended GitHub Upload

- Commit the root `README.md`
- Push the repository to GitHub
- Do not include `.env` files or `node_modules`

## Useful Commands

- `npm install` - install dependencies
- `npm run dev` - start development server
- `npm run build` - build production frontend
- `node --check server.js` - verify backend syntax
