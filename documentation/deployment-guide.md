# Deployment Guide - Dialysis Booking Platform Release 1.0

This document outlines the steps to deploy the application to a new environment (e.g., Staging).

## 1. Prerequisites
- Node.js (v18+)
- PostgreSQL Database
- Git

## 2. Backend Deployment (Node.js/Express)
1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd server
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    Create a `.env` file with:
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/dialyflow"
    JWT_SECRET="your_secure_random_string"
    PORT=5000
    ```
4.  **Database Setup**:
    ```bash
    npx prisma db push
    npx prisma generate
    npx tsx src/seed.ts
    ```
5.  **Build & Start**:
    ```bash
    npm run build # if using build script
    npm start
    ```

## 3. Frontend Deployment (React/Vite)
1.  **Navigate to frontend**:
    ```bash
    cd bpfrontend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Update API URL**:
    Ensure `axios` base URL points to your production backend (e.g., `https://api.yourdomain.com`).
4.  **Build**:
    ```bash
    npm run build
    ```
5.  **Serve**:
    Upload the `dist` folder to your static hosting (Vercel, Netlify, or Nginx).

## 4. Troubleshooting
- **CORS Errors**: Ensure the backend `cors()` setup includes the frontend domain.
- **Prisma Client**: Always run `npx prisma generate` after installing node_modules.
