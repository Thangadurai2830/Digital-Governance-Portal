import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'mr' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

// Translation files
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'header.digitalGovernance': 'Digital Governance Portal',
    'header.governmentOfIndia': 'Government of India',
    'header.dashboard': 'Dashboard',
    'header.applications': 'Applications',
    'header.login': 'Login',
    'header.logout': 'Logout',
    
    // Landing Page
    'landing.hero.title': 'Digital Governance Portal',
    'landing.hero.subtitle': 'Empowering citizens with seamless access to government services. Apply for licenses, permits, and registrations online with complete transparency and security.',
    'landing.hero.badge': 'Government of India Initiative',
    'landing.hero.searchPlaceholder': 'Search for services (e.g., Building Permit, Trade License...)',
    'landing.hero.searchButton': 'Search',
    
    // About Section
    'landing.about.badge': 'ABOUT US',
    'landing.about.title': 'About Digital Governance Portal',
    'landing.about.description': 'A comprehensive digital platform designed to transform citizen-government interactions. Our mission is to make government services accessible, transparent, and efficient for all citizens.',
    'landing.about.benefit1.title': '100% Digital',
    'landing.about.benefit1.desc': 'All services are available online, anytime, anywhere. No physical visits required.',
    'landing.about.benefit2.title': 'Secure & Verified',
    'landing.about.benefit2.desc': 'Robust security measures to protect your data and transactions.',
    'landing.about.benefit3.title': 'Transparent Tracking',
    'landing.about.benefit3.desc': 'Real-time status updates and audit-based monitoring for all services.',
    'landing.about.benefit4.title': '24/7 Availability',
    'landing.about.benefit4.desc': 'Access government services around the clock, without any downtime.',
    'landing.about.commitment.title': 'Our Commitment',
    'landing.about.commitment.text': 'We are committed to providing secure, efficient, and citizen-centric digital governance services. Every feature is designed with transparency, accountability, and ease of use in mind, ensuring that government services are accessible to all citizens, regardless of their technical expertise.',
    
    // How It Works
    'landing.howItWorks.title': 'How It Works',
    'landing.howItWorks.subtitle': 'Simple, secure, and transparent process to access government services online',
    'landing.howItWorks.step1.title': 'Register & Login',
    'landing.howItWorks.step1.desc': 'Create your account with Aadhaar verification for secure access',
    'landing.howItWorks.step2.title': 'Select Service',
    'landing.howItWorks.step2.desc': 'Browse and choose from 150+ government services available online',
    'landing.howItWorks.step3.title': 'Fill Application',
    'landing.howItWorks.step3.desc': 'Complete the digital form and upload required documents securely',
    'landing.howItWorks.step4.title': 'Track & Receive',
    'landing.howItWorks.step4.desc': 'Monitor application status in real-time and receive approval digitally',
    
    // Stats
    'landing.stats.title': 'Our Impact',
    'landing.stats.subtitle': 'Transforming governance through digital innovation',
    
    // Services
    'landing.services.title': 'Popular Services',
    'landing.services.subtitle': 'Access the most commonly used government services with ease',
    'landing.services.viewAll': 'View All Services',
    
    // CTA
    'landing.cta.title': 'Ready to Get Started?',
    'landing.cta.description': 'Join thousands of citizens who have simplified their government service applications. Create your account today and experience seamless digital governance.',
    'landing.cta.createAccount': 'Create Account',
    'landing.cta.login': 'Login',
    
    // Login Page
    'login.title': 'Login',
    'login.subtitle': 'Welcome back to Digital Governance Portal',
    'login.email': 'Email Address',
    'login.emailPlaceholder': 'Enter your email',
    'login.password': 'Password',
    'login.passwordPlaceholder': 'Enter your password',
    'login.submit': 'Login',
    'login.submitting': 'Logging in...',
    'login.noAccount': "Don't have an account?",
    'login.registerHere': 'Register here',
    'login.error': 'Failed to login. Please check your credentials.',
    
    // Register Page
    'register.title': 'Register',
    'register.subtitle': 'Create your account for Digital Governance Portal',
    'register.personalInfo': 'Personal Information',
    'register.citizenId': 'Citizen ID',
    'register.aadhaarNumber': 'Aadhaar Number',
    'register.firstName': 'First Name',
    'register.lastName': 'Last Name',
    'register.dateOfBirth': 'Date of Birth',
    'register.gender': 'Gender',
    'register.male': 'Male',
    'register.female': 'Female',
    'register.other': 'Other',
    'register.contactInfo': 'Contact Information',
    'register.email': 'Email',
    'register.phone': 'Phone',
    'register.address': 'Address',
    'register.street': 'Street',
    'register.city': 'City',
    'register.state': 'State',
    'register.pincode': 'Pincode',
    'register.country': 'Country',
    'register.accountSecurity': 'Account Security',
    'register.password': 'Password',
    'register.confirmPassword': 'Confirm Password',
    'register.emailVerification': 'Email Verification',
    'register.enterOTP': 'Enter OTP',
    'register.otpSent': 'OTP has been sent to {email}. Please check your email and enter the OTP below.',
    'register.changeEmail': 'Change Email or Resend OTP',
    'register.sendOTP': 'Send OTP',
    'register.sendingOTP': 'Sending OTP...',
    'register.verifyRegister': 'Verify & Register',
    'register.registering': 'Registering...',
    'register.hasAccount': 'Already have an account?',
    'register.loginHere': 'Login here',
    'register.passwordMismatch': 'Passwords do not match',
    'register.passwordMinLength': 'Password must be at least 6 characters long',
    'register.aadhaarInvalid': 'Aadhaar number must be exactly 12 digits',
    'register.emailRequired': 'Email is required',
    'register.otpInvalid': 'Please enter a valid 6-digit OTP',
    'register.error': 'Failed to register. Please try again.',
    
    // Services Catalog
    'services.title': 'Services Catalog',
    'services.subtitle': 'Browse and apply for government services online',
    'services.searchPlaceholder': 'Search services...',
    'services.allDepartments': 'All Departments',
    'services.allTypes': 'All Types',
    'services.license': 'License',
    'services.permit': 'Permit',
    'services.registration': 'Registration',
    'services.mostPopular': 'Most Popular Services',
    'services.allServices': 'All Services',
    'services.showing': 'Showing {count} of {total} services',
    'services.noResults': 'No services found matching your criteria',
    'services.clearFilters': 'Clear Filters',
    'services.loading': 'Loading services...',
    
    // Dashboard
    'dashboard.welcome': 'Welcome back, {name}',
    'dashboard.quickActions': 'Quick Actions',
    'dashboard.applyService': 'Apply for Service',
    'dashboard.trackApplication': 'Track Application',
    'dashboard.viewDocuments': 'View Documents',
    'dashboard.recentApplications': 'Recent Applications',
    'dashboard.noApplications': 'No applications yet. Start by applying for a service.',
    'dashboard.profileCompleteness': 'Profile Completeness',
    'dashboard.completeProfile': 'Complete your profile to access all features',
    'dashboard.notifications': 'Notifications',
    'dashboard.noNotifications': 'No new notifications',
    'dashboard.viewAll': 'View All',
    
    // Application Form
    'applicationForm.title': 'Application Form',
    'applicationForm.step1': 'Form Details',
    'applicationForm.step2': 'Documents',
    'applicationForm.step3': 'Review & Submit',
    'applicationForm.required': 'Required',
    'applicationForm.optional': 'Optional',
    'applicationForm.uploadDocument': 'Upload Document',
    'applicationForm.removeDocument': 'Remove',
    'applicationForm.previewDocument': 'Preview',
    'applicationForm.maxSize': 'Max size: 5MB',
    'applicationForm.allowedTypes': 'Allowed: PDF, JPG, PNG',
    'applicationForm.saveDraft': 'Save Draft',
    'applicationForm.draftSaved': 'Draft saved successfully',
    'applicationForm.previous': 'Previous',
    'applicationForm.next': 'Next',
    'applicationForm.submit': 'Submit Application',
    'applicationForm.submitting': 'Submitting...',
    'applicationForm.reviewTitle': 'Review Your Application',
    'applicationForm.reviewDesc': 'Please review all information before submitting',
    'applicationForm.success': 'Application submitted successfully',
    'applicationForm.error': 'Failed to submit application. Please try again.',
    
    // Application Tracking
    'tracking.title': 'Application Tracking',
    'tracking.applicationId': 'Application ID',
    'tracking.status': 'Status',
    'tracking.submittedOn': 'Submitted On',
    'tracking.lastUpdated': 'Last Updated',
    'tracking.timeline': 'Application Timeline',
    'tracking.documents': 'Documents',
    'tracking.noDocuments': 'No documents uploaded',
    'tracking.download': 'Download',
    'tracking.view': 'View',
    'tracking.status.pending': 'Pending',
    'tracking.status.underReview': 'Under Review',
    'tracking.status.approved': 'Approved',
    'tracking.status.rejected': 'Rejected',
    'tracking.status.completed': 'Completed',
    
    // Unauthorized
    'unauthorized.title': 'Unauthorized Access',
    'unauthorized.message': 'You do not have permission to access this page.',
    'unauthorized.goHome': 'Go to Home',
    'unauthorized.goLogin': 'Go to Login',
  },
  hi: {
    // Header
    'header.digitalGovernance': 'डिजिटल गवर्नेंस पोर्टल',
    'header.governmentOfIndia': 'भारत सरकार',
    'header.dashboard': 'डैशबोर्ड',
    'header.applications': 'आवेदन',
    'header.login': 'लॉगिन',
    'header.logout': 'लॉगआउट',
    
    // Landing Page
    'landing.hero.title': 'डिजिटल गवर्नेंस पोर्टल',
    'landing.hero.subtitle': 'नागरिकों को सरकारी सेवाओं तक सहज पहुंच प्रदान करना। लाइसेंस, परमिट और पंजीकरण के लिए ऑनलाइन आवेदन करें, पूर्ण पारदर्शिता और सुरक्षा के साथ।',
    'landing.hero.badge': 'भारत सरकार की पहल',
    'landing.hero.searchPlaceholder': 'सेवाओं की खोज करें (जैसे, भवन परमिट, व्यापार लाइसेंस...)',
    'landing.hero.searchButton': 'खोजें',
    
    // About Section
    'landing.about.badge': 'हमारे बारे में',
    'landing.about.title': 'डिजिटल गवर्नेंस पोर्टल के बारे में',
    'landing.about.description': 'नागरिक-सरकार बातचीत को बदलने के लिए डिज़ाइन किया गया एक व्यापक डिजिटल प्लेटफॉर्म। हमारा मिशन सभी नागरिकों के लिए सरकारी सेवाओं को सुलभ, पारदर्शी और कुशल बनाना है।',
    'landing.about.benefit1.title': '100% डिजिटल',
    'landing.about.benefit1.desc': 'सभी सेवाएं ऑनलाइन उपलब्ध हैं, कभी भी, कहीं भी। किसी भौतिक यात्रा की आवश्यकता नहीं।',
    'landing.about.benefit2.title': 'सुरक्षित और सत्यापित',
    'landing.about.benefit2.desc': 'आपके डेटा और लेनदेन की सुरक्षा के लिए मजबूत सुरक्षा उपाय।',
    'landing.about.benefit3.title': 'पारदर्शी ट्रैकिंग',
    'landing.about.benefit3.desc': 'सभी सेवाओं के लिए वास्तविक समय स्थिति अपडेट और ऑडिट-आधारित निगरानी।',
    'landing.about.benefit4.title': '24/7 उपलब्धता',
    'landing.about.benefit4.desc': 'किसी भी डाउनटाइम के बिना, चौबीसों घंटे सरकारी सेवाओं तक पहुंच।',
    'landing.about.commitment.title': 'हमारी प्रतिबद्धता',
    'landing.about.commitment.text': 'हम सुरक्षित, कुशल और नागरिक-केंद्रित डिजिटल गवर्नेंस सेवाएं प्रदान करने के लिए प्रतिबद्ध हैं। हर सुविधा पारदर्शिता, जवाबदेही और उपयोग में आसानी को ध्यान में रखकर डिज़ाइन की गई है, यह सुनिश्चित करते हुए कि सरकारी सेवाएं सभी नागरिकों के लिए सुलभ हैं, चाहे उनकी तकनीकी विशेषज्ञता कुछ भी हो।',
    
    // How It Works
    'landing.howItWorks.title': 'यह कैसे काम करता है',
    'landing.howItWorks.subtitle': 'सरकारी सेवाओं तक ऑनलाइन पहुंच के लिए सरल, सुरक्षित और पारदर्शी प्रक्रिया',
    'landing.howItWorks.step1.title': 'पंजीकरण और लॉगिन',
    'landing.howItWorks.step1.desc': 'सुरक्षित पहुंच के लिए आधार सत्यापन के साथ अपना खाता बनाएं',
    'landing.howItWorks.step2.title': 'सेवा चुनें',
    'landing.howItWorks.step2.desc': 'ऑनलाइन उपलब्ध 150+ सरकारी सेवाओं में से ब्राउज़ करें और चुनें',
    'landing.howItWorks.step3.title': 'आवेदन भरें',
    'landing.howItWorks.step3.desc': 'डिजिटल फॉर्म पूरा करें और आवश्यक दस्तावेज सुरक्षित रूप से अपलोड करें',
    'landing.howItWorks.step4.title': 'ट्रैक करें और प्राप्त करें',
    'landing.howItWorks.step4.desc': 'वास्तविक समय में आवेदन स्थिति की निगरानी करें और डिजिटल रूप से अनुमोदन प्राप्त करें',
    
    // Stats
    'landing.stats.title': 'हमारा प्रभाव',
    'landing.stats.subtitle': 'डिजिटल नवाचार के माध्यम से शासन को बदलना',
    
    // Services
    'landing.services.title': 'लोकप्रिय सेवाएं',
    'landing.services.subtitle': 'सबसे अधिक उपयोग की जाने वाली सरकारी सेवाओं तक आसानी से पहुंच',
    'landing.services.viewAll': 'सभी सेवाएं देखें',
    
    // CTA
    'landing.cta.title': 'शुरू करने के लिए तैयार?',
    'landing.cta.description': 'हजारों नागरिकों में शामिल हों जिन्होंने अपने सरकारी सेवा आवेदनों को सरल बनाया है। आज ही अपना खाता बनाएं और सहज डिजिटल गवर्नेंस का अनुभव करें।',
    'landing.cta.createAccount': 'खाता बनाएं',
    'landing.cta.login': 'लॉगिन',
    
    // Login Page
    'login.title': 'लॉगिन',
    'login.subtitle': 'डिजिटल गवर्नेंस पोर्टल में वापस स्वागत है',
    'login.email': 'ईमेल पता',
    'login.emailPlaceholder': 'अपना ईमेल दर्ज करें',
    'login.password': 'पासवर्ड',
    'login.passwordPlaceholder': 'अपना पासवर्ड दर्ज करें',
    'login.submit': 'लॉगिन',
    'login.submitting': 'लॉगिन हो रहा है...',
    'login.noAccount': 'खाता नहीं है?',
    'login.registerHere': 'यहां पंजीकरण करें',
    'login.error': 'लॉगिन विफल। कृपया अपनी साख जांचें।',
    
    // Register Page
    'register.title': 'पंजीकरण',
    'register.subtitle': 'डिजिटल गवर्नेंस पोर्टल के लिए अपना खाता बनाएं',
    'register.personalInfo': 'व्यक्तिगत जानकारी',
    'register.citizenId': 'नागरिक आईडी',
    'register.aadhaarNumber': 'आधार संख्या',
    'register.firstName': 'पहला नाम',
    'register.lastName': 'अंतिम नाम',
    'register.dateOfBirth': 'जन्म तिथि',
    'register.gender': 'लिंग',
    'register.male': 'पुरुष',
    'register.female': 'महिला',
    'register.other': 'अन्य',
    'register.contactInfo': 'संपर्क जानकारी',
    'register.email': 'ईमेल',
    'register.phone': 'फोन',
    'register.address': 'पता',
    'register.street': 'सड़क',
    'register.city': 'शहर',
    'register.state': 'राज्य',
    'register.pincode': 'पिन कोड',
    'register.country': 'देश',
    'register.accountSecurity': 'खाता सुरक्षा',
    'register.password': 'पासवर्ड',
    'register.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'register.emailVerification': 'ईमेल सत्यापन',
    'register.enterOTP': 'OTP दर्ज करें',
    'register.otpSent': 'OTP {email} पर भेजा गया है। कृपया अपना ईमेल जांचें और नीचे OTP दर्ज करें।',
    'register.changeEmail': 'ईमेल बदलें या OTP पुनः भेजें',
    'register.sendOTP': 'OTP भेजें',
    'register.sendingOTP': 'OTP भेजा जा रहा है...',
    'register.verifyRegister': 'सत्यापित करें और पंजीकरण करें',
    'register.registering': 'पंजीकरण हो रहा है...',
    'register.hasAccount': 'पहले से खाता है?',
    'register.loginHere': 'यहां लॉगिन करें',
    'register.passwordMismatch': 'पासवर्ड मेल नहीं खाते',
    'register.passwordMinLength': 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए',
    'register.aadhaarInvalid': 'आधार संख्या बिल्कुल 12 अंकों की होनी चाहिए',
    'register.emailRequired': 'ईमेल आवश्यक है',
    'register.otpInvalid': 'कृपया एक वैध 6-अंकीय OTP दर्ज करें',
    'register.error': 'पंजीकरण विफल। कृपया पुनः प्रयास करें।',
    
    // Services Catalog
    'services.title': 'सेवा कैटलॉग',
    'services.subtitle': 'सरकारी सेवाओं को ऑनलाइन ब्राउज़ करें और आवेदन करें',
    'services.searchPlaceholder': 'सेवाएं खोजें...',
    'services.allDepartments': 'सभी विभाग',
    'services.allTypes': 'सभी प्रकार',
    'services.license': 'लाइसेंस',
    'services.permit': 'परमिट',
    'services.registration': 'पंजीकरण',
    'services.mostPopular': 'सबसे लोकप्रिय सेवाएं',
    'services.allServices': 'सभी सेवाएं',
    'services.showing': '{count} में से {total} सेवाएं दिखाई जा रही हैं',
    'services.noResults': 'आपकी कसौटी से मेल खाने वाली कोई सेवा नहीं मिली',
    'services.clearFilters': 'फ़िल्टर साफ़ करें',
    'services.loading': 'सेवाएं लोड हो रही हैं...',
    
    // Dashboard
    'dashboard.welcome': 'वापसी पर स्वागत है, {name}',
    'dashboard.quickActions': 'त्वरित कार्य',
    'dashboard.applyService': 'सेवा के लिए आवेदन करें',
    'dashboard.trackApplication': 'आवेदन ट्रैक करें',
    'dashboard.viewDocuments': 'दस्तावेज़ देखें',
    'dashboard.recentApplications': 'हाल की आवेदन',
    'dashboard.noApplications': 'अभी तक कोई आवेदन नहीं। एक सेवा के लिए आवेदन करके शुरू करें।',
    'dashboard.profileCompleteness': 'प्रोफ़ाइल पूर्णता',
    'dashboard.completeProfile': 'सभी सुविधाओं तक पहुंचने के लिए अपनी प्रोफ़ाइल पूरी करें',
    'dashboard.notifications': 'सूचनाएं',
    'dashboard.noNotifications': 'कोई नई सूचना नहीं',
    'dashboard.viewAll': 'सभी देखें',
    
    // Application Form
    'applicationForm.title': 'आवेदन फॉर्म',
    'applicationForm.step1': 'फॉर्म विवरण',
    'applicationForm.step2': 'दस्तावेज़',
    'applicationForm.step3': 'समीक्षा और सबमिट',
    'applicationForm.required': 'आवश्यक',
    'applicationForm.optional': 'वैकल्पिक',
    'applicationForm.uploadDocument': 'दस्तावेज़ अपलोड करें',
    'applicationForm.removeDocument': 'हटाएं',
    'applicationForm.previewDocument': 'पूर्वावलोकन',
    'applicationForm.maxSize': 'अधिकतम आकार: 5MB',
    'applicationForm.allowedTypes': 'अनुमत: PDF, JPG, PNG',
    'applicationForm.saveDraft': 'ड्राफ्ट सहेजें',
    'applicationForm.draftSaved': 'ड्राफ्ट सफलतापूर्वक सहेजा गया',
    'applicationForm.previous': 'पिछला',
    'applicationForm.next': 'अगला',
    'applicationForm.submit': 'आवेदन सबमिट करें',
    'applicationForm.submitting': 'सबमिट हो रहा है...',
    'applicationForm.reviewTitle': 'अपने आवेदन की समीक्षा करें',
    'applicationForm.reviewDesc': 'कृपया सबमिट करने से पहले सभी जानकारी की समीक्षा करें',
    'applicationForm.success': 'आवेदन सफलतापूर्वक सबमिट किया गया',
    'applicationForm.error': 'आवेदन सबमिट करने में विफल। कृपया पुनः प्रयास करें।',
    
    // Application Tracking
    'tracking.title': 'आवेदन ट्रैकिंग',
    'tracking.applicationId': 'आवेदन आईडी',
    'tracking.status': 'स्थिति',
    'tracking.submittedOn': 'सबमिट की गई',
    'tracking.lastUpdated': 'अंतिम अपडेट',
    'tracking.timeline': 'आवेदन समयरेखा',
    'tracking.documents': 'दस्तावेज़',
    'tracking.noDocuments': 'कोई दस्तावेज़ अपलोड नहीं किया गया',
    'tracking.download': 'डाउनलोड',
    'tracking.view': 'देखें',
    'tracking.status.pending': 'लंबित',
    'tracking.status.underReview': 'समीक्षा के अधीन',
    'tracking.status.approved': 'अनुमोदित',
    'tracking.status.rejected': 'अस्वीकृत',
    'tracking.status.completed': 'पूर्ण',
    
    // Unauthorized
    'unauthorized.title': 'अनधिकृत पहुंच',
    'unauthorized.message': 'आपके पास इस पृष्ठ तक पहुंच की अनुमति नहीं है।',
    'unauthorized.goHome': 'होम पर जाएं',
    'unauthorized.goLogin': 'लॉगिन पर जाएं',
  },
  mr: {
    // Header
    'header.digitalGovernance': 'डिजिटल गव्हर्नन्स पोर्टल',
    'header.governmentOfIndia': 'भारत सरकार',
    'header.dashboard': 'डॅशबोर्ड',
    'header.applications': 'अर्ज',
    'header.login': 'लॉगिन',
    'header.logout': 'लॉगआउट',
    
    // Landing Page
    'landing.hero.title': 'डिजिटल गव्हर्नन्स पोर्टल',
    'landing.hero.subtitle': 'नागरिकांना सरकारी सेवांना सहज प्रवेश देणे. परवाने, परमिट आणि नोंदणीसाठी ऑनलाइन अर्ज करा, पूर्ण पारदर्शकता आणि सुरक्षेसह.',
    'landing.hero.badge': 'भारत सरकारची उपक्रम',
    'landing.hero.searchPlaceholder': 'सेवा शोधा (उदा., बिल्डिंग परमिट, ट्रेड लायसन्स...)',
    'landing.hero.searchButton': 'शोधा',
    
    // About Section
    'landing.about.badge': 'आमच्याबद्दल',
    'landing.about.title': 'डिजिटल गव्हर्नन्स पोर्टल बद्दल',
    'landing.about.description': 'नागरिक-सरकार संवाद बदलण्यासाठी डिझाइन केलेले एक व्यापक डिजिटल प्लॅटफॉर्म. आमचे मिशन सर्व नागरिकांसाठी सरकारी सेवा सुलभ, पारदर्शक आणि कार्यक्षम बनवणे आहे.',
    'landing.about.benefit1.title': '100% डिजिटल',
    'landing.about.benefit1.desc': 'सर्व सेवा ऑनलाइन उपलब्ध आहेत, कोणत्याही वेळी, कोठेही. कोणत्याही भौतिक भेटीची आवश्यकता नाही.',
    'landing.about.benefit2.title': 'सुरक्षित आणि सत्यापित',
    'landing.about.benefit2.desc': 'आपल्या डेटा आणि व्यवहारांचे संरक्षण करण्यासाठी मजबूत सुरक्षा उपाय.',
    'landing.about.benefit3.title': 'पारदर्शक ट्रॅकिंग',
    'landing.about.benefit3.desc': 'सर्व सेवांसाठी वास्तविक-वेळ स्थिती अपडेट आणि ऑडिट-आधारित निरीक्षण.',
    'landing.about.benefit4.title': '24/7 उपलब्धता',
    'landing.about.benefit4.desc': 'कोणत्याही डाउनटाइमशिवाय, चोवीस तास सरकारी सेवांना प्रवेश.',
    'landing.about.commitment.title': 'आमची प्रतिबद्धता',
    'landing.about.commitment.text': 'आम्ही सुरक्षित, कार्यक्षम आणि नागरिक-केंद्रित डिजिटल गव्हर्नन्स सेवा प्रदान करण्यासाठी प्रतिबद्ध आहोत. प्रत्येक वैशिष्ट्य पारदर्शकता, जबाबदारी आणि वापर सुलभतेचा विचार करून डिझाइन केले आहे, हे सुनिश्चित करते की सरकारी सेवा सर्व नागरिकांसाठी सुलभ आहेत, त्यांच्या तांत्रिक कौशल्याची पर्वा न करता.',
    
    // How It Works
    'landing.howItWorks.title': 'हे कसे काम करते',
    'landing.howItWorks.subtitle': 'सरकारी सेवांना ऑनलाइन प्रवेश करण्यासाठी सोपी, सुरक्षित आणि पारदर्शक प्रक्रिया',
    'landing.howItWorks.step1.title': 'नोंदणी आणि लॉगिन',
    'landing.howItWorks.step1.desc': 'सुरक्षित प्रवेशासाठी आधार सत्यापनासह आपले खाते तयार करा',
    'landing.howItWorks.step2.title': 'सेवा निवडा',
    'landing.howItWorks.step2.desc': 'ऑनलाइन उपलब्ध 150+ सरकारी सेवांमधून ब्राउझ करा आणि निवडा',
    'landing.howItWorks.step3.title': 'अर्ज भरा',
    'landing.howItWorks.step3.desc': 'डिजिटल फॉर्म पूर्ण करा आणि आवश्यक दस्तऐवज सुरक्षितपणे अपलोड करा',
    'landing.howItWorks.step4.title': 'ट्रॅक करा आणि प्राप्त करा',
    'landing.howItWorks.step4.desc': 'वास्तविक-वेळेत अर्ज स्थितीचे निरीक्षण करा आणि डिजिटलपणे मंजुरी प्राप्त करा',
    
    // Stats
    'landing.stats.title': 'आमचा प्रभाव',
    'landing.stats.subtitle': 'डिजिटल नवाचाराद्वारे शासन बदलणे',
    
    // Services
    'landing.services.title': 'लोकप्रिय सेवा',
    'landing.services.subtitle': 'सर्वात जास्त वापरल्या जाणार्या सरकारी सेवांना सहज प्रवेश',
    'landing.services.viewAll': 'सर्व सेवा पहा',
    
    // CTA
    'landing.cta.title': 'सुरू करण्यासाठी तयार?',
    'landing.cta.description': 'हजारो नागरिकांमध्ये सामील व्हा ज्यांनी त्यांचे सरकारी सेवा अर्ज सुलभ केले आहेत. आजच आपले खाते तयार करा आणि सहज डिजिटल गव्हर्नन्सचा अनुभव घ्या.',
    'landing.cta.createAccount': 'खाते तयार करा',
    'landing.cta.login': 'लॉगिन',
    
    // Login Page
    'login.title': 'लॉगिन',
    'login.subtitle': 'डिजिटल गव्हर्नन्स पोर्टलमध्ये परत स्वागत',
    'login.email': 'ईमेल पत्ता',
    'login.emailPlaceholder': 'तुमचा ईमेल प्रविष्ट करा',
    'login.password': 'पासवर्ड',
    'login.passwordPlaceholder': 'तुमचा पासवर्ड प्रविष्ट करा',
    'login.submit': 'लॉगिन',
    'login.submitting': 'लॉगिन होत आहे...',
    'login.noAccount': 'खाते नाही?',
    'login.registerHere': 'येथे नोंदणी करा',
    'login.error': 'लॉगिन अयशस्वी. कृपया तुमची क्रेडेन्शियल्स तपासा.',
    
    // Register Page
    'register.title': 'नोंदणी',
    'register.subtitle': 'डिजिटल गव्हर्नन्स पोर्टलसाठी तुमचे खाते तयार करा',
    'register.personalInfo': 'वैयक्तिक माहिती',
    'register.citizenId': 'नागरिक आयडी',
    'register.aadhaarNumber': 'आधार क्रमांक',
    'register.firstName': 'पहिले नाव',
    'register.lastName': 'आडनाव',
    'register.dateOfBirth': 'जन्मतारीख',
    'register.gender': 'लिंग',
    'register.male': 'पुरुष',
    'register.female': 'स्त्री',
    'register.other': 'इतर',
    'register.contactInfo': 'संपर्क माहिती',
    'register.email': 'ईमेल',
    'register.phone': 'फोन',
    'register.address': 'पत्ता',
    'register.street': 'रस्ता',
    'register.city': 'शहर',
    'register.state': 'राज्य',
    'register.pincode': 'पिन कोड',
    'register.country': 'देश',
    'register.accountSecurity': 'खाते सुरक्षा',
    'register.password': 'पासवर्ड',
    'register.confirmPassword': 'पासवर्डची पुष्टी करा',
    'register.emailVerification': 'ईमेल सत्यापन',
    'register.enterOTP': 'OTP प्रविष्ट करा',
    'register.otpSent': 'OTP {email} वर पाठवला गेला आहे. कृपया तुमचा ईमेल तपासा आणि खाली OTP प्रविष्ट करा.',
    'register.changeEmail': 'ईमेल बदला किंवा OTP पुन्हा पाठवा',
    'register.sendOTP': 'OTP पाठवा',
    'register.sendingOTP': 'OTP पाठवत आहे...',
    'register.verifyRegister': 'सत्यापित करा आणि नोंदणी करा',
    'register.registering': 'नोंदणी होत आहे...',
    'register.hasAccount': 'आधीपासून खाते आहे?',
    'register.loginHere': 'येथे लॉगिन करा',
    'register.passwordMismatch': 'पासवर्ड जुळत नाहीत',
    'register.passwordMinLength': 'पासवर्ड किमान 6 वर्णांचा असावा',
    'register.aadhaarInvalid': 'आधार क्रमांक अचूक 12 अंकांचा असावा',
    'register.emailRequired': 'ईमेल आवश्यक आहे',
    'register.otpInvalid': 'कृपया वैध 6-अंकी OTP प्रविष्ट करा',
    'register.error': 'नोंदणी अयशस्वी. कृपया पुन्हा प्रयत्न करा.',
    
    // Services Catalog
    'services.title': 'सेवा कॅटलॉग',
    'services.subtitle': 'सरकारी सेवा ऑनलाइन ब्राउझ करा आणि अर्ज करा',
    'services.searchPlaceholder': 'सेवा शोधा...',
    'services.allDepartments': 'सर्व विभाग',
    'services.allTypes': 'सर्व प्रकार',
    'services.license': 'परवाना',
    'services.permit': 'परमिट',
    'services.registration': 'नोंदणी',
    'services.mostPopular': 'सर्वात लोकप्रिय सेवा',
    'services.allServices': 'सर्व सेवा',
    'services.showing': '{count} पैकी {total} सेवा दाखवत आहे',
    'services.noResults': 'तुमच्या निकषांशी जुळणारी कोणतीही सेवा सापडली नाही',
    'services.clearFilters': 'फिल्टर साफ करा',
    'services.loading': 'सेवा लोड होत आहेत...',
    
    // Dashboard
    'dashboard.welcome': 'परत स्वागत आहे, {name}',
    'dashboard.quickActions': 'त्वरित क्रिया',
    'dashboard.applyService': 'सेवेसाठी अर्ज करा',
    'dashboard.trackApplication': 'अर्ज ट्रॅक करा',
    'dashboard.viewDocuments': 'दस्तऐवज पहा',
    'dashboard.recentApplications': 'अलीकडील अर्ज',
    'dashboard.noApplications': 'अद्याप कोणतेही अर्ज नाहीत. सेवेसाठी अर्ज करून सुरुवात करा.',
    'dashboard.profileCompleteness': 'प्रोफाइल पूर्णता',
    'dashboard.completeProfile': 'सर्व वैशिष्ट्यांमध्ये प्रवेश करण्यासाठी तुमची प्रोफाइल पूर्ण करा',
    'dashboard.notifications': 'सूचना',
    'dashboard.noNotifications': 'नवीन सूचना नाहीत',
    'dashboard.viewAll': 'सर्व पहा',
    
    // Application Form
    'applicationForm.title': 'अर्ज फॉर्म',
    'applicationForm.step1': 'फॉर्म तपशील',
    'applicationForm.step2': 'दस्तऐवज',
    'applicationForm.step3': 'पुनरावलोकन आणि सबमिट',
    'applicationForm.required': 'आवश्यक',
    'applicationForm.optional': 'पर्यायी',
    'applicationForm.uploadDocument': 'दस्तऐवज अपलोड करा',
    'applicationForm.removeDocument': 'काढा',
    'applicationForm.previewDocument': 'पूर्वावलोकन',
    'applicationForm.maxSize': 'कमाल आकार: 5MB',
    'applicationForm.allowedTypes': 'परवानगी: PDF, JPG, PNG',
    'applicationForm.saveDraft': 'ड्राफ्ट सेव्ह करा',
    'applicationForm.draftSaved': 'ड्राफ्ट यशस्वीरित्या सेव्ह केला',
    'applicationForm.previous': 'मागील',
    'applicationForm.next': 'पुढील',
    'applicationForm.submit': 'अर्ज सबमिट करा',
    'applicationForm.submitting': 'सबमिट होत आहे...',
    'applicationForm.reviewTitle': 'तुमच्या अर्जाचे पुनरावलोकन करा',
    'applicationForm.reviewDesc': 'कृपया सबमिट करण्यापूर्वी सर्व माहितीचे पुनरावलोकन करा',
    'applicationForm.success': 'अर्ज यशस्वीरित्या सबमिट केला',
    'applicationForm.error': 'अर्ज सबमिट करण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.',
    
    // Application Tracking
    'tracking.title': 'अर्ज ट्रॅकिंग',
    'tracking.applicationId': 'अर्ज आयडी',
    'tracking.status': 'स्थिती',
    'tracking.submittedOn': 'सबमिट केले',
    'tracking.lastUpdated': 'शेवटचे अपडेट',
    'tracking.timeline': 'अर्ज वेळरेषा',
    'tracking.documents': 'दस्तऐवज',
    'tracking.noDocuments': 'कोणतेही दस्तऐवज अपलोड केले नाहीत',
    'tracking.download': 'डाउनलोड',
    'tracking.view': 'पहा',
    'tracking.status.pending': 'प्रलंबित',
    'tracking.status.underReview': 'पुनरावलोकनाखाली',
    'tracking.status.approved': 'मंजूर',
    'tracking.status.rejected': 'नाकारले',
    'tracking.status.completed': 'पूर्ण',
    
    // Unauthorized
    'unauthorized.title': 'अनधिकृत प्रवेश',
    'unauthorized.message': 'तुम्हाला या पृष्ठावर प्रवेश करण्याची परवानगी नाही.',
    'unauthorized.goHome': 'होमवर जा',
    'unauthorized.goLogin': 'लॉगिनवर जा',
  },
  ta: {
    // Header
    'header.digitalGovernance': 'டிஜிட்டல் கவர்னன்ஸ் போர்டல்',
    'header.governmentOfIndia': 'இந்திய அரசு',
    'header.dashboard': 'டாஷ்போர்டு',
    'header.applications': 'விண்ணப்பங்கள்',
    'header.login': 'உள்நுழை',
    'header.logout': 'வெளியேற',
    
    // Landing Page
    'landing.hero.title': 'டிஜிட்டல் கவர்னன்ஸ் போர்டல்',
    'landing.hero.subtitle': 'குடிமக்களுக்கு அரசு சேவைகளுக்கு தடையற்ற அணுகலை வழங்குதல். முழுமையான வெளிப்படைத்தன்மை மற்றும் பாதுகாப்புடன் உரிமங்கள், அனுமதிகள் மற்றும் பதிவுகளுக்கு ஆன்லைனில் விண்ணப்பிக்கவும்.',
    'landing.hero.badge': 'இந்திய அரசின் முன்முயற்சி',
    'landing.hero.searchPlaceholder': 'சேவைகளைத் தேடுங்கள் (எ.கா., கட்டிட அனுமதி, வணிக உரிமம்...)',
    'landing.hero.searchButton': 'தேடு',
    
    // About Section
    'landing.about.badge': 'எங்களைப் பற்றி',
    'landing.about.title': 'டிஜிட்டல் கவர்னன்ஸ் போர்டல் பற்றி',
    'landing.about.description': 'குடிமக்கள்-அரசு தொடர்புகளை மாற்றுவதற்காக வடிவமைக்கப்பட்ட ஒரு விரிவான டிஜிட்டல் தளம். அரசு சேவைகளை அனைத்து குடிமக்களுக்கும் அணுகக்கூடிய, வெளிப்படையான மற்றும் திறமையானதாக மாற்றுவதே எங்கள் நோக்கம்.',
    'landing.about.benefit1.title': '100% டிஜிட்டல்',
    'landing.about.benefit1.desc': 'அனைத்து சேவைகளும் ஆன்லைனில் கிடைக்கின்றன, எப்போது வேண்டுமானாலும், எங்கிருந்தும். எந்த உடல் வருகையும் தேவையில்லை.',
    'landing.about.benefit2.title': 'பாதுகாப்பான மற்றும் சரிபார்க்கப்பட்ட',
    'landing.about.benefit2.desc': 'உங்கள் தரவு மற்றும் பரிவர்த்தனைகளைப் பாதுகாக்க வலுவான பாதுகாப்பு நடவடிக்கைகள்.',
    'landing.about.benefit3.title': 'வெளிப்படையான கண்காணிப்பு',
    'landing.about.benefit3.desc': 'அனைத்து சேவைகளுக்கும் நேரடி நிலை புதுப்பிப்புகள் மற்றும் தணிக்கை-அடிப்படையிலான கண்காணிப்பு.',
    'landing.about.benefit4.title': '24/7 கிடைக்கும்',
    'landing.about.benefit4.desc': 'எந்த இடைநிறுத்தமும் இல்லாமல், நாள் முழுவதும் அரசு சேவைகளுக்கு அணுகல்.',
    'landing.about.commitment.title': 'எங்கள் உறுதிப்பாடு',
    'landing.about.commitment.text': 'பாதுகாப்பான, திறமையான மற்றும் குடிமக்கள்-மையமான டிஜிட்டல் கவர்னன்ஸ் சேவைகளை வழங்குவதற்கு நாங்கள் உறுதியாக இருக்கிறோம். ஒவ்வொரு அம்சமும் வெளிப்படைத்தன்மை, பொறுப்புணர்வு மற்றும் பயன்பாட்டின் எளிமை ஆகியவற்றைக் கருத்தில் கொண்டு வடிவமைக்கப்பட்டுள்ளது, அரசு சேவைகள் அனைத்து குடிமக்களுக்கும் அணுகக்கூடியவை என்பதை உறுதி செய்கிறது, அவர்களின் தொழில்நுட்ப நிபுணத்துவத்தைப் பொருட்படுத்தாமல்.',
    
    // How It Works
    'landing.howItWorks.title': 'இது எவ்வாறு செயல்படுகிறது',
    'landing.howItWorks.subtitle': 'அரசு சேவைகளுக்கு ஆன்லைனில் அணுகுவதற்கான எளிய, பாதுகாப்பான மற்றும் வெளிப்படையான செயல்முறை',
    'landing.howItWorks.step1.title': 'பதிவு மற்றும் உள்நுழை',
    'landing.howItWorks.step1.desc': 'பாதுகாப்பான அணுகலுக்காக ஆதார் சரிபார்ப்புடன் உங்கள் கணக்கை உருவாக்கவும்',
    'landing.howItWorks.step2.title': 'சேவையைத் தேர்ந்தெடு',
    'landing.howItWorks.step2.desc': 'ஆன்லைனில் கிடைக்கும் 150+ அரசு சேவைகளில் உலாவி தேர்ந்தெடுக்கவும்',
    'landing.howItWorks.step3.title': 'விண்ணப்பத்தை நிரப்பு',
    'landing.howItWorks.step3.desc': 'டிஜிட்டல் படிவத்தை நிரப்பி தேவையான ஆவணங்களை பாதுகாப்பாக பதிவேற்றவும்',
    'landing.howItWorks.step4.title': 'கண்காணி மற்றும் பெறு',
    'landing.howItWorks.step4.desc': 'நேரடியாக விண்ணப்ப நிலையை கண்காணித்து டிஜிட்டலாக அனுமதியைப் பெறவும்',
    
    // Stats
    'landing.stats.title': 'எங்கள் தாக்கம்',
    'landing.stats.subtitle': 'டிஜிட்டல் கண்டுபிடிப்புகள் மூலம் ஆட்சியை மாற்றுதல்',
    
    // Services
    'landing.services.title': 'பிரபலமான சேவைகள்',
    'landing.services.subtitle': 'மிகவும் பயன்படுத்தப்படும் அரசு சேவைகளுக்கு எளிதாக அணுக',
    'landing.services.viewAll': 'அனைத்து சேவைகளையும் பார்க்க',
    
    // CTA
    'landing.cta.title': 'தொடங்க தயாரா?',
    'landing.cta.description': 'தங்கள் அரசு சேவை விண்ணப்பங்களை எளிதாக்கிய ஆயிரக்கணக்கான குடிமக்களுடன் சேரவும். இன்றே உங்கள் கணக்கை உருவாக்கி தடையற்ற டிஜிட்டல் கவர்னன்ஸை அனுபவிக்கவும்.',
    'landing.cta.createAccount': 'கணக்கை உருவாக்க',
    'landing.cta.login': 'உள்நுழை',
    
    // Login Page
    'login.title': 'உள்நுழை',
    'login.subtitle': 'டிஜிட்டல் கவர்னன்ஸ் போர்டலுக்கு மீண்டும் வரவேற்கிறோம்',
    'login.email': 'மின்னஞ்சல் முகவரி',
    'login.emailPlaceholder': 'உங்கள் மின்னஞ்சலை உள்ளிடவும்',
    'login.password': 'கடவுச்சொல்',
    'login.passwordPlaceholder': 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்',
    'login.submit': 'உள்நுழை',
    'login.submitting': 'உள்நுழைகிறது...',
    'login.noAccount': 'கணக்கு இல்லையா?',
    'login.registerHere': 'இங்கே பதிவு செய்யவும்',
    'login.error': 'உள்நுழைவு தோல்வியடைந்தது. உங்கள் சான்றுகளை சரிபார்க்கவும்.',
    
    // Register Page
    'register.title': 'பதிவு',
    'register.subtitle': 'டிஜிட்டல் கவர்னன்ஸ் போர்டலுக்கு உங்கள் கணக்கை உருவாக்கவும்',
    'register.personalInfo': 'தனிப்பட்ட தகவல்',
    'register.citizenId': 'குடிமகன் ஐடி',
    'register.aadhaarNumber': 'ஆதார் எண்',
    'register.firstName': 'முதல் பெயர்',
    'register.lastName': 'கடைசி பெயர்',
    'register.dateOfBirth': 'பிறந்த தேதி',
    'register.gender': 'பாலினம்',
    'register.male': 'ஆண்',
    'register.female': 'பெண்',
    'register.other': 'மற்றவை',
    'register.contactInfo': 'தொடர்பு தகவல்',
    'register.email': 'மின்னஞ்சல்',
    'register.phone': 'தொலைபேசி',
    'register.address': 'முகவரி',
    'register.street': 'தெரு',
    'register.city': 'நகரம்',
    'register.state': 'மாநிலம்',
    'register.pincode': 'பின் குறியீடு',
    'register.country': 'நாடு',
    'register.accountSecurity': 'கணக்கு பாதுகாப்பு',
    'register.password': 'கடவுச்சொல்',
    'register.confirmPassword': 'கடவுச்சொல்லை உறுதிப்படுத்தவும்',
    'register.emailVerification': 'மின்னஞ்சல் சரிபார்ப்பு',
    'register.enterOTP': 'OTP உள்ளிடவும்',
    'register.otpSent': 'OTP {email} க்கு அனுப்பப்பட்டது. உங்கள் மின்னஞ்சலை சரிபார்த்து கீழே OTP ஐ உள்ளிடவும்.',
    'register.changeEmail': 'மின்னஞ்சலை மாற்றவும் அல்லது OTP ஐ மீண்டும் அனுப்பவும்',
    'register.sendOTP': 'OTP அனுப்பவும்',
    'register.sendingOTP': 'OTP அனுப்பப்படுகிறது...',
    'register.verifyRegister': 'சரிபார்த்து பதிவு செய்யவும்',
    'register.registering': 'பதிவு செய்யப்படுகிறது...',
    'register.hasAccount': 'ஏற்கனவே கணக்கு உள்ளதா?',
    'register.loginHere': 'இங்கே உள்நுழையவும்',
    'register.passwordMismatch': 'கடவுச்சொற்கள் பொருந்தவில்லை',
    'register.passwordMinLength': 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்',
    'register.aadhaarInvalid': 'ஆதார் எண் சரியாக 12 இலக்கங்களாக இருக்க வேண்டும்',
    'register.emailRequired': 'மின்னஞ்சல் தேவை',
    'register.otpInvalid': 'சரியான 6-இலக்க OTP ஐ உள்ளிடவும்',
    'register.error': 'பதிவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.',
    
    // Services Catalog
    'services.title': 'சேவை பட்டியல்',
    'services.subtitle': 'அரசு சேவைகளை ஆன்லைனில் உலாவி விண்ணப்பிக்கவும்',
    'services.searchPlaceholder': 'சேவைகளைத் தேடுங்கள்...',
    'services.allDepartments': 'அனைத்து துறைகள்',
    'services.allTypes': 'அனைத்து வகைகள்',
    'services.license': 'உரிமம்',
    'services.permit': 'அனுமதி',
    'services.registration': 'பதிவு',
    'services.mostPopular': 'மிகவும் பிரபலமான சேவைகள்',
    'services.allServices': 'அனைத்து சேவைகள்',
    'services.showing': '{count} இல் {total} சேவைகள் காட்டப்படுகின்றன',
    'services.noResults': 'உங்கள் அளவுகோல்களுடன் பொருந்தக்கூடிய சேவைகள் எதுவும் கிடைக்கவில்லை',
    'services.clearFilters': 'வடிகட்டல்களை அழிக்கவும்',
    'services.loading': 'சேவைகள் ஏற்றப்படுகின்றன...',
    
    // Dashboard
    'dashboard.welcome': 'மீண்டும் வரவேற்கிறோம், {name}',
    'dashboard.quickActions': 'விரைவு செயல்கள்',
    'dashboard.applyService': 'சேவைக்கு விண்ணப்பிக்கவும்',
    'dashboard.trackApplication': 'விண்ணப்பத்தை கண்காணிக்கவும்',
    'dashboard.viewDocuments': 'ஆவணங்களைப் பார்க்கவும்',
    'dashboard.recentApplications': 'சமீபத்திய விண்ணப்பங்கள்',
    'dashboard.noApplications': 'இன்னும் விண்ணப்பங்கள் இல்லை. ஒரு சேவைக்கு விண்ணப்பிப்பதன் மூலம் தொடங்கவும்.',
    'dashboard.profileCompleteness': 'சுயவிவர முழுமை',
    'dashboard.completeProfile': 'அனைத்து அம்சங்களுக்கும் அணுக, உங்கள் சுயவிவரத்தை முடிக்கவும்',
    'dashboard.notifications': 'அறிவிப்புகள்',
    'dashboard.noNotifications': 'புதிய அறிவிப்புகள் இல்லை',
    'dashboard.viewAll': 'அனைத்தையும் பார்க்க',
    
    // Application Form
    'applicationForm.title': 'விண்ணப்ப படிவம்',
    'applicationForm.step1': 'படிவ விவரங்கள்',
    'applicationForm.step2': 'ஆவணங்கள்',
    'applicationForm.step3': 'மதிப்பாய்வு மற்றும் சமர்ப்பிக்கவும்',
    'applicationForm.required': 'தேவையான',
    'applicationForm.optional': 'விருப்பமான',
    'applicationForm.uploadDocument': 'ஆவணத்தை பதிவேற்றவும்',
    'applicationForm.removeDocument': 'அகற்றவும்',
    'applicationForm.previewDocument': 'முன்னோட்டம்',
    'applicationForm.maxSize': 'அதிகபட்ச அளவு: 5MB',
    'applicationForm.allowedTypes': 'அனுமதிக்கப்பட்டவை: PDF, JPG, PNG',
    'applicationForm.saveDraft': 'வரைவை சேமிக்கவும்',
    'applicationForm.draftSaved': 'வரைவு வெற்றிகரமாக சேமிக்கப்பட்டது',
    'applicationForm.previous': 'முந்தைய',
    'applicationForm.next': 'அடுத்து',
    'applicationForm.submit': 'விண்ணப்பத்தை சமர்ப்பிக்கவும்',
    'applicationForm.submitting': 'சமர்ப்பிக்கப்படுகிறது...',
    'applicationForm.reviewTitle': 'உங்கள் விண்ணப்பத்தை மதிப்பாய்வு செய்யவும்',
    'applicationForm.reviewDesc': 'சமர்ப்பிக்கும் முன் அனைத்து தகவல்களையும் மதிப்பாய்வு செய்யவும்',
    'applicationForm.success': 'விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது',
    'applicationForm.error': 'விண்ணப்பத்தை சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    
    // Application Tracking
    'tracking.title': 'விண்ணப்ப கண்காணிப்பு',
    'tracking.applicationId': 'விண்ணப்ப ஐடி',
    'tracking.status': 'நிலை',
    'tracking.submittedOn': 'சமர்ப்பிக்கப்பட்டது',
    'tracking.lastUpdated': 'கடைசி புதுப்பிப்பு',
    'tracking.timeline': 'விண்ணப்ப காலக்கோடு',
    'tracking.documents': 'ஆவணங்கள்',
    'tracking.noDocuments': 'ஆவணங்கள் பதிவேற்றப்படவில்லை',
    'tracking.download': 'பதிவிறக்கவும்',
    'tracking.view': 'பார்க்க',
    'tracking.status.pending': 'நிலுவையில்',
    'tracking.status.underReview': 'மதிப்பாய்வில்',
    'tracking.status.approved': 'அனுமதிக்கப்பட்டது',
    'tracking.status.rejected': 'நிராகரிக்கப்பட்டது',
    'tracking.status.completed': 'முடிந்தது',
    
    // Unauthorized
    'unauthorized.title': 'அனுமதியில்லாத அணுகல்',
    'unauthorized.message': 'இந்த பக்கத்தை அணுக உங்களுக்கு அனுமதி இல்லை.',
    'unauthorized.goHome': 'வீட்டிற்கு செல்லவும்',
    'unauthorized.goLogin': 'உள்நுழைக்கு செல்லவும்',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Get language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem('app_language') as Language;
    return savedLanguage && ['en', 'hi', 'mr', 'ta'].includes(savedLanguage) ? savedLanguage : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
    // Update HTML lang attribute
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    // Set initial HTML lang attribute
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

