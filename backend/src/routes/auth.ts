import { Router } from 'express';
import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_change_me';

// ==========================================
// 1. PATIENT REGISTRATION & LOGIN
// ==========================================

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2),
  mobile: z.string().min(10),
  age: z.string().or(z.number()).optional(), // Accept string or number for age
  gender: z.string().optional(),
  serologyStatus: z.enum(['NEGATIVE', 'HCV_POS', 'HBV_POS', 'HIV_POS']),
  dialysisFrequency: z.number().min(1).max(7)
});

router.post('/register', async (req: Request, res: Response) => {
  try {
    const data = RegisterSchema.parse(req.body);

    // Check for existing user by EMAIL or MOBILE
    const existingUser = await prisma.patient_login.findFirst({
      where: {
        OR: [
          { email: data.email },
          { mobile: data.mobile }
        ]
      }
    });

    if (existingUser) {
      if (existingUser.email === data.email) {
        return res.status(409).json({ error: 'Email already exists' });
      }
      return res.status(409).json({ error: 'Mobile number already registered' });
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Calculate approx DOB from Age
    let dateOfBirth: Date | null = null;
    if (data.age) {
      const ageNum = typeof data.age === 'string' ? parseInt(data.age) : data.age;
      if (!isNaN(ageNum)) {
        const currentYear = new Date().getFullYear();
        dateOfBirth = new Date(`${currentYear - ageNum}-01-01`);
      }
    }

    const result = await prisma.$transaction(async (tx) => {
      const newPatient = await tx.patients.create({
        data: {
          full_name: data.fullName,
          mobile: data.mobile,
          email: data.email,
          gender: data.gender || null,
          date_of_birth: dateOfBirth,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      await tx.patient_login.create({
        data: {
          patient_id: newPatient.patient_id,
          email: data.email,
          mobile: data.mobile,
          password_hash: hashedPassword,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      await tx.patient_medical_info.create({
        data: {
          patient_id: newPatient.patient_id,
          primary_condition: "Chronic Kidney Disease", // Default
          comorbidities: `TAG:SEROLOGY_${data.serologyStatus}`,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      await tx.patient_dialysis_prescription.create({
        data: {
          patient_id: newPatient.patient_id,
          frequency_per_week: data.dialysisFrequency,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      return newPatient;
    });

    res.status(201).json({ message: 'Patient Registered Successfully', patientId: result.patient_id });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: (error as any).errors });
    }
    console.error("Registration Error:", error);
    res.status(500).json({ error: 'Registration failed. Internal Server Error.' });
  }
});

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const userLogin = await prisma.patient_login.findFirst({
      where: { email },
      include: { patients: true }
    });

    if (!userLogin || !userLogin.patients) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const validPassword = await bcrypt.compare(password, userLogin.password_hash);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const medicalInfo = await prisma.patient_medical_info.findFirst({
      where: { patient_id: userLogin.patient_id }
    });

    let serologyStatus = 'NEGATIVE';
    if (medicalInfo?.comorbidities?.includes('TAG:SEROLOGY_HBV_POS')) serologyStatus = 'HBV_POS';
    if (medicalInfo?.comorbidities?.includes('TAG:SEROLOGY_HCV_POS')) serologyStatus = 'HCV_POS';
    if (medicalInfo?.comorbidities?.includes('TAG:SEROLOGY_HIV_POS')) serologyStatus = 'HIV_POS';

    const token = jwt.sign(
      {
        userId: userLogin.patient_id,
        email: userLogin.email,
        role: 'PATIENT',
        serology: serologyStatus
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: userLogin.patient_id,
        name: userLogin.patients.full_name,
        serology: serologyStatus
      }
    });

  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ==========================================
// 2. CENTRE REGISTRATION (FINAL & CORRECTED)
// ==========================================
router.post("/register-centre", async (req, res) => {
  try {
    const {
      name, centreName,
      registrationNumber, registrationNo,
      contactPerson, email, mobile, password, address,
      facilities, machinesChairs, pricingInsurance,
      verificationDocs // New Field
    } = req.body;

    // Standardize fields (Handling both original and new flows)
    const finalName = name || centreName;
    const finalRegNo = registrationNumber || registrationNo;
    const finalCity = address?.city || req.body.city || "";
    const finalState = address?.state || req.body.state || "";
    const finalPincode = address?.pincode || req.body.pincode || "";
    const finalFullAddress = address?.address || `${finalCity}, ${finalState}`;

    if (!finalName) {
      return res.status(400).json({ error: "Centre Name is required" });
    }

    // Check if email exists in ADMIN table
    const existingUser = await prisma.admin_users.findUnique({
      where: { email: email }
    });

    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Transaction to create Centre + Admin User + Details
    const result = await prisma.$transaction(async (tx) => {

      // A. Create Centre Profile
      const newCentre = await tx.centres.create({
        data: {
          name: finalName,
          email: email,
          contact_number: mobile,
          medical_reg_no: finalRegNo,
          description: `Contact Person: ${contactPerson}`,
          city: finalCity,
          state: finalState,
          pincode: finalPincode,
          address: finalFullAddress,
          last_update_user: 1,
          last_update_dt: new Date(),
          is_active: false
        }
      });

      // B. Create Admin Login
      await tx.admin_users.create({
        data: {
          centre_id: newCentre.centre_id,
          name: contactPerson || name,
          email: email,
          mobile: mobile,
          password_hash: hashedPassword,
          role: "CENTRE_ADMIN",
          is_active: true,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      // C. Create Facilities
      await tx.centre_facilities.create({
        data: {
          centre_id: newCentre.centre_id,
          total_chairs: parseInt(machinesChairs?.totalChairs || "0"),
          parking_available: facilities?.["Parking Available"] || false,
          wheelchair_accessible: facilities?.["Wheelchair Accessible"] || false,
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      // D. Create Machines
      if (machinesChairs?.machineBrand) {
        await tx.centre_machines.create({
          data: {
            centre_id: newCentre.centre_id,
            machine_brand: machinesChairs.machineBrand,
            model: machinesChairs.machineModel,
            machine_count: 1, // Default for initial registration
            last_update_user: 1,
            last_update_dt: new Date()
          }
        });
      }

      // E. Create Insurance
      if (pricingInsurance?.providers && Array.isArray(pricingInsurance.providers)) {
        for (const provider of pricingInsurance.providers) {
          await tx.insurance_supported.create({
            data: {
              centre_id: newCentre.centre_id,
              insurance_name: provider,
              accepted: true,
              last_update_user: 1,
              last_update_dt: new Date()
            }
          });
        }
      }

      // F. Create Medical Requirements (Storing Verification Doc URL in heparin_protocol)
      // This reuse avoids schema changes while allowing admin to view the doc
      await tx.medical_requirements.create({
        data: {
          centre_id: newCentre.centre_id,
          requires_hepatitis_report: true,
          requires_recent_rft: true,
          heparin_protocol: verificationDocs || null, // <--- SAVING DOC LINK HERE
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });

      // G. Create Initial Chairs (Default set)
      const chairCount = parseInt(machinesChairs?.totalChairs || "4");
      const generalChairs = Math.ceil(chairCount * 0.5); // 50% General
      const isoBChairs = Math.floor(chairCount * 0.25); // 25% ISO-B
      const isoCChairs = chairCount - generalChairs - isoBChairs; // Remainder ISO-C

      const createChairs = async (prefix: string, count: number) => {
        for (let i = 1; i <= count; i++) {
          await tx.dialysis_chairs.create({
            data: {
              centre_id: newCentre.centre_id,
              chair_number: `${prefix}-${String(i).padStart(2, '0')}`,
              is_isolation: prefix !== "GEN",
              status: "Available",
              last_update_user: 1,
              last_update_dt: new Date()
            }
          });
        }
      };

      await createChairs("GEN", generalChairs);
      await createChairs("ISO-B", isoBChairs);
      await createChairs("ISO-C", isoCChairs);

      return { centre: newCentre };
    });

    res.status(201).json({
      message: "Centre Application Submitted Successfully",
      centreId: result.centre.centre_id
    });

  } catch (error: any) {
    console.error("Registration Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


// ==========================================
// 3. CENTRE LOGIN ROUTE
// ==========================================
router.post("/login-centre", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.admin_users.findUnique({
      where: { email: email }
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    let centreName = "";
    if (user.centre_id) {
      const centre = await prisma.centres.findUnique({
        where: { centre_id: user.centre_id }
      });

      if (centre) {
        if (!centre.is_active) {
          return res.status(403).json({ message: "Account pending verification. Please wait for admin approval." });
        }
        centreName = centre.name;
      }
    }

    const token = jwt.sign(
      {
        userId: user.admin_id,
        centreId: user.centre_id,
        role: "CENTRE_ADMIN",
        email: user.email
      },
      process.env.JWT_SECRET || "fallback_secret",
      { expiresIn: "12h" }
    );

    res.json({
      message: "Login Successful",
      token,
      user: {
        id: user.admin_id,
        name: user.name,
        email: user.email,
        role: "CENTRE_ADMIN",
        centreId: user.centre_id,
        centreName: centreName
      }
    });

  } catch (error: any) {
    console.error("Centre Login Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

export default router;