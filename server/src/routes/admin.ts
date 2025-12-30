import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/admin/stats - Get dashboard statistics
router.get("/stats", async (req, res) => {
    try {
        const centresCount = await prisma.centres.count({ where: { is_active: true } });
        const machinesCount = await prisma.centre_machines.count();
        const patientsCount = await prisma.patients.count();
        const bookingsCount = await prisma.dialysis_appointments.count();
        const pendingCount = await prisma.centres.count({ where: { is_active: false } });

        res.json({
            totalCentres: centresCount,
            totalMachines: machinesCount, // Total across all centres (active or not)
            totalPatients: patientsCount,
            totalBookings: bookingsCount,
            pendingOnboardings: pendingCount,
        });
    } catch (error) {
        console.error('Error in verify-centre:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// GET /api/admin/patients - Get all patients
router.get("/patients", async (req, res) => {
    try {
        const patients = await prisma.patients.findMany({
            include: {
                patient_medical_info: {
                    select: { primary_condition: true },
                    take: 1
                }
            },
            orderBy: { last_update_dt: 'desc' }
        });
        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// GET /api/admin/bookings - Get all bookings
router.get("/bookings", async (req, res) => {
    try {
        const bookings = await prisma.dialysis_appointments.findMany({
            include: {
                patient: { select: { full_name: true } },
                chair: {
                    include: {
                        centres: { select: { name: true, city: true } }
                    }
                }
            },
            orderBy: { appointment_date: 'desc' },
            take: 50 // Limit for now to avoid overload
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// GET /api/admin/applications - Get pending centres
router.get("/applications", async (req, res) => {
    try {
        const applications = await prisma.centres.findMany({
            where: { is_active: false },
            include: {
                centre_facilities: true,
                medical_requirements: true // <--- Missing piece!
            },
            orderBy: { last_update_dt: 'desc' }
        });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// POST /api/admin/verify-centre/:id
router.post("/verify-centre/:id", async (req, res) => {
    try {
        const centreId = parseInt(req.params.id);
        const updated = await prisma.centres.update({
            where: { centre_id: centreId },
            data: { is_active: true }
        });
        // Also activate the admin user for this centre? 
        // Logic says centre_admin is_active defaults to true, but good to check.
        // For now, just activating the centre is enough for it to show up in search.

        res.json({ message: "Centre Verified Successfully", centre: updated });
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// POST /api/admin/reject-centre/:id
router.post("/reject-centre/:id", async (req, res) => {
    try {
        const centreId = parseInt(req.params.id);

        // Use transaction to clean up related tables if cascade delete isn't set up
        await prisma.$transaction(async (tx) => {
            // Delete related admin user first
            await tx.admin_users.deleteMany({ where: { centre_id: centreId } });

            // Delete facilities
            await tx.centre_facilities.deleteMany({ where: { centre_id: centreId } });

            // Delete machines
            await tx.centre_machines.deleteMany({ where: { centre_id: centreId } });

            // Delete services & pricing (if any)
            const services = await tx.centre_services.findMany({ where: { centre_id: centreId } });
            for (const s of services) {
                await tx.service_pricing.deleteMany({ where: { service_id: s.service_id } });
            }
            await tx.centre_services.deleteMany({ where: { centre_id: centreId } });

            // Delete insurance supported
            await tx.insurance_supported.deleteMany({ where: { centre_id: centreId } });

            // Delete operating hours
            await tx.centre_operating_hours.deleteMany({ where: { centre_id: centreId } });

            // Finally delete the centre
            await tx.centres.delete({ where: { centre_id: centreId } });
        });

        res.json({ message: "Centre Application Rejected & Deleted" });
    } catch (error) {
        console.error("Reject Error:", error);
        res.status(500).json({ error: String(error) });
    }
});

// GET /api/admin/centre/:id - Get Single Centre Details (Admin View)
router.get("/centre/:id", async (req, res) => {
    try {
        const centreId = parseInt(req.params.id);
        const centre = await prisma.centres.findUnique({
            where: { centre_id: centreId },
            include: {
                centre_facilities: true,
                centre_machines: true,
                centre_operating_hours: true,
                centre_services: {
                    include: {
                        service_pricing: true
                    }
                },
                insurance_supported: true,
                medical_requirements: true
            }
        });
        if (!centre) return res.status(404).json({ error: "Centre not found" });
        res.json(centre);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// PUT /api/admin/update-centre/:id - Update Centre Details
router.put("/update-centre/:id", async (req, res) => {
    try {
        const centreId = parseInt(req.params.id);
        const { name, city, state, address, mobile } = req.body;

        const updated = await prisma.centres.update({
            where: { centre_id: centreId },
            data: {
                name,
                city,
                state,
                address,
                mobile,
                last_update_dt: new Date()
            }
        });

        res.json({ message: "Centre Updated Successfully", centre: updated });
    } catch (error) {
        console.error("Update Centre Error:", error);
        res.status(500).json({ error: String(error) });
    }
});

export default router;
