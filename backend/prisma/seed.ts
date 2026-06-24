import 'dotenv/config';

console.log('DATABASE_URL =', process.env.DATABASE_URL);

import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🔄 Membersihkan database lama...');

    // FIX: Urutan delete dipastikan aman dari Foreign Key Error, menggunakan orderItems (bukan itemOrder)
    await prisma.orderItem.deleteMany({});
    await prisma.transaksi.deleteMany({});
    await prisma.resepDetail.deleteMany({});
    await prisma.resepDigital.deleteMany({});
    await prisma.chat.deleteMany({});
    await prisma.booking.deleteMany({});
    await prisma.obat.deleteMany({});
    await prisma.profilDokter.deleteMany({});
    await prisma.profilPasien.deleteMany({});
    await prisma.user.deleteMany({});

    console.log('🌱 Memulai proses seeding data baru...');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. SEED DATA DOKTER
    const doctors = [
        { email: 'dr.budi@med.com', nama: 'dr. Budi Santoso, Sp.A', spesialisasi: 'Anak', jadwalHari: 'Senin, Rabu, Jumat', jadwalJam: '09:00 - 13:00' },
        { email: 'dr.siti@med.com', nama: 'dr. Siti Aminah, Sp.PD', spesialisasi: 'Penyakit Dalam', jadwalHari: 'Selasa, Kamis', jadwalJam: '14:00 - 17:00' },
        { email: 'dr.andi@med.com', nama: 'dr. Andi Wijaya, Sp.B', spesialisasi: 'Bedah', jadwalHari: 'Senin, Selasa, Rabu', jadwalJam: '10:00 - 15:00' },
        { email: 'dr.rina@med.com', nama: 'dr. Rina Melati, Sp.M', spesialisasi: 'Mata', jadwalHari: 'Kamis, Jumat, Sabtu', jadwalJam: '08:00 - 12:00' },
        { email: 'dr.hendra@med.com', nama: 'dr. Hendra Gunawan, Sp.JP', spesialisasi: 'Jantung', jadwalHari: 'Senin, Rabu', jadwalJam: '13:00 - 16:00' },
        { email: 'dr.maya@med.com', nama: 'dr. Maya Sari, Sp.KK', spesialisasi: 'Kulit & Kelamin', jadwalHari: 'Selasa, Jumat', jadwalJam: '09:00 - 14:00' },
        { email: 'dr.donny@med.com', nama: 'dr. Donny Pratama, Sp.THT', spesialisasi: 'THT', jadwalHari: 'Senin, Kamis', jadwalJam: '15:00 - 18:00' },
        { email: 'dr.linda@med.com', nama: 'dr. Linda Kusuma, Sp.S', spesialisasi: 'Saraf', jadwalHari: 'Rabu, Sabtu', jadwalJam: '10:00 - 14:00' },
    ];

    for (const doc of doctors) {
        await prisma.user.create({
            data: {
                email: doc.email,
                password: hashedPassword,
                nama: doc.nama,
                role: 'DOKTER',
                profilDokter: {
                    create: {
                        spesialisasi: doc.spesialisasi,
                        jadwalHari: doc.jadwalHari,
                        jadwalJam: doc.jadwalJam,
                    },
                },
            },
        });
    }

    // 2. SEED DATA MASTER OBAT
    await prisma.obat.createMany({
        data: [
            { nama: 'Paracetamol 500mg', kategori: 'NON_RESEP', harga: 8500, stok: 150 },
            { nama: 'Amoxicillin 500mg', kategori: 'RESEP', harga: 15000, stok: 80 },
            { nama: 'Vitamin C 1000mg', kategori: 'NON_RESEP', harga: 22000, stok: 200 },
            { nama: 'Cefadroxil 500mg', kategori: 'RESEP', harga: 27500, stok: 60 },
        ],
    });

    console.log('✅ Seeding berhasil diselesaikan!');
}

main()
    .catch((e) => {
        console.error('❌ Seeding gagal:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
