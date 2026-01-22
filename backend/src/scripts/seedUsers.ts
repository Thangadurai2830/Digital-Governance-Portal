import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from '../models/User';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-governance';

// User data
const users = [
  {
    citizenId: 'ADMIN001',
    aadhaarNumber: '999999999999',
    email: 'admin@gmail.com',
    password: 'Admin@123',
    role: 'admin',
    profile: {
      firstName: 'System',
      lastName: 'Administrator',
      dateOfBirth: new Date('1990-01-01'),
      gender: 'male',
      email: 'admin@gmail.com',
      phone: '+91-9999999999',
      address: {
        street: 'Government Office Complex',
        city: 'State Capital',
        state: 'State',
        pincode: '500001',
        country: 'India',
      },
    },
    isActive: true,
    verifiedDocuments: [],
    permissions: [],
  },
  {
    citizenId: 'CIT001',
    aadhaarNumber: '123456789012',
    email: 'suba@gmail.com',
    password: 'Suba@123',
    role: 'citizen',
    profile: {
      firstName: 'Suba',
      lastName: 'Raman',
      dateOfBirth: new Date('1995-05-15'),
      gender: 'male',
      email: 'suba@gmail.com',
      phone: '+91-9876543210',
      address: {
        street: '123 Main Street',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600001',
        country: 'India',
      },
    },
    isActive: true,
    verifiedDocuments: [],
    permissions: [],
  },
];

async function seedUsers() {
  try {
    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing users with these emails
    console.log('\n🗑️  Removing existing users...');
    await User.deleteMany({
      email: { $in: ['admin@gmail.com', 'suba@gmail.com'] },
    });
    console.log('✅ Existing users removed');

    // Create users
    console.log('\n👥 Creating users...');
    
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created user: ${userData.email} (${userData.role})`);
    }

    console.log('\n🎉 Users seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('\n👨‍💼 ADMIN USER:');
    console.log('   Email: admin@gmail.com');
    console.log('   Password: Admin@123');
    console.log('   Role: admin');
    console.log('   Access: Admin Dashboard Only');
    console.log('\n👤 REGULAR USER:');
    console.log('   Email: suba@gmail.com');
    console.log('   Password: Suba@123');
    console.log('   Role: citizen');
    console.log('   Access: User Dashboard');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  }
}

// Run the seed function
seedUsers();

