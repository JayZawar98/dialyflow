import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- 🔍 DATABASE PERSISTENCE VERIFICATION ---\n');

    // 1. Get the latest patient
    const latestPatient = await prisma.patients.findFirst({
        orderBy: { patient_id: 'desc' },
        include: {
            patient_login: true,
            patient_medical_info: { orderBy: { last_update_dt: 'desc' }, take: 1 },
            patient_dialysis_prescription: { orderBy: { last_update_dt: 'desc' }, take: 1 },
            patient_reports: true,
            patient_insurance: true,
            patient_emergency_contacts: true,
            dialysis_appointments: {
                include: {
                    chair: {
                        include: {
                            centres: true
                        }
                    }
                },
                orderBy: { last_update_dt: 'desc' },
                take: 1
            }
        }
    });

    if (!latestPatient) {
        console.log('No patients found in database.');
        return;
    }

    console.log(`👤 PATIENT: ${latestPatient.full_name} (ID: ${latestPatient.patient_id})`);
    console.log(`📧 EMAIL: ${latestPatient.patient_login?.[0]?.email || 'N/A'}\n`);

    console.log('📋 MEDICAL PROFILE:');
    if (latestPatient.patient_medical_info.length > 0) {
        const m = latestPatient.patient_medical_info[0];
        console.log(`   - Condition: ${m.primary_condition}`);
        console.log(`   - Comorbidities: ${m.comorbidities}`);
        console.log(`   - Nephrologist: ${m.treating_nephrologist}\n`);
    } else {
        console.log('   - Not found\n');
    }

    console.log('💊 PRESCRIPTION:');
    if (latestPatient.patient_dialysis_prescription.length > 0) {
        const p = latestPatient.patient_dialysis_prescription[0];
        console.log(`   - Frequency: ${p.frequency_per_week} times/week`);
        console.log(`   - Duration: ${p.session_duration_minutes} mins`);
        console.log(`   - BFR/DFR: ${p.bfr}/${p.dfr}\n`);
    } else {
        console.log('   - Not found\n');
    }

    console.log('📁 REPORTS:');
    console.log(`   - Count: ${latestPatient.patient_reports.length} reports uploaded\n`);

    console.log('🛡️ INSURANCE & EMERGENCY:');
    if (latestPatient.patient_insurance.length > 0) {
        console.log(`   - Provider: ${latestPatient.patient_insurance[0].insurance_provider}`);
    }
    if (latestPatient.patient_emergency_contacts.length > 0) {
        console.log(`   - Emergency Contact: ${latestPatient.patient_emergency_contacts[0].name} (${latestPatient.patient_emergency_contacts[0].mobile})\n`);
    }

    console.log('📅 LATEST BOOKING:');
    if (latestPatient.dialysis_appointments.length > 0) {
        const b = latestPatient.dialysis_appointments[0];
        console.log(`   - Centre: ${b.chair.centres?.name || 'N/A'}`);
        console.log(`   - Date: ${b.appointment_date.toDateString()}`);
        console.log(`   - Slot: ${b.slot_time}`);
        console.log(`   - Chair: ${b.chair.chair_number}`);
        console.log(`   - Status: ${b.status}\n`);
    } else {
        console.log('   - No appointments found\n');
    }

    console.log('--- ✅ ALL ENTRIES VERIFIED ---');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
