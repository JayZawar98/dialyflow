import { Router } from 'express';
import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// 1. Validation Schema
const BookingSchema = z.object({
  patientId: z.number(),
  centreId: z.number().optional(), // Make it optional for now to not break everything
  date: z.string(),     // Format: "2025-12-20"
  slotTime: z.string()  // Format: "morning", "afternoon", "evening"
});

// ROUTE 1: Check Availability
router.post('/available-slots', async (req: Request, res: Response) => {
  try {
    const data = BookingSchema.parse(req.body);

    // A. Get Patient Medical Status
    const medicalInfo = await prisma.patient_medical_info.findFirst({
      where: { patient_id: data.patientId }
    });

    if (!medicalInfo) {
      return res.status(404).json({ error: "Medical info not found" });
    }

    // B. Determine Safety Prefix (ISO-B, ISO-C, GEN)
    let requiredPrefix = "GEN";
    if (medicalInfo.comorbidities?.includes("TAG:SEROLOGY_HBV_POS")) requiredPrefix = "ISO-B";
    if (medicalInfo.comorbidities?.includes("TAG:SEROLOGY_HCV_POS")) requiredPrefix = "ISO-C";

    const centreId = data.centreId ?? null;

    // C. Find ALL Safe Chairs
    const allSafeChairs = await prisma.dialysis_chairs.findMany({
      where: {
        chair_number: { startsWith: requiredPrefix },
        centre_id: centreId
      }
    });

    // D. Find "Busy" Chairs (Already booked for this date/time)
    const busyBookings = await prisma.dialysis_appointments.findMany({
      where: {
        appointment_date: new Date(data.date),
        slot_time: data.slotTime,
        chair: { centre_id: centreId }
      },
      select: { chair_id: true }
    });

    // Extract IDs of busy chairs
    const busyChairIds = busyBookings.map(b => b.chair_id);

    // E. Filter: Safe Chairs MINUS Busy Chairs
    const availableChairs = allSafeChairs.filter(chair => !busyChairIds.includes(chair.chair_id));

    res.json({
      status: "success",
      patientType: requiredPrefix,
      availableChairs: availableChairs
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch slots' });
  }
});

// ROUTE 2: Confirm Booking (Create the Appointment)
router.post('/confirm', async (req: Request, res: Response) => {
  try {
    // We expect: patientId, chairId, date, slotTime
    const { patientId, chairId, date, slotTime } = z.object({
      patientId: z.number(),
      chairId: z.number(),
      date: z.string(),
      slotTime: z.string()
    }).parse(req.body);

    // 1. Double-Check Availability (Security Best Practice)
    const existing = await prisma.dialysis_appointments.findFirst({
      where: {
        chair_id: chairId,
        appointment_date: new Date(date),
        slot_time: slotTime
      }
    });

    if (existing) {
      return res.status(400).json({ error: "Chair was just taken! Please pick another." });
    }

    // 2. Create the Appointment
    const newAppointment = await prisma.dialysis_appointments.create({
      data: {
        patient_id: patientId,
        chair_id: chairId,
        appointment_date: new Date(date),
        slot_time: slotTime,
        status: "CONFIRMED",
        last_update_user: 1,
        last_update_dt: new Date()
      }
    });

    res.json({ message: "Booking Confirmed! ✅", appointmentId: newAppointment.appointment_id });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Booking failed' });
  }
});


// ROUTE 3: Get Patient History (For the Dashboard)
// GET /api/bookings/patient/:patientId
router.get('/patient/:patientId', async (req: Request, res: Response) => {
  try {
    const patientId = parseInt(req.params.patientId as string);
    if (isNaN(patientId)) {
      return res.status(400).json({ error: "Invalid Patient ID" });
    }

    const myBookings = await prisma.dialysis_appointments.findMany({
      where: {
        patient_id: patientId
      },
      include: {
        chair: true // Also fetch the chair details (like "ISO-B1")
      },
      orderBy: {
        appointment_date: 'desc' // Show newest first
      }
    });

    res.json({ status: "success", bookings: myBookings });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// ROUTE 4: Get Centre Appointments (For the Centre Dashboard)
// GET /api/bookings/centre/:centreId
router.get('/centre/:centreId', async (req: Request, res: Response) => {
  try {
    const centreId = parseInt(req.params.centreId as string);

    if (isNaN(centreId)) {
      return res.status(400).json({ error: "Invalid Centre ID" });
    }

    const appointments = await prisma.dialysis_appointments.findMany({
      where: {
        chair: {
          centre_id: centreId
        }
      },
      include: {
        patient: {
          select: {
            full_name: true,
            mobile: true
          }
        },
        chair: true
      },
      orderBy: {
        appointment_date: 'desc'
      }
    });

    res.json({ status: "success", appointments });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

export default router;