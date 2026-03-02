import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { MarketingLanding } from './components/MarketingLanding';
import { DoctorBrowsing, WaitingRoom, TeleconsultUI, TreatmentPlan, LoanApplication, SuccessScreen } from './components/PatientViews';
import { PatientPortal } from './components/PatientPortal';
import { PatientOnboarding } from './components/PatientOnboarding';
import { LoginPortal } from './components/LoginPortal';
import { DoctorOnboarding } from './components/DoctorOnboarding';
import { DoctorDashboard, PlanBuilder, PatientsListView, PatientDetailView, VerificationStatusView, ScheduleView, DoctorProfileView, DoctorEarningsView } from './components/DoctorViews';
import { AdminDashboard, DoctorsQueueView, RiskManagementView, AdminEarningsView, LoanDetailView, DoctorDetailView } from './components/AdminViews';
import { LogOut, User, Activity, ShieldCheck, FileText, Users, CheckCircle, Calendar, DollarSign, LayoutDashboard } from 'lucide-react';

// --- TYPES ---
export type Role = 'patient' | 'doctor' | 'admin';
export type PatientState = 'landing' | 'browsing' | 'waiting' | 'teleconsult' | 'plan' | 'loan' | 'success' | 'dashboard' | 'onboarding';
export type DoctorState = 'dashboard' | 'builder' | 'patients' | 'verification' | 'patient_detail' | 'schedule' | 'profile' | 'earnings';
export type AdminState = 'dashboard' | 'doctors' | 'risk' | 'earnings' | 'loan_detail' | 'doctor_detail';

export interface Loan {
  id: string;
  patient: string;
  amount: string;
  numericAmount: number;
  doctor: string;
  risk: 'Low' | 'Medium' | 'High';
  status: 'pending' | 'review' | 'approved' | 'disbursed';
  date: string;
  aiReport?: any;
  patientPhone?: string;
  patientEmail?: string;
  patientAddress?: string;
  doctorEmail?: string;
  doctorPhone?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  status: 'Verified' | 'Pending' | 'Verifying';
  date: string;
}

// --- INITIAL DATA ---
const INITIAL_LOANS: Loan[] = [
  { 
    id: 'L-9021', 
    patient: 'Jenny Wilson', 
    patientEmail: 'jenny.wilson@example.com',
    patientPhone: '+91 98221 44556',
    patientAddress: 'Flat 402, Green Glen Layout, Bellandur, Bangalore',
    amount: '₹1.2L', 
    numericAmount: 120000, 
    doctor: 'Dr. Sarah Wilson', 
    doctorEmail: 'sarah.wilson@doctorsmate.com',
    doctorPhone: '+91 98765 43210',
    risk: 'Low', 
    status: 'review', 
    date: 'Feb 16, 2026',
    kycDocs: [
      { name: 'Aadhar_KYC.pdf', size: '1.2 MB', verified: true },
      { name: 'PAN_Card.png', size: '0.8 MB', verified: true }
    ],
    medicalDocs: [
      { name: 'Knee_Xray_Scan.zip', type: 'Doctor Uploaded' }
    ]
  },
  { id: 'L-9022', patient: 'Guy Hawkins', amount: '₹45K', numericAmount: 45000, doctor: 'Dr. Michael Chen', risk: 'Medium', status: 'review', date: 'Feb 16, 2026' },
  { id: 'L-9023', patient: 'Kristin Watson', amount: '₹2.8L', numericAmount: 280000, doctor: 'Dr. Emily Brooks', risk: 'High', status: 'pending', date: 'Feb 15, 2026' },
];

const INITIAL_DOCTORS: Doctor[] = [
  { id: 'D-101', name: 'Dr. Alan Rickman', specialty: 'Neurology', status: 'Pending', date: 'Feb 14, 2026' },
  { id: 'D-102', name: 'Dr. Monica Geller', specialty: 'Pediatrics', status: 'Verifying', date: 'Feb 15, 2026' },
  { id: 'D-103', name: 'Dr. Sarah Wilson', specialty: 'Cardiology', status: 'Verified', date: 'Jan 10, 2026' },
];

export default function App() {
  const [role, setRole] = useState<Role>('patient');
  const [patientState, setPatientState] = useState<PatientState>('landing');
  const [doctorState, setDoctorState] = useState<DoctorState>('dashboard');
  const [adminState, setAdminState] = useState<AdminState>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  
  // App-wide State
  const [loans, setLoans] = useState<Loan[]>(INITIAL_LOANS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [treatmentPlan, setTreatmentPlan] = useState<any>(null);
  const [selectedPatientForDoctor, setSelectedPatientForDoctor] = useState<any>(null);
  const [selectedLoanForAdmin, setSelectedLoanForAdmin] = useState<any>(null);
  const [selectedDoctorForAdmin, setSelectedDoctorForAdmin] = useState<any>(null);

  const [patientProfile, setPatientProfile] = useState<any>(null);

  // --- ACTIONS ---

  const addLoan = (newLoan: Omit<Loan, 'id' | 'status' | 'date'>) => {
    const loan: Loan = {
      ...newLoan,
      id: `L-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setLoans(prev => [loan, ...prev]);
    toast.success('Treatment plan sent to patient and financing pipeline.');
  };

  const updateLoanStatus = (id: string, newStatus: Loan['status']) => {
    setLoans(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    toast.info(`Loan ${id} status updated to ${newStatus}`);
  };

  const verifyDoctor = (id: string) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, status: 'Verified' } : d));
    toast.success('Doctor credentials verified successfully.');
  };

  // --- NAVIGATION ---

  const handleStartPatientFlow = () => setPatientState('onboarding');
  
  const handleFinishPatientOnboarding = (profile: any) => {
    setPatientProfile(profile);
    setPatientState('browsing');
    toast.success(`Welcome ${profile.name}! Let's find you a specialist.`);
  };

  const handleSelectDoctor = (doc: any) => {
    setSelectedDoctor(doc);
    setPatientState('waiting');
  };
  
  const handleQuickPortalAccess = () => {
    setRole('patient');
    setPatientState('dashboard');
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handlePortalLogin = (newRole: Role) => {
    setRole(newRole);
    setIsLoggedIn(true);
    setShowLogin(false);
    if (newRole === 'patient') setPatientState('dashboard');
    if (newRole === 'doctor') setDoctorState('dashboard');
    if (newRole === 'admin') setAdminState('dashboard');
    toast.success(`Welcome back to the ${newRole} portal!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLogin(false);
    setPatientState('landing');
    setRole('patient');
    setPatientProfile(null);
  };

  const handleJoinConsult = () => setPatientState('teleconsult');
  const handleFinishConsult = () => setPatientState('plan');
  const handleApplyFinancing = (plan: any) => {
    setTreatmentPlan(plan);
    setPatientState('loan');
  };
  const handleLoanSuccess = () => {
    addLoan({
      patient: patientProfile?.name || 'John Doe (You)',
      amount: `₹${(treatmentPlan?.cost / 100000).toFixed(1)}L`,
      numericAmount: treatmentPlan?.cost || 120000,
      doctor: selectedDoctor?.name || 'Dr. Sarah Wilson',
      risk: 'Low',
      aiReport: treatmentPlan?.aiReport,
      kycDocs: [
        { name: 'Aadhar_KYC.pdf', size: '1.2 MB', verified: true },
        { name: 'PAN_Card.png', size: '0.8 MB', verified: true }
      ],
      medicalDocs: [
        { name: 'Surgery_Consent.pdf', type: 'System generated' }
      ]
    });
    setPatientState('success');
  };
  
  const handleGoToPatientDashboard = () => {
    setRole('patient');
    setPatientState('dashboard');
  };
  
  const handleStartOnboarding = () => {
    setRole('patient');
    setPatientState('onboarding');
    setShowLogin(false);
  };

  const handleStartDoctorOnboarding = () => {
    setRole('doctor');
    setPatientState('onboarding'); // Using patientState as navigation state here
    setShowLogin(false);
  };

  const handleFinishDoctorOnboarding = () => {
    setRole('doctor');
    setDoctorState('dashboard');
    setPatientState('landing');
    setIsLoggedIn(true);
    toast.success('Doctor profile submitted for verification!');
  };

  // Expose to window for quick access from landing
  useEffect(() => {
    (window as any).goToDashboard = handleGoToPatientDashboard;
    return () => { delete (window as any).goToDashboard; };
  }, []);

  const handleOpenBuilder = () => setDoctorState('builder');
  const handleCloseBuilder = () => setDoctorState('dashboard');
  
  const handleViewPatientDetail = (patient: any) => {
    setSelectedPatientForDoctor(patient);
    setDoctorState('patient_detail');
  };

  const handleViewLoanDetailAdmin = (loan: any) => {
    setSelectedLoanForAdmin(loan);
    setAdminState('loan_detail');
  };

  const handleViewDoctorDetailAdmin = (doctor: any) => {
    setSelectedDoctorForAdmin(doctor);
    setAdminState('doctor_detail');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Toaster position="top-center" richColors />
      
      <div className="max-w-[1920px] mx-auto">
        {showLogin ? (
          <LoginPortal 
            onLogin={handlePortalLogin} 
            onBack={() => setShowLogin(false)} 
            onStartOnboarding={handleStartOnboarding}
          />
        ) : (
          <>
            {role === 'patient' && (
              <>
                {patientState === 'landing' && (
                  <MarketingLanding 
                    onStart={handleStartPatientFlow} 
                    onLoginRequest={() => setShowLogin(true)} 
                    onStartOnboarding={handleStartDoctorOnboarding}
                  />
                )}
                {patientState === 'onboarding' && (
                  <PatientOnboarding onComplete={handleFinishPatientOnboarding} onBack={() => setPatientState('landing')} />
                )}
                {patientState !== 'landing' && patientState !== 'onboarding' && patientState !== 'teleconsult' && patientState !== 'dashboard' && (
                  <div className="min-h-screen bg-slate-50">
                    <nav className="bg-white/95 backdrop-blur-xl border-b-2 border-slate-100 px-8 py-5 flex justify-between items-center sticky top-0 z-50 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)]">
                      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setPatientState('landing')}>
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">M</div>
                        <span className="font-black text-xl tracking-tight text-slate-900">DoctorsMate</span>
                      </div>
                      <div className="flex items-center gap-6">
                        <button 
                          onClick={() => setPatientState('dashboard')}
                          className="px-6 py-3 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 hover:text-blue-600 transition-all flex items-center gap-2 border border-transparent hover:border-slate-100"
                        >
                          <LayoutDashboard size={16} /> Dashboard
                        </button>
                        <div className="h-6 w-px bg-slate-100" />
                        <button onClick={handleLogout} className="w-12 h-12 hover:bg-rose-50 rounded-2xl transition-all text-slate-400 hover:text-rose-600 flex items-center justify-center border border-transparent hover:border-rose-100">
                          <LogOut size={22} />
                        </button>
                      </div>
                    </nav>
                    <div className="pb-24">
                      {patientState === 'browsing' && <DoctorBrowsing onSelect={handleSelectDoctor} />}
                      {patientState === 'waiting' && <WaitingRoom onJoin={handleJoinConsult} />}
                      {patientState === 'plan' && <TreatmentPlan onApply={handleApplyFinancing} profile={patientProfile} />}
                      {patientState === 'loan' && <LoanApplication onSuccess={handleLoanSuccess} profile={patientProfile} />}
                      {patientState === 'success' && <SuccessScreen onDashboard={handleGoToPatientDashboard} />}
                    </div>
                  </div>
                )}
                {patientState === 'dashboard' && <PatientPortal loans={loans} onLogout={handleLogout} profile={patientProfile} />}
                {patientState === 'teleconsult' && <TeleconsultUI onFinish={handleFinishConsult} />}
              </>
            )}

            {role === 'doctor' && (
              <>
                {patientState === 'onboarding' ? (
                  <DoctorOnboarding onComplete={handleFinishDoctorOnboarding} onBack={() => { setRole('patient'); setPatientState('landing'); }} />
                ) : (
                  <div className="min-h-screen bg-white">
                    <div className="flex">
                      <div className="w-72 border-r-2 border-slate-50 min-h-screen p-8 hidden lg:block sticky top-0 h-screen bg-white shadow-[10px_0_40px_-20px_rgba(0,0,0,0.05)]">
                        <div className="flex items-center gap-3 mb-12">
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">M</div>
                          <span className="font-black text-xl tracking-tighter text-slate-900">DoctorsMate</span>
                        </div>
                        <nav className="space-y-2">
                          <button 
                            onClick={() => setDoctorState('dashboard')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <Activity size={20} /> Dashboard
                          </button>
                          <button 
                            onClick={() => setDoctorState('patients')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'patients' || doctorState === 'patient_detail' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <Users size={20} /> Patients
                          </button>
                          <button 
                            onClick={() => setDoctorState('schedule')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'schedule' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <Calendar size={20} /> Schedule
                          </button>
                          <button 
                            onClick={() => setDoctorState('verification')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'verification' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <ShieldCheck size={20} /> Verification
                          </button>
                          <button 
                            onClick={() => setDoctorState('profile')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'profile' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <User size={20} /> My Profile
                          </button>
                          <button 
                            onClick={() => setDoctorState('earnings')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-all ${doctorState === 'earnings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
                          >
                            <DollarSign size={20} /> Earnings
                          </button>
                        </nav>

                        <div className="mt-auto pt-10">
                          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all">
                            <LogOut size={20} /> Logout
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 bg-white">
                        {doctorState === 'dashboard' && (
                          <DoctorDashboard 
                            onCreatePlan={handleOpenBuilder} 
                            onViewPatient={handleViewPatientDetail}
                            loans={loans.filter(l => l.doctor === 'Dr. Sarah Wilson')}
                          />
                        )}
                        {doctorState === 'builder' && (
                          <PlanBuilder onBack={handleCloseBuilder} onSend={addLoan} />
                        )}
                        {doctorState === 'patients' && (
                          <PatientsListView 
                            loans={loans.filter(l => l.doctor === 'Dr. Sarah Wilson')}
                            onViewPatient={handleViewPatientDetail}
                          />
                        )}
                        {doctorState === 'patient_detail' && (
                          <PatientDetailView 
                            patient={selectedPatientForDoctor} 
                            onBack={() => setDoctorState('dashboard')} 
                          />
                        )}
                        {doctorState === 'verification' && <VerificationStatusView />}
                        {doctorState === 'schedule' && <ScheduleView loans={loans.filter(l => l.doctor === 'Dr. Sarah Wilson')} />}
                        {doctorState === 'profile' && <DoctorProfileView />}
                        {doctorState === 'earnings' && <DoctorEarningsView loans={loans} />}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {role === 'admin' && (
              <div className="flex">
                <div className="w-72 border-r-2 border-slate-50 min-h-screen p-8 hidden lg:block sticky top-0 h-screen bg-white shadow-[10px_0_40px_-20px_rgba(0,0,0,0.05)]">
                  <div className="flex items-center gap-3 mb-12">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">M</div>
                    <span className="font-black text-xl tracking-tighter text-slate-900 leading-none">Admin Console</span>
                  </div>
                  <nav className="space-y-2 flex-1">
                    <button onClick={() => setAdminState('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${adminState === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}><Activity size={20} /> Dashboard</button>
                    <button onClick={() => setAdminState('doctors')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${adminState === 'doctors' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}><Users size={20} /> Doctors</button>
                    <button onClick={() => setAdminState('risk')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${adminState === 'risk' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}><ShieldCheck size={20} /> Risk Management</button>
                    <button onClick={() => setAdminState('earnings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${adminState === 'earnings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}><DollarSign size={20} /> Financials</button>
                  </nav>
                  
                  <div className="pt-10">
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all">
                      <LogOut size={20} /> Logout
                    </button>
                  </div>
                </div>
                <div className="flex-1 bg-slate-50 min-h-screen">
                  {adminState === 'dashboard' && <AdminDashboard loans={loans} doctors={doctors} onUpdateLoanStatus={updateLoanStatus} onVerifyDoctor={verifyDoctor} onViewLoan={handleViewLoanDetailAdmin} onViewDoctor={handleViewDoctorDetailAdmin} />}
                  {adminState === 'doctors' && <DoctorsQueueView doctors={doctors} onVerifyDoctor={verifyDoctor} onViewDoctor={handleViewDoctorDetailAdmin} />}
                  {adminState === 'risk' && <RiskManagementView loans={loans} onViewLoan={handleViewLoanDetailAdmin} />}
                  {adminState === 'earnings' && <AdminEarningsView loans={loans} doctors={doctors} onViewDoctor={handleViewDoctorDetailAdmin} />}
                  {adminState === 'loan_detail' && <LoanDetailView loan={selectedLoanForAdmin} onBack={() => setAdminState('dashboard')} onUpdateStatus={updateLoanStatus} />}
                  {adminState === 'doctor_detail' && <DoctorDetailView doctor={selectedDoctorForAdmin} onBack={() => setAdminState('dashboard')} onVerify={verifyDoctor} />}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

}
