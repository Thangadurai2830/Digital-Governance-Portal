# User Acceptance Testing (UAT) Scenarios

## Overview

This document outlines comprehensive test scenarios for User Acceptance Testing (UAT) across all user roles in the Digital Governance Portal.

---

## 🧪 Test Scenarios by User Role

### 1. Citizen User Scenarios

#### TC-CIT-001: User Registration
**Objective:** Verify new citizen can register successfully

**Steps:**
1. Navigate to registration page
2. Enter valid citizen ID (CIT-XXXX)
3. Enter valid Aadhaar number (12 digits)
4. Enter email address
5. Enter strong password (min 8 chars, uppercase, lowercase, number, special char)
6. Enter profile details (name, DOB, gender, phone, address)
7. Request OTP
8. Enter OTP received via email
9. Submit registration

**Expected Result:**
- OTP sent successfully
- Registration successful
- User redirected to login page
- Welcome email received

**Acceptance Criteria:**
- ✅ Registration form validates all inputs
- ✅ OTP sent within 30 seconds
- ✅ OTP expires after 10 minutes
- ✅ User can login after registration

---

#### TC-CIT-002: User Login
**Objective:** Verify citizen can login with credentials

**Steps:**
1. Navigate to login page
2. Enter registered email
3. Enter password
4. Click login

**Expected Result:**
- Login successful
- Redirected to dashboard
- JWT tokens stored
- Last login time updated

**Acceptance Criteria:**
- ✅ Invalid credentials show error
- ✅ Account lockout after 5 failed attempts
- ✅ Session persists across page refreshes
- ✅ Logout clears session

---

#### TC-CIT-003: Browse Services Catalog
**Objective:** Verify citizen can browse and search services

**Steps:**
1. Navigate to services catalog
2. View all services
3. Filter by department
4. Search by service name
5. View service details

**Expected Result:**
- All active services displayed
- Filters work correctly
- Search returns relevant results
- Service details page loads

**Acceptance Criteria:**
- ✅ Services load within 2 seconds
- ✅ Filters apply correctly
- ✅ Search is case-insensitive
- ✅ Service details show requirements

---

#### TC-CIT-004: Create Application
**Objective:** Verify citizen can create new application

**Steps:**
1. Select a service
2. Click "Apply Now"
3. Fill application form
4. Upload required documents
5. Review application
6. Save as draft

**Expected Result:**
- Application form loads
- Documents upload successfully
- Draft saved automatically
- Can resume later

**Acceptance Criteria:**
- ✅ Form validates inputs
- ✅ File upload accepts PDF/images
- ✅ Draft auto-saves every 30 seconds
- ✅ Can edit draft before submission

---

#### TC-CIT-005: Submit Application
**Objective:** Verify citizen can submit application for processing

**Steps:**
1. Open draft application
2. Verify all required documents attached
3. Review all information
4. Click "Submit Application"
5. Confirm submission

**Expected Result:**
- Application status changes to "submitted"
- Application ID generated
- Confirmation message displayed
- Email notification sent

**Acceptance Criteria:**
- ✅ Cannot submit without required documents
- ✅ Application ID format: APP-YYYY-MM-XXXX
- ✅ Submission timestamp recorded
- ✅ Workflow initiated automatically

---

#### TC-CIT-006: Track Application Status
**Objective:** Verify citizen can track application progress

**Steps:**
1. Navigate to dashboard
2. Click on application
3. View status timeline
4. Check current department
5. View estimated completion time

**Expected Result:**
- Application status displayed
- Visual timeline shows progress
- Current step highlighted
- Estimated completion date shown

**Acceptance Criteria:**
- ✅ Status updates in real-time
- ✅ Timeline shows all completed steps
- ✅ Department handoffs visible
- ✅ SLA tracking accurate

---

#### TC-CIT-007: Make Payment
**Objective:** Verify citizen can pay application fees

**Steps:**
1. Open submitted application
2. Click "Pay Fees"
3. Select payment method (UPI/Card/NetBanking)
4. Complete payment
5. Download receipt

**Expected Result:**
- Payment gateway opens
- Payment processed successfully
- Payment status updated
- Receipt generated

**Acceptance Criteria:**
- ✅ Multiple payment options available
- ✅ Payment secure (HTTPS)
- ✅ Receipt downloadable
- ✅ Payment status reflects immediately

---

#### TC-CIT-008: Upload Documents
**Objective:** Verify citizen can upload and manage documents

**Steps:**
1. Navigate to "My Documents"
2. Click "Upload Document"
3. Select document type
4. Upload file (PDF/image)
5. Enter issuer information
6. Submit for verification

**Expected Result:**
- Document uploaded successfully
- Document ID generated
- Verification status: Pending
- Document appears in list

**Acceptance Criteria:**
- ✅ File size limit enforced (5MB)
- ✅ File type validation (PDF/images)
- ✅ Document preview available
- ✅ Can delete unverified documents

---

#### TC-CIT-009: View Profile
**Objective:** Verify citizen can view and update profile

**Steps:**
1. Navigate to profile page
2. View personal information
3. Update phone number
4. Update address
5. Save changes

**Expected Result:**
- Profile information displayed
- Updates saved successfully
- Changes reflected immediately
- Audit log created

**Acceptance Criteria:**
- ✅ All profile fields editable
- ✅ Validation on updates
- ✅ Changes require confirmation
- ✅ Profile completeness meter updates

---

#### TC-CIT-010: Receive Notifications
**Objective:** Verify citizen receives application updates

**Steps:**
1. Submit application
2. Wait for status change
3. Check email inbox
4. Check SMS (if configured)
5. Check notification bell

**Expected Result:**
- Email notification received
- SMS notification received (if enabled)
- Notification appears in bell
- Notification marked as read

**Acceptance Criteria:**
- ✅ Notifications sent within 5 minutes
- ✅ Email contains application details
- ✅ Notification bell shows unread count
- ✅ Can mark notifications as read

---

### 2. Department Officer Scenarios

#### TC-DEPT-001: Login as Officer
**Objective:** Verify department officer can login

**Steps:**
1. Navigate to login page
2. Enter officer email
3. Enter password
4. Click login

**Expected Result:**
- Login successful
- Redirected to officer dashboard
- Role-based permissions active
- Can access assigned applications

**Acceptance Criteria:**
- ✅ Officer role verified
- ✅ Dashboard shows assigned applications
- ✅ Cannot access other departments' applications
- ✅ Logout works correctly

---

#### TC-DEPT-002: Review Application
**Objective:** Verify officer can review assigned applications

**Steps:**
1. Navigate to assigned applications
2. Open application details
3. Review documents
4. Verify information
5. Add comments

**Expected Result:**
- Application details displayed
- Documents viewable
- Can add review comments
- Status can be updated

**Acceptance Criteria:**
- ✅ All application data visible
- ✅ Documents downloadable
- ✅ Comments saved
- ✅ Status updates tracked

---

#### TC-DEPT-003: Approve Application
**Objective:** Verify officer can approve application

**Steps:**
1. Review application
2. Verify all requirements met
3. Click "Approve"
4. Add approval comments
5. Confirm approval

**Expected Result:**
- Application status: Approved
- Approval timestamp recorded
- Notification sent to citizen
- Next workflow step initiated

**Acceptance Criteria:**
- ✅ Approval requires verification
- ✅ Comments mandatory
- ✅ Audit trail created
- ✅ Citizen notified

---

#### TC-DEPT-004: Reject Application
**Objective:** Verify officer can reject application with reason

**Steps:**
1. Review application
2. Identify issues
3. Click "Reject"
4. Enter rejection reason
5. Confirm rejection

**Expected Result:**
- Application status: Rejected
- Rejection reason recorded
- Notification sent to citizen
- Application cannot be resubmitted

**Acceptance Criteria:**
- ✅ Rejection reason required
- ✅ Reason visible to citizen
- ✅ Audit trail created
- ✅ Citizen can create new application

---

#### TC-DEPT-005: Request Additional Documents
**Objective:** Verify officer can request more documents

**Steps:**
1. Review application
2. Identify missing information
3. Click "Request Documents"
4. Specify required documents
5. Send request

**Expected Result:**
- Request sent to citizen
- Application status: In Review
- Citizen notified
- Can track document request

**Acceptance Criteria:**
- ✅ Request clearly specifies requirements
- ✅ Citizen receives notification
- ✅ Application remains in review
- ✅ Can track request status

---

### 3. Admin User Scenarios

#### TC-ADMIN-001: Manage Services
**Objective:** Verify admin can create/edit services

**Steps:**
1. Navigate to admin panel
2. Click "Manage Services"
3. Create new service
4. Define workflow steps
5. Set fees and timeline
6. Activate service

**Expected Result:**
- Service created successfully
- Service ID generated
- Service appears in catalog
- Citizens can apply

**Acceptance Criteria:**
- ✅ All service fields validated
- ✅ Workflow steps configurable
- ✅ Fees and timeline set
- ✅ Service activation works

---

#### TC-ADMIN-002: Manage Users
**Objective:** Verify admin can manage user accounts

**Steps:**
1. Navigate to user management
2. Search for user
3. View user details
4. Activate/deactivate account
5. Reset password

**Expected Result:**
- User list displayed
- User details accessible
- Account status updated
- Password reset email sent

**Acceptance Criteria:**
- ✅ Search works correctly
- ✅ User details complete
- ✅ Account status changes
- ✅ Password reset secure

---

#### TC-ADMIN-003: View Analytics
**Objective:** Verify admin can view system analytics

**Steps:**
1. Navigate to analytics dashboard
2. View application statistics
3. View user statistics
4. View department performance
5. Export reports

**Expected Result:**
- Analytics dashboard loads
- Statistics displayed
- Charts and graphs visible
- Reports exportable

**Acceptance Criteria:**
- ✅ Data accurate
- ✅ Charts render correctly
- ✅ Filters work
- ✅ Reports downloadable

---

#### TC-ADMIN-004: Configure System Settings
**Objective:** Verify admin can configure system

**Steps:**
1. Navigate to settings
2. Update system parameters
3. Configure notifications
4. Set SLA thresholds
5. Save settings

**Expected Result:**
- Settings saved
- Changes applied
- System updated
- Audit log created

**Acceptance Criteria:**
- ✅ Settings validated
- ✅ Changes persist
- ✅ System reflects changes
- ✅ Audit trail maintained

---

### 4. System Integration Scenarios

#### TC-SYS-001: OTP Service
**Objective:** Verify OTP generation and delivery

**Steps:**
1. Request OTP for registration
2. Check email
3. Verify OTP format
4. Enter OTP
5. Verify expiration

**Expected Result:**
- OTP generated (6 digits)
- Email received within 30 seconds
- OTP valid for 10 minutes
- OTP expires after use

**Acceptance Criteria:**
- ✅ OTP format correct
- ✅ Email delivery reliable
- ✅ OTP expires correctly
- ✅ Cannot reuse OTP

---

#### TC-SYS-002: Payment Gateway Integration
**Objective:** Verify payment processing

**Steps:**
1. Initiate payment
2. Redirect to payment gateway
3. Complete payment
4. Verify callback
5. Check payment status

**Expected Result:**
- Payment gateway accessible
- Payment processed
- Callback received
- Status updated

**Acceptance Criteria:**
- ✅ Gateway integration works
- ✅ Payment secure
- ✅ Callback reliable
- ✅ Status accurate

---

#### TC-SYS-003: Document Verification
**Objective:** Verify document verification process

**Steps:**
1. Upload document
2. Submit for verification
3. System processes document
4. OCR extraction
5. Verification result

**Expected Result:**
- Document processed
- OCR data extracted
- Verification status updated
- Results accurate

**Acceptance Criteria:**
- ✅ OCR works correctly
- ✅ Verification accurate
- ✅ Status updates
- ✅ Results stored

---

## 📋 UAT Test Execution Plan

### Phase 1: Internal Testing (Week 1)
- **Duration:** 5 days
- **Testers:** Development team
- **Focus:** Core functionality
- **Scenarios:** TC-CIT-001 to TC-CIT-005

### Phase 2: Beta Testing (Week 2)
- **Duration:** 7 days
- **Testers:** Selected citizens (50 users)
- **Focus:** User experience
- **Scenarios:** All citizen scenarios

### Phase 3: Department Testing (Week 3)
- **Duration:** 5 days
- **Testers:** Department officers
- **Focus:** Workflow and approval
- **Scenarios:** TC-DEPT-001 to TC-DEPT-005

### Phase 4: Admin Testing (Week 4)
- **Duration:** 3 days
- **Testers:** System administrators
- **Focus:** Management features
- **Scenarios:** TC-ADMIN-001 to TC-ADMIN-004

### Phase 5: Integration Testing (Week 4)
- **Duration:** 2 days
- **Testers:** Technical team
- **Focus:** System integrations
- **Scenarios:** TC-SYS-001 to TC-SYS-003

---

## 📊 Test Results Template

| Test ID | Scenario | Status | Tester | Date | Notes |
|---------|----------|--------|--------|------|-------|
| TC-CIT-001 | User Registration | ✅ Pass | John Doe | 2026-01-20 | - |
| TC-CIT-002 | User Login | ✅ Pass | Jane Smith | 2026-01-20 | - |
| ... | ... | ... | ... | ... | ... |

---

## 🐛 Bug Reporting Template

**Bug ID:** BUG-001
**Severity:** Critical/High/Medium/Low
**Test Case:** TC-CIT-001
**Description:** [Detailed description]
**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Result:** [What should happen]
**Actual Result:** [What actually happened]
**Screenshots:** [If applicable]
**Environment:** Production/Staging/Development
**Reporter:** [Name]
**Date:** [Date]

---

## ✅ UAT Sign-off

**Test Completion Date:** _______________

**Sign-off by:**

- **Citizen Representative:** _______________ Date: _______
- **Department Officer:** _______________ Date: _______
- **System Administrator:** _______________ Date: _______
- **Project Manager:** _______________ Date: _______

**Overall Status:** ✅ Approved / ❌ Rejected

**Comments:**
_______________________________________________
_______________________________________________

---

*Last Updated: January 17, 2026*

