# API-Frontend Integration - Complete

## ✅ Implementation Complete

Complete API-Frontend integration with enhanced Axios interceptors, React Query state management, custom hooks, and full backend connectivity.

---

## 🔧 Enhanced Axios Interceptors

### File: `src/services/apiClient.ts`

**Features:**
- ✅ Automatic token injection
- ✅ Error handling with consistent error format
- ✅ Request/Response logging (development only)
- ✅ Retry logic for failed requests (3 retries with exponential backoff)
- ✅ Token refresh on 401 errors
- ✅ Request queueing during token refresh

**Retry Conditions:**
- Network errors
- 5xx server errors
- Timeout errors
- Connection aborted

**Token Management:**
- Automatic token injection in Authorization header
- Token refresh on 401 errors
- Queue management during refresh
- Automatic logout on refresh failure

---

## 📊 State Management

### React Query Setup

**File:** `src/providers/QueryProvider.tsx`

**Configuration:**
- Stale time: 5 minutes
- Cache time: 10 minutes
- Refetch on window focus: Disabled
- Retry: 1 attempt
- Global error handling

**Usage:**
```tsx
import { QueryProvider } from './providers/QueryProvider';

<QueryProvider>
  <App />
</QueryProvider>
```

### Context API

**Existing:** `AuthContext` for authentication state
- User information
- Authentication status
- Login/logout functions

---

## 🎣 Custom Hooks

### 1. useApplications

**File:** `src/hooks/useApplications.ts`

**Hooks:**
- `useApplications(status?, serviceType?)` - Get user's applications
- `useApplication(applicationId)` - Get single application
- `useApplicationStatus(applicationId)` - Get application status (auto-refresh 30s)
- `useCreateApplication()` - Create new application
- `useSubmitApplication()` - Submit application
- `useAttachDocuments()` - Attach documents to application
- `useInitiatePayment()` - Initiate payment

**Usage:**
```tsx
import { useApplications, useCreateApplication } from '../hooks/useApplications';

function MyComponent() {
  const { data, isLoading, error } = useApplications('submitted');
  const createApp = useCreateApplication();

  const handleCreate = async () => {
    await createApp.mutateAsync({ serviceId: 'SRV-001' });
  };
}
```

### 2. useServices

**File:** `src/hooks/useServices.ts`

**Hooks:**
- `useServices()` - Get all services
- `useService(serviceId)` - Get service details
- `useApplicationForm(serviceId)` - Get application form schema

**Usage:**
```tsx
import { useServices, useService } from '../hooks/useServices';

function ServicesPage() {
  const { data, isLoading } = useServices();
  const services = data?.services || [];
}
```

### 3. useDocuments

**File:** `src/hooks/useDocuments.ts`

**Hooks:**
- `useDocuments()` - Get user's documents
- `useUploadDocument()` - Upload document
- `useDeleteDocument()` - Delete document
- `useVerifyDocument()` - Initiate document verification
- `useExtractOCRData()` - Extract OCR data
- `useFormTemplates(serviceId?)` - Get form templates

**Usage:**
```tsx
import { useDocuments, useUploadDocument } from '../hooks/useDocuments';

function DocumentsPage() {
  const { data } = useDocuments();
  const uploadDoc = useUploadDocument();

  const handleUpload = async (file: File) => {
    await uploadDoc.mutateAsync({ file, name: 'aadhaar_card', issuer: 'UIDAI' });
  };
}
```

### 4. usePayments

**File:** `src/hooks/usePayments.ts`

**Hooks:**
- `usePaymentOptions()` - Get available payment methods
- `usePaymentStatus(paymentId)` - Get payment status (auto-refresh 5s)
- `useInitiatePayment()` - Initiate payment
- `useVerifyPayment()` - Verify payment
- `usePaymentHistory(applicationId?)` - Get payment history
- `useDownloadReceipt()` - Download payment receipt

**Usage:**
```tsx
import { usePaymentStatus, useInitiatePayment } from '../hooks/usePayments';

function PaymentPage() {
  const { data } = usePaymentStatus(paymentId);
  const initiatePayment = useInitiatePayment();
}
```

### 5. useDraft

**File:** `src/hooks/useDraft.ts`

**Features:**
- Auto-save with debounce (2 seconds)
- Load draft on mount
- Clear draft after submission
- Draft timestamp tracking

**Usage:**
```tsx
import { useDraft } from '../hooks/useDraft';

function ApplicationForm() {
  const { draft, saveDraft, clearDraft, autoSave, hasDraft } = useDraft(serviceId);

  // Auto-save on form change
  useEffect(() => {
    autoSave(formData, documents.length);
  }, [formData, documents]);
}
```

### 6. useWorkflow

**File:** `src/hooks/useWorkflow.ts`

**Hooks:**
- `useSLAStatus(applicationId)` - Get SLA status (auto-refresh 30s)
- `useAuditTrail(applicationId)` - Get audit trail

---

## 🔄 Updated Services

All services now use `apiClient` instead of the old `api` instance:

- ✅ `authService.ts` - Updated to use apiClient
- ✅ `userService.ts` - Updated to use apiClient
- ✅ `applicationService.ts` - Updated to use apiClient
- ✅ `serviceService.ts` - Updated to use apiClient
- ✅ `documentService.ts` - Updated to use apiClient
- ✅ `workflowService.ts` - Updated to use apiClient
- ✅ `paymentService.ts` - Updated to use apiClient

---

## 📄 Updated Pages

### Dashboard
- ✅ Uses `useApplications()` hook
- ✅ React Query for data fetching
- ✅ Automatic cache invalidation
- ✅ Loading and error states

### Services Catalog
- ✅ Uses `useServices()` hook
- ✅ Real-time filtering
- ✅ Cached service data

### Application Form
- ✅ Uses `useService()` and `useApplicationForm()` hooks
- ✅ Uses `useCreateApplication()` and `useSubmitApplication()` mutations
- ✅ Uses `useDraft()` for auto-save
- ✅ Uses `useDocuments()` for document management

### Application Tracking
- ✅ Uses `useApplication()` and `useApplicationStatus()` hooks
- ✅ Uses `useSLAStatus()` for SLA tracking
- ✅ Auto-refresh every 30 seconds
- ✅ Real-time status updates

---

## 🔐 Token Management

### Automatic Token Injection
All requests automatically include the access token in the Authorization header.

### Token Refresh Flow
1. Request fails with 401
2. Check for refresh token
3. Call refresh endpoint
4. Update tokens
5. Retry original request
6. Queue other requests during refresh

### Token Storage
- Access token: `localStorage.accessToken`
- Refresh token: `localStorage.refreshToken`
- Token expiry: `localStorage.tokenExpiry`

---

## 📝 Request/Response Logging

**Development Mode Only:**
- Request method, URL, params, data
- Response status, data
- Error details with status codes

**Production:**
- Logging disabled for performance
- Only errors logged to console

---

## 🔄 Retry Logic

**Configuration:**
- Max retries: 3
- Retry delay: Exponential backoff
- Retry conditions:
  - Network errors
  - 5xx server errors
  - Timeout errors

**Example:**
```
Request fails → Wait 1s → Retry 1
Retry 1 fails → Wait 2s → Retry 2
Retry 2 fails → Wait 4s → Retry 3
Retry 3 fails → Return error
```

---

## 💾 Local Storage

### Draft Management
- Key format: `draft_{serviceId}`
- Stores: Form data, document count, timestamp
- Auto-save: Every 2 seconds (debounced)
- Auto-load: On component mount

### Token Storage
- Secure token storage
- Automatic expiry checking
- Clear on logout

---

## 🎯 React Query Features

### Caching
- Automatic caching of query results
- Cache invalidation on mutations
- Stale-while-revalidate pattern

### Background Refetching
- Application status: Every 30 seconds
- Payment status: Every 5 seconds
- SLA status: Every 30 seconds

### Optimistic Updates
- Mutations update cache immediately
- Rollback on error
- Automatic refetch on success

---

## ✅ Integration Checklist

- [x] Enhanced Axios interceptors
- [x] Automatic token injection
- [x] Error handling
- [x] Request/Response logging
- [x] Retry logic
- [x] React Query setup
- [x] Context API for auth
- [x] Custom hooks created
- [x] All services updated
- [x] All pages connected
- [x] Local storage for drafts
- [x] Auto-save functionality
- [x] Cache invalidation
- [x] Background refetching

---

## 🚀 Usage Examples

### Fetching Data
```tsx
import { useApplications } from '../hooks/useApplications';

function ApplicationsList() {
  const { data, isLoading, error } = useApplications('submitted');

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>{data?.applications.map(app => ...)}</div>;
}
```

### Mutations
```tsx
import { useCreateApplication } from '../hooks/useApplications';

function CreateApp() {
  const createApp = useCreateApplication();

  const handleSubmit = async () => {
    try {
      const result = await createApp.mutateAsync({ serviceId: 'SRV-001' });
      // Success - cache automatically updated
    } catch (error) {
      // Error handling
    }
  };
}
```

### Auto-save Draft
```tsx
import { useDraft } from '../hooks/useDraft';

function Form() {
  const { draft, autoSave } = useDraft(serviceId);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    autoSave(formData, documents.length);
  }, [formData]);
}
```

---

## 🎉 Integration Complete!

All API-Frontend integration features are fully implemented and connected.

**Status:** ✅ Complete
**Services:** ✅ All updated
**Hooks:** ✅ All created
**Pages:** ✅ All connected
**State Management:** ✅ React Query + Context API
**Error Handling:** ✅ Comprehensive
**Retry Logic:** ✅ Implemented
**Token Management:** ✅ Automatic

---

*Last Updated: January 17, 2026*
*Status: Complete ✅*

