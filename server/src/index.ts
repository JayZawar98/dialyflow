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

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use('/api/slots', slotRoutes);

// 2. Use your Routes (Mount them here)
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/centre', centreRoutes);
app.use('/api/machines', machineRoutes);
app.use('/api/admin', adminRoutes);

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