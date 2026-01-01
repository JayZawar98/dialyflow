import { Router } from 'express';
import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// 1. Update Facilities
router.post('/facilities', async (req: Request, res: Response) => {
    try {
        const { centreId, totalChairs, hepB, hepC, isolation, icu, parking, wheelchair, washroom, emergency } = req.body;

        // Find existing facilities record for this centre
        const existing = await prisma.centre_facilities.findFirst({
            where: { centre_id: centreId }
        });

        const data = {
            total_chairs: totalChairs ?? null,
            hep_b_unit: hepB ?? null,
            hep_c_unit: hepC ?? null,
            isolation_room: isolation ?? null,
            icu_dialysis: icu ?? null,
            parking_available: parking ?? null,
            wheelchair_accessible: wheelchair ?? null,
            washroom_available: washroom ?? null,
            emergency_support: emergency ?? null,
            last_update_user: 1,
            last_update_dt: new Date()
        };

        let facility;
        if (existing) {
            facility = await prisma.centre_facilities.update({
                where: { facility_id: existing.facility_id },
                data
            });
        } else {
            facility = await prisma.centre_facilities.create({
                data: {
                    centre_id: centreId,
                    ...data
                }
            });
        }
        res.json(facility);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: String(error) });
    }
});

// 2. Add Machines (Handles array)
router.post('/machines', async (req: Request, res: Response) => {
    try {
        const { centreId, machines } = req.body; // Expecting array of machines

        // Clear existing machines and replace (standard for onboarding)
        await prisma.centre_machines.deleteMany({
            where: { centre_id: centreId }
        });

        const results = await Promise.all(machines.map((m: any) =>
            prisma.centre_machines.create({
                data: {
                    centre_id: centreId,
                    machine_brand: m.brand,
                    model: m.model,
                    machine_count: m.total,
                    last_update_user: 1,
                    last_update_dt: new Date()
                }
            })
        ));
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: String(error) });
    }
});

// 3. Operating Hours (Handles frontend array)
router.post('/hours', async (req: Request, res: Response) => {
    try {
        const { centreId, hours } = req.body;

        await prisma.centre_operating_hours.deleteMany({
            where: { centre_id: centreId }
        });

        const results = await Promise.all(hours.filter((h: any) => h.active).map((h: any) =>
            prisma.centre_operating_hours.create({
                data: {
                    centre_id: centreId,
                    shift_name: h.day,
                    start_time: new Date(`1970-01-01T${h.openTime}:00Z`),
                    end_time: new Date(`1970-01-01T${h.closeTime}:00Z`),
                    last_update_user: 1,
                    last_update_dt: new Date()
                }
            })
        ));
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: String(error) });
    }
});

// 4. Multiple Services & Pricing
router.post('/services', async (req: Request, res: Response) => {
    try {
        const { centreId, services } = req.body;

        const results = await prisma.$transaction(async (tx) => {
            // Option: Clear existing services? For now just add.
            const created = [];
            for (const s of services) {
                const service = await tx.centre_services.create({
                    data: {
                        centre_id: centreId,
                        service_name: s.name,
                        description: s.description || "",
                        last_update_user: 1,
                        last_update_dt: new Date()
                    }
                });
                const pricing = await tx.service_pricing.create({
                    data: {
                        service_id: service.service_id,
                        price: s.price,
                        unit: "per session",
                        last_update_user: 1,
                        last_update_dt: new Date()
                    }
                });
                created.push({ service, pricing });
            }
            return created;
        });
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: String(error) });
    }
});

// 5. Insurance (Centre side)
router.post('/insurance', async (req: Request, res: Response) => {
    try {
        const { centreId, insuranceName, tpaName, accepted } = req.body;
        const insurance = await prisma.insurance_supported.create({
            data: {
                centre_id: centreId,
                insurance_name: insuranceName,
                tpa_name: tpaName,
                accepted,
                last_update_user: 1,
                last_update_dt: new Date()
            }
        });
        res.json(insurance);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// 6. Medical Requirements (Centre side)
router.post('/requirements', async (req: Request, res: Response) => {
    try {
        const { centreId, hepReport, rftReport, acceptsCatheter, maxBP, covidStatus } = req.body;
        const reqs = await prisma.medical_requirements.create({
            data: {
                centre_id: centreId,
                requires_hepatitis_report: hepReport,
                requires_recent_rft: rftReport,
                accepts_catheter_patients: acceptsCatheter,
                max_allowed_bp: maxBP,
                covid_status_required: covidStatus,
                last_update_user: 1,
                last_update_dt: new Date()
            }
        });
        res.json(reqs);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// 7. Get All Centres
router.get('/', async (req: Request, res: Response) => {
    try {
        const centres = await prisma.centres.findMany({
            include: {
                centre_facilities: true,
                centre_services: {
                    include: {
                        service_pricing: true
                    }
                }
            }
        });
        res.json(centres);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// 8. Get Single Centre
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const centreId = parseInt(req.params.id as string);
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

export default router;
