import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@dialyflow.com';
    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = await prisma.admin_users.upsert({
        where: { email: 'admin@dialyflow.com' },
        update: {},
        create: {
            name: 'Super Admin',
            email: 'admin@dialyflow.com',
            password_hash: hashedPassword,
            role: 'SUPER_ADMIN',
            last_update_user: 1,
            last_update_dt: new Date()
        },
    });

    console.log('Admin user created/updated:', admin.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
