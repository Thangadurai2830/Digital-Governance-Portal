# Database Models

This directory contains all MongoDB schemas for the Digital Governance Portal.

## Models Overview

### 1. User Model (`User.ts`)

Represents citizens/users of the system.

**Key Fields:**
- `citizenId` (unique) - Unique citizen identifier
- `aadhaarNumber` (unique) - 12-digit Aadhaar/SSN number
- `profile` - Personal details (name, DOB, gender, email, phone, address)
- `verifiedDocuments[]` - Array of verified document references
- `permissions[]` - Array of granted permissions/licenses

**Methods:**
- `hasActivePermission(serviceId)` - Check if user has active permission
- `addVerifiedDocument(docId, verifiedBy)` - Add verified document

**Indexes:**
- `citizenId`, `aadhaarNumber`, `profile.email`, `profile.phone`

---

### 2. Application Model (`Application.ts`)

Represents license/permit/registration applications.

**Key Fields:**
- `applicationId` (auto-generated) - Format: `APP-YYYY-MM-XXXX`
- `serviceType` - Type: `license`, `permit`, or `registration`
- `status` - Status: `draft`, `submitted`, `in-review`, `approved`, `rejected`
- `applicantId` - Reference to User
- `serviceId` - Reference to Service
- `documents[]` - Array of document IDs
- `workflowHistory[]` - Array of workflow steps with status
- `paymentDetails` - Payment information

**Auto-Generated:**
- `applicationId` is automatically generated on save: `APP-YYYY-MM-XXXX`

**Methods:**
- `updateWorkflowStep(stepName, updates)` - Update workflow step status
- `approve()` - Approve the application
- `reject(reason)` - Reject the application
- `submit()` - Submit the application from draft

**Indexes:**
- `applicationId`, `applicantId`, `serviceId`, `status`, `serviceType`, `createdAt`, `submittedAt`

---

### 3. Document Model (`Document.ts`)

Represents uploaded and verified documents.

**Key Fields:**
- `docId` (unique, auto-generated) - Format: `DOC-YYYYMMDD-XXXX`
- `name` - Document type (birth_certificate, pan_card, aadhaar_card, etc.)
- `type` - File type: `pdf` or `image`
- `verified` - Boolean verification status
- `verificationDate` - Date when verified
- `issuer` - Government department that issued/verified
- `uploadedBy` - Reference to User
- `fileUrl` - Storage URL
- `fileSize` - File size in bytes
- `mimeType` - MIME type

**Auto-Generated:**
- `docId` is automatically generated on save: `DOC-YYYYMMDD-XXXX`

**Methods:**
- `verify(issuer)` - Mark document as verified
- `unverify()` - Mark document as unverified

**Virtuals:**
- `fileExtension` - Get file extension
- `formattedFileSize` - Get human-readable file size

**Indexes:**
- `docId`, `uploadedBy`, `verified`, `name`, `issuer`, `createdAt`

---

### 4. Service Model (`Service.ts`)

Represents available government services (licenses, permits, registrations).

**Key Fields:**
- `serviceId` (unique, auto-generated) - Format: `SRV-XXXXXX`
- `name` - Service name (e.g., "Building Permit", "Trade License")
- `department` - Government department (e.g., "Municipal", "Fire")
- `description` - Service description
- `requiredDocuments[]` - Array of required documents with mandatory flag
- `workflowSteps[]` - Array of workflow steps with order and estimated days
- `fees` - Fee structure (amount, currency)
- `timeline` - Processing timeline (estimatedDays, maxDays)
- `isActive` - Whether service is currently active

**Auto-Generated:**
- `serviceId` is automatically generated on save: `SRV-XXXXXX`
- Workflow steps are automatically sorted by order

**Methods:**
- `getMandatoryDocuments()` - Get list of mandatory documents
- `getOptionalDocuments()` - Get list of optional documents
- `requiresDocument(docName)` - Check if service requires a document
- `getNextWorkflowStep(completedSteps)` - Get next workflow step
- `getTotalEstimatedDays()` - Calculate total estimated processing days

**Static Methods:**
- `findActive()` - Find all active services
- `findByDepartment(department)` - Find services by department

**Indexes:**
- `serviceId`, `name`, `department`, `isActive`
- Text search index on `name` and `description`

---

## Usage Examples

### Importing Models

```typescript
import { User, Application, Document, Service } from './models';
```

### Creating a User

```typescript
const user = new User({
  citizenId: 'CIT-001',
  aadhaarNumber: '123456789012',
  profile: {
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: new Date('1990-01-01'),
    gender: 'male',
    email: 'john.doe@example.com',
    phone: '9876543210',
    address: {
      street: '123 Main St',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
    },
  },
});

await user.save();
```

### Creating an Application

```typescript
const application = new Application({
  serviceType: 'license',
  applicantId: user._id.toString(),
  serviceId: service._id.toString(),
  paymentDetails: {
    amount: 1000,
    paymentStatus: 'pending',
  },
});

await application.submit();
```

### Creating a Document

```typescript
const document = new Document({
  name: 'pan_card',
  type: 'pdf',
  issuer: 'Income Tax Department',
  uploadedBy: user._id.toString(),
  fileUrl: 'https://storage.example.com/docs/pan.pdf',
  fileSize: 102400,
  mimeType: 'application/pdf',
});

await document.save();
await document.verify('Income Tax Department');
```

### Creating a Service

```typescript
const service = new Service({
  name: 'Building Permit',
  department: 'Municipal Corporation',
  description: 'Permission to construct a building',
  requiredDocuments: [
    { docName: 'aadhaar_card', mandatory: true },
    { docName: 'address_proof', mandatory: true },
    { docName: 'pan_card', mandatory: false },
  ],
  workflowSteps: [
    {
      stepName: 'Initial Review',
      department: 'Municipal Corporation',
      order: 1,
      estimatedDays: 3,
    },
    {
      stepName: 'Technical Review',
      department: 'Engineering Department',
      order: 2,
      estimatedDays: 5,
    },
  ],
  fees: {
    amount: 5000,
    currency: 'INR',
  },
  timeline: {
    estimatedDays: 8,
    maxDays: 15,
  },
});

await service.save();
```

---

## Relationships

```
User (1) ──< (N) Application
User (1) ──< (N) Document
Service (1) ──< (N) Application
Application (N) ──> (N) Document
```

---

## Validation Rules

### User
- Aadhaar number must be exactly 12 digits
- Email must be valid format
- All profile fields are required

### Application
- Application ID is auto-generated
- Status transitions are validated
- Payment details are required

### Document
- Document ID is auto-generated
- File size must be non-negative
- MIME type must be valid

### Service
- At least one workflow step is required
- Max days must be >= estimated days
- Workflow steps are sorted by order

---

## Indexes

All models have appropriate indexes for:
- Primary keys (unique identifiers)
- Foreign keys (references)
- Frequently queried fields
- Text search (where applicable)
- Date fields for sorting

---

## Best Practices

1. **Always use TypeScript types** - Import types from `../types/models`
2. **Use model methods** - Prefer built-in methods over manual updates
3. **Handle errors** - Wrap database operations in try-catch blocks
4. **Use indexes** - Query on indexed fields for better performance
5. **Validate data** - Use Mongoose validators and custom validators
6. **Populate references** - Use `.populate()` for related documents

---

## Migration Notes

When updating schemas:
1. Update TypeScript interfaces in `../types/models.ts`
2. Update Mongoose schemas
3. Create migration scripts if needed
4. Update this documentation

---

## Testing

Models should be tested with:
- Unit tests for schema validation
- Unit tests for model methods
- Integration tests for relationships
- Performance tests for indexes

