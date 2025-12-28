import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/centres - List all centres
router.get("/", async (req, res) => {
    try {
        const centres = await prisma.centres.findMany({
            include: {
                centre_machines: true,
                centre_facilities: true
            }
        });
        res.json(centres);
    } catch (error) {
        console.error("List Centres Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// POST /api/centres - Create new centre
router.post("/", async (req, res) => {
    try {
        const { name, address, city, state, pincode, contact_number, alternate_contact, email, ownership_type, medical_reg_no } = req.body;
        const newCentre = await prisma.centres.create({
            data: {
                name,
                address,
                city,
                state,
                pincode,
                contact_number,
                alternate_contact,
                email,
                ownership_type,
                medical_reg_no,
                last_update_user: 1,
                last_update_dt: new Date()
            }
        });
        res.status(201).json(newCentre);
    } catch (error) {
        console.error("Create Centre Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
