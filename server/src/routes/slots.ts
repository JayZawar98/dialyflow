import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// 1. ADD A NEW APPOINTMENT (SLOT)
// POST /api/slots/add
router.post("/add", async (req, res) => {
  try {
    const { patientId, chairId, appointmentDate, slotTime } = req.body;

    const newAppointment = await prisma.dialysis_appointments.create({
      data: {
        patient_id: parseInt(patientId),
        chair_id: parseInt(chairId),
        appointment_date: new Date(appointmentDate),
        slot_time: slotTime,
        status: "CONFIRMED",
        last_update_user: 1,
        last_update_dt: new Date()
      }
    });

    res.status(201).json({ message: "Appointment created successfully", appointment: newAppointment });

  } catch (error) {
    console.error("Add Slot Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 2. GET APPOINTMENTS FOR A CENTRE
// GET /api/slots/centre/:centreId
router.get("/centre/:centreId", async (req, res) => {
  try {
    const { centreId } = req.params;

    const appointments = await prisma.dialysis_appointments.findMany({
      where: {
        chair: {
          centre_id: parseInt(centreId)
        }
      },
      include: {
        chair: true,
        patient: true
      },
      orderBy: {
        appointment_date: 'asc'
      }
    });

    res.json(appointments);

  } catch (error) {
    console.error("Fetch Slots Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;