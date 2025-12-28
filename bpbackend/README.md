# bpbackend

A minimal Express scaffold for a backend service (demo).

Run locally (PowerShell):

```powershell
cd bpbackend
npm install
npm run dev
```

Endpoints:
- GET / -> health check
- POST /api/auth/get-otp -> send demo OTP (returns 123456)
- POST /api/auth/login -> accepts otp=123456 and returns demo token

This is a minimal demo for local development and learning. Replace stub implementations with real logic and secure token generation for production.
