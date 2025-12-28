import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const centres = await prisma.centres.findMany();

  for (const centre of centres) {
    // Check if centre already has chairs
    const count = await prisma.dialysis_chairs.count({
      where: { centre_id: centre.centre_id }
    });

    if (count > 0) {
      console.log(`Skipping centre ${centre.centre_id} (${centre.name}) - already has ${count} chairs.`);
      continue;
    }

    const chairs = [
      { chair_number: 'GEN-01', is_isolation: false },
      { chair_number: 'GEN-02', is_isolation: false },
      { chair_number: 'ISO-B1', is_isolation: true },
      { chair_number: 'ISO-C1', is_isolation: true },
    ];

    for (const chair of chairs) {
      await prisma.dialysis_chairs.create({
        data: {
          centre_id: centre.centre_id,
          chair_number: chair.chair_number,
          is_isolation: chair.is_isolation,
          is_icu: false,
          status: 'Available',
          last_update_user: 1,
          last_update_dt: new Date()
        }
      });
    }
    console.log(`Successfully seeded chairs for centre ${centre.centre_id} (${centre.name})`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });