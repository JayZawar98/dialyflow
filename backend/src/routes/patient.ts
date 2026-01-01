import { Router } from 'express';
import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// 1. Update Medical Profile
const MedicalProfileSchema = z.object({
    patientId: z.number(),
    primaryCondition: z.string().optional(),
    dialysisType: z.string().optional(),
    accessType: z.string().optional(),
    dryWeight: z.number().optional(),
    comorbidities: z.string().optional(),
    treatingNephrologist: z.string().optional(),
    nephrologistContact: z.string().optional(),
});

router.post('/medical-profile', async (req: Request, res: Response) => {
    try {
        const data = MedicalProfileSchema.parse(req.body);
        const updated = await prisma.patient_medical_info.upsert({
            where: { medical_id: data.patientId }, // This is a bit risky if medical_id != patient_id, but let's check schema
            update: {
                primary_condition: data.primaryCondition ?? null,
                dialysis_type: data.dialysisType ?? null,
                access_type: data.accessType ?? null,
                dry_weight: data.dryWeight ?? null,
                comorbidities: data.comorbidities ?? null,
                treating_nephrologist: data.treatingNephrologist ?? null,
                nephrologist_contact: data.nephrologistContact ?? null,
                last_update_user: 1,
                last_update_dt: new Date(),
            },
            create: {
                patient_id: data.patientId,
                primary_condition: data.primaryCondition ?? null,
                dialysis_type: data.dialysisType ?? null,
                access_type: data.accessType ?? null,
                dry_weight: data.dryWeight ?? null,
                comorbidities: data.comorbidities ?? null,
                treating_nephrologist: data.treatingNephrologist ?? null,
                nephrologist_contact: data.nephrologistContact ?? null,
                last_update_user: 1,
                last_update_dt: new Date(),
            }
        });
        res.json({ message: 'Medical profile updated', data: updated });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update medical profile' });
    }
});

// 2. Update Prescription
const PrescriptionSchema = z.object({
    patientId: z.number(),
    frequency: z.number().optional(),
    duration: z.number().optional(),
    bfr: z.number().optional(),
    dfr: z.number().optional(),
    heparinDose: z.string().optional(),
    dialyzerType: z.string().optional(),
    notes: z.string().optional(),
});

router.post('/prescription', async (req: Request, res: Response) => {
    try {
        const data = PrescriptionSchema.parse(req.body);
        const updated = await prisma.patient_dialysis_prescription.create({
            data: {
                patient_id: data.patientId,
                frequency_per_week: data.frequency ?? null,
                session_duration_minutes: data.duration ?? null,
                bfr: data.bfr ?? null,
                dfr: data.dfr ?? null,
                heparin_dose: data.heparinDose ?? null,
                dialyzer_type: data.dialyzerType ?? null,
                notes: data.notes ?? null,
                last_update_user: 1,
                last_update_dt: new Date(),
            }
        });
        res.json({ message: 'Prescription saved', data: updated });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Failed to save prescription' });
    }
});

// 3. Upload Reports (Handles multiple reports)
router.post('/reports', async (req: Request, res: Response) => {
    try {
        const { patientId, reports } = req.body;

        if (!reports || !Array.isArray(reports)) {
            return res.status(400).json({ error: 'Invalid reports format' });
        }

        const createdReports = await Promise.all(reports.map((report: any) =>
            prisma.patient_reports.create({
                data: {
                    patient_id: patientId,
                    report_type: report.report_type,
                    report_date: new Date(),
                    file_url: report.file_url,
                    last_update_user: 1,
                    last_update_dt: new Date(),
                }
            })
        ));

        res.json({ message: 'Reports uploaded', data: createdReports });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Failed to upload reports' });
    }
});

// 4. Insurance & Emergency
router.post('/insurance-emergency', async (req: Request, res: Response) => {
    try {
        const { patientId, insurance, emergency } = req.body;

        // Using transaction for both
        await prisma.$transaction([
            prisma.patient_insurance.create({
                data: {
                    patient_id: patientId,
                    insurance_provider: insurance.provider,
                    policy_number: insurance.policyNumber,
                    tpa_name: insurance.tpa,
                    last_update_user: 1,
                    last_update_dt: new Date(),
                }
            }),
            prisma.patient_emergency_contacts.create({
                data: {
                    patient_id: patientId,
                    name: emergency.name,
                    relationship: emergency.relationship,
                    mobile: emergency.mobile,
                    last_update_user: 1,
                    last_update_dt: new Date(),
                }
            })
        ]);

        res.json({ message: 'Insurance and Emergency info saved' });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Failed to save info' });
    }
});

export default router;
