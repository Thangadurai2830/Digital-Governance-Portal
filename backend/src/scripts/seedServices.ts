import mongoose from 'mongoose';
import Service from '../models/Service';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const sampleServices = [
  // Licenses
  {
    name: 'Driving License - New',
    serviceType: 'license',
    department: 'Transport Department',
    description: 'Apply for a new driving license for two-wheeler or four-wheeler vehicles. Requires valid learner\'s license and passed driving test.',
    requiredDocuments: [
      { docName: 'aadhaar_card', mandatory: true, description: 'Aadhaar card for identity verification' },
      { docName: 'address_proof', mandatory: true, description: 'Proof of current residential address' },
      { docName: 'identity_proof', mandatory: true, description: 'Valid government-issued ID' },
    ],
    workflowSteps: [
      {
        stepName: 'Document Verification',
        department: 'Transport Department',
        order: 1,
        estimatedDays: 2,
        autoApprove: false,
      },
      {
        stepName: 'Driving Test Scheduling',
        department: 'RTO Office',
        order: 2,
        estimatedDays: 7,
        autoApprove: false,
      },
      {
        stepName: 'Final Approval',
        department: 'RTO Office',
        order: 3,
        estimatedDays: 3,
        autoApprove: false,
      },
    ],
    fees: { amount: 200, currency: 'INR' },
    timeline: { estimatedDays: 15, maxDays: 30 },
    isActive: true,
  },
  {
    name: 'Business License - Small Enterprise',
    serviceType: 'license',
    department: 'Commerce Department',
    description: 'Obtain a business license for operating a small enterprise or retail shop.',
    requiredDocuments: [
      { docName: 'aadhaar_card', mandatory: true, description: 'Business owner Aadhaar card' },
      { docName: 'pan_card', mandatory: true, description: 'Business PAN card' },
      { docName: 'address_proof', mandatory: true, description: 'Business address proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Application Review',
        department: 'Commerce Department',
        order: 1,
        estimatedDays: 3,
        autoApprove: false,
      },
      {
        stepName: 'Site Inspection',
        department: 'Municipal Corporation',
        order: 2,
        estimatedDays: 5,
        autoApprove: false,
      },
      {
        stepName: 'License Issuance',
        department: 'Commerce Department',
        order: 3,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 500, currency: 'INR' },
    timeline: { estimatedDays: 10, maxDays: 20 },
    isActive: true,
  },
  {
    name: 'Food License (FSSAI)',
    serviceType: 'license',
    department: 'Health Department',
    description: 'Food Safety and Standards Authority of India (FSSAI) license for food businesses.',
    requiredDocuments: [
      { docName: 'pan_card', mandatory: true, description: 'PAN card of business owner' },
      { docName: 'address_proof', mandatory: true, description: 'Business premises address proof' },
      { docName: 'identity_proof', mandatory: true, description: 'Owner identity proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Document Verification',
        department: 'Health Department',
        order: 1,
        estimatedDays: 2,
        autoApprove: false,
      },
      {
        stepName: 'Hygiene Inspection',
        department: 'Health Department',
        order: 2,
        estimatedDays: 7,
        autoApprove: false,
      },
      {
        stepName: 'License Approval',
        department: 'FSSAI Regional Office',
        order: 3,
        estimatedDays: 5,
        autoApprove: false,
      },
    ],
    fees: { amount: 100, currency: 'INR' },
    timeline: { estimatedDays: 14, maxDays: 30 },
    isActive: true,
  },
  
  // Permits
  {
    name: 'Building Construction Permit',
    serviceType: 'permit',
    department: 'Urban Development Authority',
    description: 'Permit for new residential or commercial building construction. Requires approved architectural plans.',
    requiredDocuments: [
      { docName: 'identity_proof', mandatory: true, description: 'Owner identity proof' },
      { docName: 'address_proof', mandatory: true, description: 'Plot/land ownership proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Plan Verification',
        department: 'Urban Development Authority',
        order: 1,
        estimatedDays: 5,
        autoApprove: false,
      },
      {
        stepName: 'Site Inspection',
        department: 'Municipal Corporation',
        order: 2,
        estimatedDays: 3,
        autoApprove: false,
      },
      {
        stepName: 'Final Permit Issuance',
        department: 'Urban Development Authority',
        order: 3,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 2000, currency: 'INR' },
    timeline: { estimatedDays: 10, maxDays: 21 },
    isActive: true,
  },
  {
    name: 'Electrical Installation Permit',
    serviceType: 'permit',
    department: 'Electricity Board',
    description: 'Permit for electrical wiring and installation in residential or commercial properties.',
    requiredDocuments: [
      { docName: 'identity_proof', mandatory: true, description: 'Property owner identity' },
      { docName: 'address_proof', mandatory: true, description: 'Property address proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Application Review',
        department: 'Electricity Board',
        order: 1,
        estimatedDays: 2,
        autoApprove: false,
      },
      {
        stepName: 'Safety Inspection',
        department: 'Electricity Board',
        order: 2,
        estimatedDays: 5,
        autoApprove: false,
      },
      {
        stepName: 'Permit Approval',
        department: 'Electricity Board',
        order: 3,
        estimatedDays: 1,
        autoApprove: false,
      },
    ],
    fees: { amount: 300, currency: 'INR' },
    timeline: { estimatedDays: 8, maxDays: 15 },
    isActive: true,
  },
  
  // Registrations
  {
    name: 'Birth Certificate Registration',
    serviceType: 'registration',
    department: 'Municipal Corporation',
    description: 'Register a newborn child and obtain an official birth certificate.',
    requiredDocuments: [
      { docName: 'birth_certificate', mandatory: true, description: 'Hospital birth certificate' },
      { docName: 'aadhaar_card', mandatory: true, description: 'Parent\'s Aadhaar card' },
      { docName: 'address_proof', mandatory: true, description: 'Residential address proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Document Verification',
        department: 'Municipal Corporation',
        order: 1,
        estimatedDays: 1,
        autoApprove: false,
      },
      {
        stepName: 'Certificate Generation',
        department: 'Registrar Office',
        order: 2,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 0, currency: 'INR' },
    timeline: { estimatedDays: 3, maxDays: 7 },
    isActive: true,
  },
  {
    name: 'Property Registration',
    serviceType: 'registration',
    department: 'Revenue Department',
    description: 'Register property ownership transfer and obtain updated property documents.',
    requiredDocuments: [
      { docName: 'identity_proof', mandatory: true, description: 'Buyer and seller identity proof' },
      { docName: 'address_proof', mandatory: true, description: 'Property address proof' },
      { docName: 'pan_card', mandatory: true, description: 'PAN cards of both parties' },
    ],
    workflowSteps: [
      {
        stepName: 'Document Verification',
        department: 'Revenue Department',
        order: 1,
        estimatedDays: 3,
        autoApprove: false,
      },
      {
        stepName: 'Stamp Duty Payment',
        department: 'Revenue Department',
        order: 2,
        estimatedDays: 1,
        autoApprove: false,
      },
      {
        stepName: 'Registration Completion',
        department: 'Sub-Registrar Office',
        order: 3,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 1000, currency: 'INR' },
    timeline: { estimatedDays: 6, maxDays: 14 },
    isActive: true,
  },
  
  // Certificates
  {
    name: 'Income Certificate',
    serviceType: 'certificate',
    department: 'Revenue Department',
    description: 'Certificate stating annual income for various government schemes and educational purposes.',
    requiredDocuments: [
      { docName: 'aadhaar_card', mandatory: true, description: 'Aadhaar card' },
      { docName: 'address_proof', mandatory: true, description: 'Residential address proof' },
      { docName: 'identity_proof', mandatory: true, description: 'Valid government ID' },
    ],
    workflowSteps: [
      {
        stepName: 'Application Review',
        department: 'Revenue Department',
        order: 1,
        estimatedDays: 2,
        autoApprove: false,
      },
      {
        stepName: 'Income Verification',
        department: 'Tehsildar Office',
        order: 2,
        estimatedDays: 5,
        autoApprove: false,
      },
      {
        stepName: 'Certificate Issuance',
        department: 'Revenue Department',
        order: 3,
        estimatedDays: 1,
        autoApprove: false,
      },
    ],
    fees: { amount: 50, currency: 'INR' },
    timeline: { estimatedDays: 8, maxDays: 15 },
    isActive: true,
  },
  {
    name: 'Domicile Certificate',
    serviceType: 'certificate',
    department: 'Revenue Department',
    description: 'Certificate proving residence in the state for educational and employment purposes.',
    requiredDocuments: [
      { docName: 'aadhaar_card', mandatory: true, description: 'Aadhaar card' },
      { docName: 'address_proof', mandatory: true, description: 'Long-term address proof (10+ years)' },
      { docName: 'birth_certificate', mandatory: true, description: 'Birth certificate' },
    ],
    workflowSteps: [
      {
        stepName: 'Document Verification',
        department: 'Revenue Department',
        order: 1,
        estimatedDays: 3,
        autoApprove: false,
      },
      {
        stepName: 'Residence Verification',
        department: 'Tehsildar Office',
        order: 2,
        estimatedDays: 7,
        autoApprove: false,
      },
      {
        stepName: 'Certificate Approval',
        department: 'Revenue Department',
        order: 3,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 50, currency: 'INR' },
    timeline: { estimatedDays: 12, maxDays: 21 },
    isActive: true,
  },
  {
    name: 'Caste Certificate',
    serviceType: 'certificate',
    department: 'Revenue Department',
    description: 'Certificate for availing caste-based reservations and benefits in education and employment.',
    requiredDocuments: [
      { docName: 'aadhaar_card', mandatory: true, description: 'Aadhaar card' },
      { docName: 'identity_proof', mandatory: true, description: 'Valid government ID' },
      { docName: 'address_proof', mandatory: true, description: 'Residential address proof' },
    ],
    workflowSteps: [
      {
        stepName: 'Application Review',
        department: 'Revenue Department',
        order: 1,
        estimatedDays: 2,
        autoApprove: false,
      },
      {
        stepName: 'Caste Verification',
        department: 'Tehsildar Office',
        order: 2,
        estimatedDays: 10,
        autoApprove: false,
      },
      {
        stepName: 'Certificate Issuance',
        department: 'Revenue Department',
        order: 3,
        estimatedDays: 2,
        autoApprove: false,
      },
    ],
    fees: { amount: 0, currency: 'INR' },
    timeline: { estimatedDays: 14, maxDays: 30 },
    isActive: true,
  },
];

async function seedServices() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-governance';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing services (optional - comment out if you want to keep existing data)
    // await Service.deleteMany({});
    // console.log('🗑️  Cleared existing services');

    // Check if services already exist - add new ones without duplicates
    const existingCount = await Service.countDocuments();
    console.log(`ℹ️  Found ${existingCount} existing services in database`);
    
    // Filter out services that already exist (by name)
    const existingNames = await Service.find({}, 'name').then(services => 
      services.map(s => s.name)
    );
    
    const newServices = sampleServices.filter(service => 
      !existingNames.includes(service.name)
    );
    
    if (newServices.length === 0) {
      console.log('✅ All sample services already exist in the database');
      await mongoose.disconnect();
      return;
    }

    // Insert new services one by one to trigger pre-save hooks
    const insertedServices = [];
    for (const serviceData of newServices) {
      const service = new Service(serviceData);
      await service.save();
      insertedServices.push(service);
    }
    console.log(`✅ Successfully added ${insertedServices.length} new services:`);
    
    // Group by serviceType and log
    const byType = insertedServices.reduce((acc: any, service: any) => {
      acc[service.serviceType] = (acc[service.serviceType] || 0) + 1;
      return acc;
    }, {});
    
    Object.entries(byType).forEach(([type, count]) => {
      console.log(`   - ${type}: ${count} services`);
    });

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    console.log('\n🎉 Service seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding services:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the seed function
seedServices();
