import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/admin/stats - Get dashboard statistics
router.get("/stats", async (req, res) => {
    try {
        const centresCount = await prisma.centres.count();
        const machinesCount = await prisma.centre_machines.count();
        const patientsCount = await prisma.patients.count();
        const bookingsCount = await prisma.dialysis_appointments.count();

        res.json({
            totalCentres: centresCount,
            totalMachines: machinesCount,
            totalPatients: patientsCount,
            totalBookings: bookingsCount,
            pendingOnboardings: 2, // Mocked for now
        });
    } catch (error) {
        console.error("Admin Stats Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
