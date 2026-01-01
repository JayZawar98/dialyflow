import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log("🔍 Verifying Data Integrity...\n");

    // 1. Verify Patients
    const totalPatients = await prisma.patients.count();
    console.log(`✅ Total Patients: ${totalPatients}`);

    // Fetch latest patient with relations
    const latestPatient = await prisma.patients.findFirst({
        orderBy: { patient_id: 'desc' },
        include: {
            patient_medical_info: true,
            patient_dialysis_prescription: true,
            patient_insurance: true,
            patient_emergency_contacts: true
        }
    });

    if (latestPatient) {
        console.log(`\n👤 Latest Patient: ${latestPatient.full_name} (ID: ${latestPatient.patient_id})`);
        
        const m = latestPatient.patient_medical_info[0];
        if (m) {
            console.log(`   - Condition: ${m.primary_condition}`);
            console.log(`   - Comorbidities: ${m.comorbidities}`);
            console.log(`   - Nephrologist: ${m.treating_nephrologist}\n`);
        }

        const p = latestPatient.patient_dialysis_prescription[0];
        if (p) {
            console.log(`   - Frequency: ${p.frequency_per_week} times/week`);
            console.log(`   - Duration: ${p.session_duration_minutes} mins`);
            console.log(`   - BFR/DFR: ${p.bfr}/${p.dfr}\n`);
        }

        const i = latestPatient.patient_insurance[0];
        if (i) {
            console.log(`   - Insurance: ${i.insurance_provider} (${i.policy_number})`);
        } else {
             console.log(`   - Insurance: None`);
        }
        
         const e = latestPatient.patient_emergency_contacts[0];
        if (e) {
             console.log(`   - Emergency Contact: ${e.name} (${e.mobile})\n`);
        }

    } else {
        console.log("⚠️ No patients found.");
    }

    // 2. Verify Bookings
    const bookings = await prisma.dialysis_appointments.findMany({
        include: {
            chair: {
                include: { centres: true }
            },
            patient: true // Verify relation
        },
        orderBy: { appointment_date: 'desc' },
        take: 5
    });

    console.log(`\n📅 Recent Bookings: ${bookings.length}`);
    bookings.forEach(b => {
        console.log(`   - Centre: ${b.chair?.centres?.name || 'N/A'}`);
        console.log(`   - Date: ${b.appointment_date.toDateString()}`);
        console.log(`   - Slot: ${b.slot_time}`);
        console.log(`   - Chair: ${b.chair?.chair_number || 'N/A'}`);
        console.log(`   - Status: ${b.status}\n`);
    });

}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect());
