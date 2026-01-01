import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import slotRoutes from './routes/slots.js';

// 1. Import your Routes
import authRoutes from './routes/auth.js';
import bookingRoutes from './routes/bookings.js';
import patientRoutes from './routes/patient.js';
import centreRoutes from './routes/centre.js';
import machineRoutes from './routes/machines.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  'https://dialyflow.pitlabs.in',
  'https://staging.aseetsoft.com' // From manual example
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: 'Content-Type,Authorization'
}));
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" } // Allow accessing images/files
}));
app.use(express.json());

// Serve Static Files (Uploads)
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
const __dirname = path.dirname(__filename); // get the name of the directory
// Resolve uploads folder relative to this file (src/index.ts -> ../uploads)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/slots', slotRoutes);

// 2. Use your Routes (Mount them here)
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/centre', centreRoutes);
app.use('/api/machines', machineRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

// Test Route
app.get('/test-db', async (req: Request, res: Response) => {
  try {
    const userCount = await prisma.patients.count();
    res.json({ status: 'Database Connected! 🚀', userCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'Connection Failed', error: String(error) });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
});