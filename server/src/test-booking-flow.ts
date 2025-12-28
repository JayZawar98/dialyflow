// server/src/test-booking-flow.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function runTest() {
  console.log("... 🧪 Starting Booking Engine Test ...\n");

  // 1. Create a DUMMY Patient (Hepatitis B Positive)
  // We use a random email so this script can run multiple times
  const randomEmail = `test_hepb_${Date.now()}@hospital.com`;
  console.log(`1. Creating Dummy Patient (Hep B) with email: ${randomEmail}`);
  
  const newPatient = await prisma.patients.create({
    data: {
      full_name: "Test Patient HepB",
      email: randomEmail,
      mobile: "9999999999",
      last_update_user: 1,
      last_update_dt: new Date()
    }
  });

  // 2. Add Medical Info (The "Tag")
  await prisma.patient_medical_info.create({
    data: {
      patient_id: newPatient.patient_id,
      comorbidities: "TAG:SEROLOGY_HBV_POS", // <--- THE IMPORTANT PART
      last_update_user: 1,
      last_update_dt: new Date()
    }
  });
  console.log("   ✅ Patient Created & Tagged as HBV_POS\n");

  // 3. Test Availability Logic
  console.log("2. Asking System: 'Find safe chairs for me?'");
  
  // (This simulates what our API does)
  const medicalInfo = await prisma.patient_medical_info.findFirst({
    where: { patient_id: newPatient.patient_id }
  });
  
  let requiredPrefix = "GEN";
  if (medicalInfo?.comorbidities?.includes("TAG:SEROLOGY_HBV_POS")) requiredPrefix = "ISO-B";
  if (medicalInfo?.comorbidities?.includes("TAG:SEROLOGY_HCV_POS")) requiredPrefix = "ISO-C";

  console.log(`   ➡️ System detected Safety Level: ${requiredPrefix}`);

  const safeChairs = await prisma.dialysis_chairs.findMany({
    where: { chair_number: { startsWith: requiredPrefix } }
  });

  console.log(`   ✅ Found ${safeChairs.length} Safe Chairs:`);
  safeChairs.forEach(c => console.log(`      - [${c.chair_number}] (Isolation: ${c.is_isolation})`));

  // 4. Test Booking Logic
  if (safeChairs.length > 0) {
    const targetChair = safeChairs[0];
    console.log(`\n3. Attempting to Book Chair [${targetChair.chair_number}]...`);

    const booking = await prisma.dialysis_appointments.create({
      data: {
        patient_id: newPatient.patient_id,
        chair_id: targetChair.chair_id,
        appointment_date: new Date("2025-12-25"), // Christmas Booking!
        slot_time: "morning",
        status: "CONFIRMED",
        last_update_user: 1,
        last_update_dt: new Date()
      }
    });

    console.log(`   🎉 SUCCESS! Booking ID ${booking.appointment_id} created.`);
    console.log(`   📅 Date: ${booking.appointment_date.toDateString()}`);
    console.log(`   🪑 Chair: ${targetChair.chair_number}`);
  }

  // Cleanup (Optional - deletes the dummy user so database stays clean)
  // await prisma.patients.delete({ where: { patient_id: newPatient.patient_id } });
}

runTest()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());