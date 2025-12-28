import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- 🔍 CENTRE DATA DEBUG ---\n');

    // Get the latest centre created
    const latestCentre = await prisma.centres.findFirst({
        orderBy: { centre_id: 'desc' },
        include: {
            centre_machines: true,
            centre_facilities: true,
            centre_operating_hours: true,
            centre_services: true,
            dialysis_chairs: true
        }
    });

    if (!latestCentre) {
        console.log('No centres found.');
        return;
    }

    console.log(`🏥 CENTRE: ${latestCentre.name} (ID: ${latestCentre.centre_id})`);
    console.log(`   - Email: ${latestCentre.email}`);

    console.log(`\n🎰 MACHINES (Count: ${latestCentre.centre_machines.length})`);
    latestCentre.centre_machines.forEach(m => {
        console.log(`   - ${m.machine_brand} ${m.model} (Total: ${m.machine_count})`);
    });

    console.log(`\n💺 CHAIRS (Count: ${latestCentre.dialysis_chairs.length})`);
    latestCentre.dialysis_chairs.forEach(c => {
        console.log(`   - ${c.chair_number} (${c.status})`);
    });

    console.log(`\n🕒 OPERATING HOURS (Count: ${latestCentre.centre_operating_hours.length})`);

    console.log(`\n🛠️ FACILITIES CHECK:`);
    console.log(latestCentre.centre_facilities);

}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect());
