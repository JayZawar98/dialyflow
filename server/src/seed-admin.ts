import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const email = 'super@dialyflow.com';
    const password = 'admin-secret-password';
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.admin_users.upsert({
        where: { email },
        update: {
            password_hash: hashedPassword,
            role: 'SUPER_ADMIN',
            is_active: true,
        },
        create: {
            email,
            name: 'System Admin',
            mobile: '0000000000',
            password_hash: hashedPassword,
            role: 'SUPER_ADMIN',
            is_active: true,
            last_update_user: 1,
            last_update_dt: new Date()
        },
    });

    console.log('\x1b[32m%s\x1b[0m', '✅ Super Admin created:');
    console.log('Email:', admin.email);
    console.log('Password:', password);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
