import mongoose from 'mongoose';
import Service from '../models/Service';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

async function migrateServiceTypes() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-governance';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find all services without serviceType
    const servicesWithoutType = await Service.find({
      $or: [
        { serviceType: { $exists: false } },
        { serviceType: null },
        { serviceType: 'other' }
      ]
    });

    console.log(`\n📊 Found ${servicesWithoutType.length} services to migrate`);

    if (servicesWithoutType.length === 0) {
      console.log('✅ All services already have serviceType defined!');
      await mongoose.disconnect();
      return;
    }

    let updated = 0;

    for (const service of servicesWithoutType) {
      const name = service.name.toLowerCase();
      let serviceType: 'license' | 'permit' | 'registration' | 'certificate' | 'other' = 'other';

      // Determine serviceType based on name
      if (name.includes('license') || name.includes('licence')) {
        serviceType = 'license';
      } else if (name.includes('permit') || name.includes('permission')) {
        serviceType = 'permit';
      } else if (name.includes('registration') || name.includes('register')) {
        serviceType = 'registration';
      } else if (name.includes('certificate') || name.includes('certify')) {
        serviceType = 'certificate';
      }

      // Update the service
      await Service.findByIdAndUpdate(service._id, { serviceType });
      console.log(`   ✓ ${service.name} → ${serviceType}`);
      updated++;
    }

    console.log(`\n✅ Successfully updated ${updated} services`);

    // Show count by type
    const counts = await Service.aggregate([
      { $group: { _id: '$serviceType', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📈 Services by type:');
    counts.forEach((item: any) => {
      console.log(`   - ${item._id}: ${item.count}`);
    });

    await mongoose.disconnect();
    console.log('\n✅ Migration completed successfully!');
  } catch (error) {
    console.error('❌ Error migrating service types:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the migration
migrateServiceTypes();

