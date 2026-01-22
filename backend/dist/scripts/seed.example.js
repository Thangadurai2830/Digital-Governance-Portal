"use strict";
/**
 * Example Seed Script
 *
 * This is a template for creating seed data.
 * Create a seed.ts file based on this template to populate initial data.
 *
 * Usage: ts-node src/scripts/seed.ts
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import mongoose from 'mongoose';
const database_1 = __importDefault(require("../config/database"));
const models_1 = require("../models");
// @ts-ignore - Example function
async function seedDatabase() {
    try {
        // Connect to database
        await (0, database_1.default)();
        // Clear existing data (optional - be careful in production!)
        // await User.deleteMany({});
        // await Service.deleteMany({});
        // await Document.deleteMany({});
        // Seed Services
        const services = [
            {
                name: 'Building Permit',
                department: 'Municipal Corporation',
                description: 'Permission to construct a new building or modify existing structure',
                requiredDocuments: [
                    { docName: 'aadhaar_card', mandatory: true, description: 'Aadhaar card for identity verification' },
                    { docName: 'address_proof', mandatory: true, description: 'Proof of address' },
                    { docName: 'pan_card', mandatory: false, description: 'PAN card for tax purposes' },
                ],
                workflowSteps: [
                    {
                        stepName: 'Initial Review',
                        department: 'Municipal Corporation',
                        order: 1,
                        estimatedDays: 3,
                        requiredDocuments: ['aadhaar_card', 'address_proof'],
                    },
                    {
                        stepName: 'Technical Review',
                        department: 'Engineering Department',
                        order: 2,
                        estimatedDays: 5,
                        requiredDocuments: [],
                    },
                    {
                        stepName: 'Final Approval',
                        department: 'Municipal Corporation',
                        order: 3,
                        estimatedDays: 2,
                        autoApprove: false,
                    },
                ],
                fees: {
                    amount: 5000,
                    currency: 'INR',
                },
                timeline: {
                    estimatedDays: 10,
                    maxDays: 20,
                },
                isActive: true,
            },
            {
                name: 'Trade License',
                department: 'Municipal Corporation',
                description: 'License required to operate a business',
                requiredDocuments: [
                    { docName: 'aadhaar_card', mandatory: true },
                    { docName: 'pan_card', mandatory: true },
                    { docName: 'address_proof', mandatory: true },
                ],
                workflowSteps: [
                    {
                        stepName: 'Document Verification',
                        department: 'Municipal Corporation',
                        order: 1,
                        estimatedDays: 2,
                    },
                    {
                        stepName: 'Approval',
                        department: 'Municipal Corporation',
                        order: 2,
                        estimatedDays: 3,
                    },
                ],
                fees: {
                    amount: 2000,
                    currency: 'INR',
                },
                timeline: {
                    estimatedDays: 5,
                    maxDays: 10,
                },
                isActive: true,
            },
        ];
        const createdServices = await models_1.Service.insertMany(services);
        console.log(`✅ Created ${createdServices.length} services`);
        // Seed Users (example)
        // const users = [
        //   {
        //     citizenId: 'CIT-001',
        //     aadhaarNumber: '123456789012',
        //     profile: {
        //       firstName: 'John',
        //       lastName: 'Doe',
        //       dateOfBirth: new Date('1990-01-01'),
        //       gender: 'male',
        //       email: 'john.doe@example.com',
        //       phone: '9876543210',
        //       address: {
        //         street: '123 Main Street',
        //         city: 'Mumbai',
        //         state: 'Maharashtra',
        //         pincode: '400001',
        //         country: 'India',
        //       },
        //     },
        //   },
        // ];
        // const createdUsers = await User.insertMany(users);
        // console.log(`✅ Created ${createdUsers.length} users`);
        console.log('✅ Database seeding completed!');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}
// Run seed function
// seedDatabase();
//# sourceMappingURL=seed.example.js.map