# bpfrontend

A minimal Vite + React scaffold to start a frontend app.

Run locally (PowerShell):

```powershell
cd bpfrontend
npm install
npm run dev
```

This will start the Vite dev server (default http://localhost:5173). The scaffold contains:
- index.html
- src/main.jsx
- src/App.jsx (router)
- src/pages/LandingPage.jsx
- src/components/TopAppBar.jsx
- src/store/authStore.js (Zustand)
- src/api/axiosInstance.js

You can change VITE_API_URL via environment or `.env`.
