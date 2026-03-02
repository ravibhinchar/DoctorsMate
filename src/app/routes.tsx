/**
 * DoctorsMate Application Routes
 * 
 * This file defines all available routes for the platform.
 * Can be integrated with react-router when needed.
 */

export const ROUTES = {
  // Public Routes
  PUBLIC: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    DOCTOR_SIGNUP: '/doctor/signup',
    PRIVACY_POLICY: '/privacy',
    TERMS_SERVICE: '/terms',
  },

  // Patient Routes
  PATIENT: {
    DASHBOARD: '/patient/dashboard',
    ONBOARDING: '/patient/onboarding',
    BROWSE_DOCTORS: '/patient/doctors',
    DOCTOR_PROFILE: '/patient/doctors/:id',
    APPOINTMENTS: '/patient/appointments',
    MEDICAL_RECORDS: '/patient/records',
    DENTIFRICE_AI: '/patient/dentifrice',
    AI_REPORTS: '/patient/reports',
    FINANCING: '/patient/financing',
    EMI_TRACKER: '/patient/emi',
    CONSULTATION: '/patient/consultation/:id',
    PROFILE: '/patient/profile',
    MESSAGES: '/patient/messages',
    NOTIFICATIONS: '/patient/notifications',
  },

  // Doctor Routes
  DOCTOR: {
    DASHBOARD: '/doctor/dashboard',
    ONBOARDING: '/doctor/onboarding',
    PATIENTS: '/doctor/patients',
    PATIENT_DETAIL: '/doctor/patients/:id',
    SCHEDULE: '/doctor/schedule',
    APPOINTMENTS: '/doctor/appointments',
    EARNINGS: '/doctor/earnings',
    PROFILE: '/doctor/profile',
    VERIFICATION: '/doctor/verification',
    EMR: '/doctor/emr/:patientId',
    PRESCRIPTION: '/doctor/prescription',
    CONSULTATION: '/doctor/consultation/:id',
    MESSAGES: '/doctor/messages',
  },

  // Admin Routes
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    DOCTORS: '/admin/doctors',
    DOCTOR_DETAIL: '/admin/doctors/:id',
    DOCTOR_VERIFICATION: '/admin/doctors/verify',
    PATIENTS: '/admin/patients',
    APPOINTMENTS: '/admin/appointments',
    FINANCING: '/admin/financing',
    LOAN_DETAIL: '/admin/financing/:id',
    RISK_MANAGEMENT: '/admin/risk',
    ANALYTICS: '/admin/analytics',
    REPORTS: '/admin/reports',
    CMS: '/admin/content',
    CMS_PAGES: '/admin/content/pages',
    CMS_FAQS: '/admin/content/faqs',
    CMS_BANNERS: '/admin/content/banners',
    WHATSAPP: '/admin/whatsapp',
    SETTINGS: '/admin/settings',
    API_KEYS: '/admin/settings/api',
    NOTIFICATIONS: '/admin/notifications',
  },

  // Specialty Pages
  SPECIALTIES: {
    DENTISTRY: '/specialties/dentistry',
    CARDIOLOGY: '/specialties/cardiology',
    NEUROLOGY: '/specialties/neurology',
    ORTHOPEDICS: '/specialties/orthopedics',
    OPHTHALMOLOGY: '/specialties/ophthalmology',
    GENERAL: '/specialties/general-medicine',
  },

  // Resource Pages
  RESOURCES: {
    BLOG: '/blog',
    BLOG_POST: '/blog/:slug',
    FAQ: '/faq',
    FINANCING_GUIDE: '/financing-guide',
    HOW_IT_WORKS: '/how-it-works',
    ABOUT: '/about',
    CONTACT: '/contact',
  },
};

// Route Groups for Access Control
export const PROTECTED_ROUTES = {
  PATIENT: Object.values(ROUTES.PATIENT),
  DOCTOR: Object.values(ROUTES.DOCTOR),
  ADMIN: Object.values(ROUTES.ADMIN),
};

// Navigation Menus
export const NAVIGATION = {
  PATIENT_SIDEBAR: [
    { path: ROUTES.PATIENT.DASHBOARD, label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: ROUTES.PATIENT.BROWSE_DOCTORS, label: 'Find Doctors', icon: 'Search' },
    { path: ROUTES.PATIENT.APPOINTMENTS, label: 'Appointments', icon: 'Calendar' },
    { path: ROUTES.PATIENT.DENTIFRICE_AI, label: 'AI Analysis', icon: 'Brain' },
    { path: ROUTES.PATIENT.MEDICAL_RECORDS, label: 'Medical Vault', icon: 'FolderOpen' },
    { path: ROUTES.PATIENT.FINANCING, label: 'Smart Finance', icon: 'Wallet' },
    { path: ROUTES.PATIENT.MESSAGES, label: 'Messages', icon: 'MessageSquare' },
    { path: ROUTES.PATIENT.PROFILE, label: 'Profile', icon: 'User' },
  ],

  DOCTOR_SIDEBAR: [
    { path: ROUTES.DOCTOR.DASHBOARD, label: 'Dashboard', icon: 'Activity' },
    { path: ROUTES.DOCTOR.PATIENTS, label: 'Patients', icon: 'Users' },
    { path: ROUTES.DOCTOR.SCHEDULE, label: 'Schedule', icon: 'Calendar' },
    { path: ROUTES.DOCTOR.APPOINTMENTS, label: 'Appointments', icon: 'Clock' },
    { path: ROUTES.DOCTOR.VERIFICATION, label: 'Verification', icon: 'ShieldCheck' },
    { path: ROUTES.DOCTOR.EARNINGS, label: 'Earnings', icon: 'DollarSign' },
    { path: ROUTES.DOCTOR.MESSAGES, label: 'Messages', icon: 'MessageSquare' },
    { path: ROUTES.DOCTOR.PROFILE, label: 'Profile', icon: 'User' },
  ],

  ADMIN_SIDEBAR: [
    { path: ROUTES.ADMIN.DASHBOARD, label: 'Dashboard', icon: 'Activity' },
    { path: ROUTES.ADMIN.DOCTORS, label: 'Doctors', icon: 'Users' },
    { path: ROUTES.ADMIN.PATIENTS, label: 'Patients', icon: 'Users' },
    { path: ROUTES.ADMIN.FINANCING, label: 'Financing', icon: 'CreditCard' },
    { path: ROUTES.ADMIN.RISK_MANAGEMENT, label: 'Risk Management', icon: 'ShieldCheck' },
    { path: ROUTES.ADMIN.ANALYTICS, label: 'Analytics', icon: 'BarChart3' },
    { path: ROUTES.ADMIN.CMS, label: 'Content', icon: 'FileText' },
    { path: ROUTES.ADMIN.WHATSAPP, label: 'WhatsApp', icon: 'MessageCircle' },
    { path: ROUTES.ADMIN.SETTINGS, label: 'Settings', icon: 'Settings' },
  ],

  PUBLIC_HEADER: [
    { path: ROUTES.PUBLIC.HOME, label: 'Home' },
    { path: ROUTES.RESOURCES.HOW_IT_WORKS, label: 'How It Works' },
    { path: ROUTES.PATIENT.BROWSE_DOCTORS, label: 'Find Doctors' },
    { path: ROUTES.RESOURCES.FINANCING_GUIDE, label: 'Financing' },
    { path: ROUTES.RESOURCES.ABOUT, label: 'About' },
    { path: ROUTES.RESOURCES.CONTACT, label: 'Contact' },
  ],

  FOOTER: [
    {
      title: 'Product',
      links: [
        { path: ROUTES.PATIENT.BROWSE_DOCTORS, label: 'Find Doctors' },
        { path: ROUTES.PATIENT.DENTIFRICE_AI, label: 'AI Analysis' },
        { path: ROUTES.RESOURCES.FINANCING_GUIDE, label: 'Financing' },
        { path: ROUTES.RESOURCES.HOW_IT_WORKS, label: 'How It Works' },
      ],
    },
    {
      title: 'For Doctors',
      links: [
        { path: ROUTES.DOCTOR.ONBOARDING, label: 'Join as Doctor' },
        { path: ROUTES.DOCTOR.DASHBOARD, label: 'Doctor Portal' },
        { path: '/doctor-resources', label: 'Resources' },
      ],
    },
    {
      title: 'Company',
      links: [
        { path: ROUTES.RESOURCES.ABOUT, label: 'About Us' },
        { path: ROUTES.RESOURCES.BLOG, label: 'Blog' },
        { path: ROUTES.RESOURCES.CONTACT, label: 'Contact' },
        { path: '/careers', label: 'Careers' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { path: ROUTES.PUBLIC.PRIVACY_POLICY, label: 'Privacy Policy' },
        { path: ROUTES.PUBLIC.TERMS_SERVICE, label: 'Terms of Service' },
        { path: '/cookie-policy', label: 'Cookie Policy' },
        { path: '/compliance', label: 'Compliance' },
      ],
    },
    {
      title: 'Support',
      links: [
        { path: ROUTES.RESOURCES.FAQ, label: 'FAQ' },
        { path: '/help', label: 'Help Center' },
        { path: ROUTES.RESOURCES.CONTACT, label: 'Contact Support' },
        { path: '/whatsapp', label: 'WhatsApp Support' },
      ],
    },
  ],
};

// Breadcrumb Configuration
export const BREADCRUMBS = {
  [ROUTES.PATIENT.BROWSE_DOCTORS]: ['Home', 'Find Doctors'],
  [ROUTES.PATIENT.DENTIFRICE_AI]: ['Home', 'Dashboard', 'AI Analysis'],
  [ROUTES.PATIENT.MEDICAL_RECORDS]: ['Home', 'Dashboard', 'Medical Records'],
  [ROUTES.ADMIN.ANALYTICS]: ['Admin', 'Analytics'],
  [ROUTES.ADMIN.CMS]: ['Admin', 'Content Management'],
  [ROUTES.DOCTOR.PATIENTS]: ['Doctor', 'Patients'],
};

// Quick Actions by Role
export const QUICK_ACTIONS = {
  PATIENT: [
    { path: ROUTES.PATIENT.BROWSE_DOCTORS, label: 'Book Consultation', icon: 'Calendar' },
    { path: ROUTES.PATIENT.DENTIFRICE_AI, label: 'AI Analysis', icon: 'Brain' },
    { path: ROUTES.PATIENT.FINANCING, label: 'Apply for Financing', icon: 'CreditCard' },
    { path: ROUTES.PATIENT.MEDICAL_RECORDS, label: 'View Records', icon: 'FileText' },
  ],

  DOCTOR: [
    { path: ROUTES.DOCTOR.PATIENTS, label: 'View Patients', icon: 'Users' },
    { path: ROUTES.DOCTOR.SCHEDULE, label: 'Manage Schedule', icon: 'Calendar' },
    { path: ROUTES.DOCTOR.PRESCRIPTION, label: 'Create Prescription', icon: 'FileText' },
    { path: ROUTES.DOCTOR.EARNINGS, label: 'View Earnings', icon: 'DollarSign' },
  ],

  ADMIN: [
    { path: ROUTES.ADMIN.DOCTOR_VERIFICATION, label: 'Verify Doctors', icon: 'ShieldCheck' },
    { path: ROUTES.ADMIN.ANALYTICS, label: 'View Analytics', icon: 'BarChart3' },
    { path: ROUTES.ADMIN.FINANCING, label: 'Loan Management', icon: 'CreditCard' },
    { path: ROUTES.ADMIN.CMS, label: 'Edit Content', icon: 'Edit' },
  ],
};

export default ROUTES;
