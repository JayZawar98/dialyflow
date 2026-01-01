import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// ROUTE: POST /api/machines/add
router.post("/add", async (req, res) => {
  try {
    const { centreId, name, model, count, status } = req.body;

    // 1. Validation
    if (!centreId || !name) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // 2. Create the Machine
    const newMachine = await prisma.centre_machines.create({
      data: {
        centre_id: parseInt(centreId),
        machine_brand: name,
        model: model || "",
        machine_count: parseInt(count) || 1,
        last_update_user: 1,
        last_update_dt: new Date()
      }
    });

    res.status(201).json({ message: "Machine added successfully", machine: newMachine });

  } catch (error) {
    console.error("Add Machine Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;