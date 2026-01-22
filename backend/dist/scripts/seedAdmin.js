"use strict";
/**
 * Seed Admin User Script
 *
 * This script creates an admin user in the database.
 *
 * Usage: ts-node src/scripts/seedAdmin.ts
 * Or: npm run seed:admin
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const User_1 = __importDefault(require("../models/User"));
const database_1 = __importDefault(require("../config/database"));
async function seedAdmin() {
    try {
        // Connect to database
        console.log('🔌 Connecting to database...');
        await (0, database_1.default)();
        // Check if admin already exists
        const existingAdmin = await User_1.default.findOne({ email: 'admin@gmail.com' });
        if (existingAdmin) {
            console.log('⚠️  Admin user already exists with email: admin@gmail.com');
            console.log('   If you want to update the password, please delete the existing user first.');
            process.exit(0);
        }
        // Create admin user
        const adminUser = new User_1.default({
            citizenId: 'ADMIN-001',
            aadhaarNumber: '999999999999', // Placeholder Aadhaar for admin
            email: 'admin@gmail.com',
            password: 'Admin@123', // Will be hashed automatically by pre-save hook
            role: 'admin',
            isActive: true,
            profile: {
                firstName: 'Admin',
                lastName: 'User',
                dateOfBirth: new Date('1990-01-01'),
                gender: 'male',
                email: 'admin@gmail.com',
                phone: '9999999999',
                address: {
                    street: 'Government Office',
                    city: 'New Delhi',
                    state: 'Delhi',
                    pincode: '110001',
                    country: 'India',
                },
            },
        });
        // Save admin user (password will be hashed automatically)
        await adminUser.save();
        console.log('✅ Admin user created successfully!');
        console.log('📧 Email: admin@gmail.com');
        console.log('🔑 Password: Admin@123');
        console.log('👤 Role: admin');
        console.log('🆔 Citizen ID: ADMIN-001');
        console.log('\n⚠️  Please change the password after first login for security!');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error creating admin user:', error);
        if (error instanceof Error) {
            console.error('   Message:', error.message);
        }
        process.exit(1);
    }
}
// Run the seed function
seedAdmin();
//# sourceMappingURL=seedAdmin.js.map