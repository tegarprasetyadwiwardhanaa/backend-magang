require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');

const Admin = require('../models/Admin');
const Alat = require('../models/Alat');
const Operator = require('../models/Operator');
const Contractor = require('../models/Contractor');
const DowntimeCode = require('../models/DowntimeCode');

const seedData = async () => {
  try {
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    await Admin.deleteMany();
    await Alat.deleteMany();
    await Operator.deleteMany();
    await Contractor.deleteMany();
    await DowntimeCode.deleteMany();

    console.log('👤 Creating admin users...');
    const admins = await Admin.create([
      {
        admin_id: 'ADM00001',
        username: 'admin',
        password: 'admin123',
        fullName: 'Admin System',
        email: 'admin@dks.com',
        role: 'admin'
      },
      {
        admin_id: 'ADM00002',
        username: 'tegar',
        password: 'tegar123',
        fullName: 'Tegar Prasetya Dwi Wardhana',
        email: 'tegar@dks.com',
        role: 'admin'
      }
    ]);
    console.log(`✅ Created ${admins.length} admins`);

    console.log('🚜 Creating equipment (alat)...');
    const alat = await Alat.create([
      {
        alat_id: 'ALT00001',
        kode_alat: 'OP161003',
        nama_alat: 'Motor Grader',
        tipe_alat: 'GRADER',
        unit_price: 550000,
        tahun_unit: 2020,
        status: 'ACTIVE'
      },
      {
        alat_id: 'ALT00002',
        kode_alat: 'OP161014',
        nama_alat: 'Grapple',
        tipe_alat: 'GRAPPLE',
        unit_price: 450000,
        tahun_unit: 2019,
        status: 'ACTIVE'
      },
      {
        alat_id: 'ALT00003',
        kode_alat: 'OP161027',
        nama_alat: 'Compactor',
        tipe_alat: 'COMPACTOR',
        unit_price: 400000,
        tahun_unit: 2021,
        status: 'ACTIVE'
      },
      {
        alat_id: 'ALT00004',
        kode_alat: 'OP161048',
        nama_alat: 'Excavator',
        tipe_alat: 'EXCAVATOR',
        unit_price: 600000,
        tahun_unit: 2020,
        status: 'ACTIVE'
      }
    ]);
    console.log(`✅ Created ${alat.length} equipment`);

    console.log('👷 Creating operators...');
    const operators = await Operator.create([
      {
        operator_id: 'OPR00001',
        nama_operator: 'Budi Santoso',
        nik: '1471051234567890',
        no_telepon: '081234567890',
        sertifikasi: ['Heavy Equipment', 'K3'],
        status: 'ACTIVE'
      },
      {
        operator_id: 'OPR00002',
        nama_operator: 'Ahmad Hidayat',
        nik: '1471051234567891',
        no_telepon: '081234567891',
        sertifikasi: ['Heavy Equipment'],
        status: 'ACTIVE'
      },
      {
        operator_id: 'OPR00003',
        nama_operator: 'Slamet Riyadi',
        nik: '1471051234567892',
        no_telepon: '081234567892',
        sertifikasi: ['Heavy Equipment', 'Operator License'],
        status: 'ACTIVE'
      }
    ]);
    console.log(`✅ Created ${operators.length} operators`);

    console.log('🏢 Creating contractors...');
    const contractors = await Contractor.create([
      {
        contractor_id: 'CTR00001',
        nama_kontraktor: 'PT Mitra Karya',
        nama_perusahaan: 'PT Mitra Karya Sejahtera',
        no_kontrak: 'KTR/2025/001',
        periode_kontrak_awal: new Date('2025-01-01'),
        periode_kontrak_akhir: new Date('2025-12-31'),
        pic_name: 'John Doe',
        pic_phone: '081234567893',
        status: 'ACTIVE'
      },
      {
        contractor_id: 'CTR00002',
        nama_kontraktor: 'CV Sejahtera Abadi',
        nama_perusahaan: 'CV Sejahtera Abadi',
        no_kontrak: 'KTR/2025/002',
        periode_kontrak_awal: new Date('2025-01-01'),
        periode_kontrak_akhir: new Date('2025-12-31'),
        pic_name: 'Jane Smith',
        pic_phone: '081234567894',
        status: 'ACTIVE'
      }
    ]);
    console.log(`✅ Created ${contractors.length} contractors`);

    console.log('⚠️  Creating downtime codes...');
    const downtimeCodes = await DowntimeCode.create([
      {
        kode_downtime: 'X01',
        deskripsi: 'Mechanical Breakdown',
        kategori: 'MECHANICAL'
      },
      {
        kode_downtime: 'X02',
        deskripsi: 'Waiting for Fuel',
        kategori: 'FUEL'
      },
      {
        kode_downtime: 'X03',
        deskripsi: 'Weather Condition',
        kategori: 'WEATHER'
      },
      {
        kode_downtime: 'X04',
        deskripsi: 'Operator Not Available',
        kategori: 'OPERATOR'
      },
      {
        kode_downtime: 'X05',
        deskripsi: 'Electrical Problem',
        kategori: 'ELECTRICAL'
      },
      {
        kode_downtime: 'X06',
        deskripsi: 'Administrative Issue',
        kategori: 'ADMINISTRATIVE'
      },
      {
        kode_downtime: 'X07',
        deskripsi: 'Others',
        kategori: 'OTHER'
      }
    ]);
    console.log(`✅ Created ${downtimeCodes.length} downtime codes`);

    console.log('\n✨ Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('\n   Username: tegar');
    console.log('   Password: tegar123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();