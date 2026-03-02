import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, CreditCard, FolderOpen, User, Search, Calendar, 
  Clock, ShieldCheck, Zap, FileText, Download, Share2, 
  ChevronRight, ChevronLeft, Plus, Activity, Bell, Settings, LogOut,
  Video, BrainCircuit, Star, MapPin, ArrowRight, CheckCircle2,
  AlertCircle, Upload, Phone, Menu, X, LayoutDashboard,
  Shield, TrendingUp, Wallet, ArrowUpRight, Lock, 
  Sparkles, History, MoreVertical, MoreHorizontal, CreditCard as CardIcon,
  Fingerprint, FileUp, Smartphone, Info, Check, MessageSquare,
  Stethoscope, Heart, Thermometer, Pill, Microscope, Clipboard,
  Mail, Building, CreditCard as PaymentIcon
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { AppointmentListView } from './AppointmentSystem';
import { MedicalRecordsVault } from './MedicalRecordsVault';
import { EMIRepaymentDashboard } from './EMIRepayment';
import { HealthSummaryDashboard } from './HealthSummary';

// --- TYPES ---
interface Loan {
  id: string;
  patient: string;
  amount: string;
  numericAmount: number;
  doctor: string;
  risk: 'Low' | 'Medium' | 'High';
  status: 'pending' | 'review' | 'approved' | 'disbursed';
  date: string;
  kycDocs?: { name: string, size: string, verified: boolean, type: string }[];
  medicalDocs?: { name: string, size: string, verified: boolean, type: string }[];
}

const EXPENSE_DATA = [
  { name: 'Surgery Fee', value: 65000, color: '#2563eb' },
  { name: 'Hospital Stay', value: 25000, color: '#3b82f6' },
  { name: 'Medicines', value: 15000, color: '#60a5fa' },
  { name: 'Diagnostics', value: 15000, color: '#93c5fd' },
];

const RECOVERY_DATA = [
  { day: 'Day 1', progress: 10 },
  { day: 'Day 3', progress: 25 },
  { day: 'Day 7', progress: 45 },
  { day: 'Day 14', progress: 65 },
  { day: 'Day 21', progress: 85 },
  { day: 'Today', progress: 92 },
];

// --- PORTAL COMPONENT ---
export const PatientPortal = ({ loans, onLogout, profile }: { loans: Loan[], onLogout: () => void, profile?: any }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'financing' | 'documents' | 'appointments' | 'health' | 'profile'>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [kycProgress, setKycProgress] = useState(85);
  const [showChat, setShowChat] = useState(false);
  
  const myLoan = useMemo(() => loans.find(l => l.patient.includes('You')) || loans[0], [loans]);

  const displayName = profile?.name || 'John Doe';
  const displayAvatar = profile?.avatar || "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100";
  const displayEmail = profile?.email || 'john.doe@example.com';
  const displayPhone = profile?.phone || '+91 98765 43210';

  const sidebarItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'financing', label: 'Smart Finance', icon: <Wallet size={20} /> },
    { id: 'health', label: 'Recovery Hub', icon: <Activity size={20} /> },
    { id: 'documents', label: 'Medical Vault', icon: <FolderOpen size={20} /> },
    { id: 'appointments', label: 'Consultations', icon: <Calendar size={20} /> },
    { id: 'profile', label: 'My Profile', icon: <User size={20} /> },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'disbursed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'approved': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'review': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="flex h-screen bg-[#FDFDFF] overflow-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-80 flex-col bg-white border-r-2 border-slate-50 p-8 shadow-[10px_0_40px_-20px_rgba(0,0,0,0.05)] z-50">
        <div className="flex items-center gap-4 mb-16 px-2">
          <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-200">M</div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">DoctorsMate</span>
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-1.5">Elite Health Portal</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-bold text-sm transition-all duration-500 group relative text-left",
                activeTab === item.id 
                  ? "bg-blue-600 text-white shadow-[0_20px_40px_-10px_rgba(37,99,235,0.3)]" 
                  : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <span className={cn(
                "transition-all duration-500",
                activeTab === item.id ? "scale-110 rotate-0" : "group-hover:scale-110 group-hover:-rotate-6"
              )}>
                {item.icon}
              </span>
              <span className="tracking-tight">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeGlow"
                  className="absolute inset-0 bg-blue-600 rounded-[1.5rem] -z-10 opacity-100"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-slate-50 mt-auto">
          
          
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 group-hover:bg-red-100 transition-colors">
              <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            </div>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-[#FDFDFF]">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-3xl border-b-2 border-slate-50 px-10 py-7 flex justify-between items-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"><Menu /></button>
            <span className="font-black text-xl tracking-tighter">DoctorsMate</span>
          </div>
          
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'financing' && 'Financial Health'}
              {activeTab === 'health' && 'Recovery Hub'}
              {activeTab === 'documents' && 'Medical Records'}
              {activeTab === 'appointments' && 'Schedule'}
              {activeTab === 'profile' && 'My Account'}
            </h1>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Portal Status: Secured & Encrypted
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-slate-50 rounded-[1.25rem] px-5 py-2.5 border border-slate-100 focus-within:border-blue-300 focus-within:bg-white transition-all shadow-sm">
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Search records, docs..." className="bg-transparent border-none outline-none text-xs font-bold px-4 w-52 placeholder:text-slate-300" />
            </div>
            
            <div className="flex items-center gap-3">
              <button className="w-12 h-12 bg-white rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm relative group">
                <Bell size={20} className="group-hover:rotate-12 transition-transform" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              </button>
              
              <div className="h-10 w-[1px] bg-slate-100 mx-2" />
              
              <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('profile')}>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-black text-slate-900 leading-none">{displayName}</p>
                  <p className="text-[10px] font-bold text-blue-600 mt-1">Verified Patient</p>
                </div>
                <div className="w-12 h-12 rounded-2xl border-2 border-white shadow-xl shadow-blue-100/50 overflow-hidden ring-1 ring-slate-100 transition-all group-hover:ring-blue-500">
                  <img src={displayAvatar} alt="Profile" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-10 pb-32 max-w-7xl mx-auto space-y-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-12">
                  {/* Top Stats - Modern Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <Card className="lg:col-span-2 p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm relative overflow-hidden group">
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-12">
                          <div>
                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3">Approved Healthcare Limit</p>
                            <h3 className="text-5xl font-black text-slate-900 tracking-tighter">₹2,50,000</h3>
                          </div>
                          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 transition-all group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-12">
                            <Zap size={24} className="text-blue-600 group-hover:text-white" />
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                          <div className="space-y-5">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                              <span className="text-sm font-bold text-slate-600">₹1,20,000 Utilized <span className="text-slate-400 font-medium">(Active Surgery)</span></span>
                            </div>
                            <div className="flex gap-2">
                              <Badge variant="info" className="bg-blue-50 text-blue-700 border-blue-100 px-3 py-1 font-bold text-[9px] lowercase first-letter:uppercase tracking-normal">0% EMI Active</Badge>
                              <Badge variant="success" className="bg-emerald-50 text-emerald-700 border-emerald-100 px-3 py-1 font-bold text-[9px] lowercase first-letter:uppercase tracking-normal">Instant Pay</Badge>
                            </div>
                          </div>
                          <Button variant="primary" className="rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 px-6 h-12 shadow-lg shadow-blue-100 active:scale-95 transition-all">Increase Limit</Button>
                        </div>
                      </div>
                      <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </Card>

                    <Card className="p-8 bg-white border-slate-100 rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.03)] flex flex-col justify-between group">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <Activity size={24} />
                          </div>
                          <p className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest">On Track</p>
                        </div>
                        <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Health Recovery</h4>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">92%</p>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Post-surgery recovery is optimal. Follow-up in 4 days.</p>
                      </div>
                      <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-2">
                        <TrendingUp size={14} className="text-emerald-500" />
                        <span className="text-[11px] font-bold text-emerald-600">+12% from last week</span>
                      </div>
                    </Card>

                    <Card className="p-8 bg-slate-900 text-white border-none rounded-[2.5rem] shadow-2xl shadow-slate-200 flex flex-col justify-between group">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 bg-white/10 text-blue-400 rounded-2xl flex items-center justify-center backdrop-blur-md group-hover:rotate-12 transition-transform duration-500">
                            <Clock size={24} />
                          </div>
                        </div>
                        <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Next EMI Due</h4>
                        <p className="text-3xl font-black tracking-tight">₹10,000</p>
                        <p className="text-xs text-slate-400 mt-2 font-medium">March 15, 2026 (Auto-pay active)</p>
                      </div>
                      <button className="w-full h-12 mt-6 bg-blue-600 text-white rounded-xl font-black text-xs hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-600/30">Make Payment</button>
                    </Card>
                  </div>

                  {/* Applied Loan Status - NEW SECTION */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Applied Loan Status</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <Card className="p-8 bg-white border-slate-50 rounded-[2.5rem] shadow-sm relative overflow-hidden group">
                          <div className="flex justify-between items-start mb-8 relative z-10">
                             <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                                   <FileText size={20} />
                                </div>
                                <div>
                                   <h4 className="text-lg font-black text-slate-900">Case #TMS-9021</h4>
                                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Knee Replacement Surgery</p>
                                </div>
                             </div>
                             <Badge className={cn("px-4 py-1.5 font-black text-[9px] uppercase tracking-widest", getStatusColor(myLoan?.status || 'review'))}>
                                {myLoan?.status?.toUpperCase() || 'IN REVIEW'}
                             </Badge>
                          </div>
                          
                          <div className="space-y-6 relative z-10">
                             <div className="flex justify-between items-center text-sm">
                                <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Requested Amount</span>
                                <span className="font-black text-slate-900">₹{myLoan?.numericAmount.toLocaleString() || '1,20,000'}</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Interest Rate</span>
                                <span className="font-black text-emerald-600">0% (Limited Offer)</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Tenure</span>
                                <span className="font-black text-slate-900">12 Months EMI</span>
                             </div>
                             
                             <div className="pt-6 border-t border-slate-50">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Verification Steps</p>
                                <div className="flex gap-2">
                                   <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                                   <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                                   <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                                   <div className="w-1 h-1 bg-blue-500 animate-pulse rounded-full" />
                                   <div className="w-1 h-1 bg-slate-200 rounded-full" />
                                </div>
                             </div>
                          </div>
                          <div className="absolute right-0 bottom-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                             <TrendingUp size={120} />
                          </div>
                       </Card>

                       <Card className="p-8 bg-emerald-600 text-white border-none rounded-[2.5rem] shadow-xl shadow-emerald-100 flex flex-col justify-between">
                          <div>
                             <h4 className="text-xl font-black mb-2 tracking-tight">Fast-Track Disbursement</h4>
                             <p className="text-emerald-50 text-xs font-bold leading-relaxed mb-8">Complete your final E-Mandate to release the remaining ₹50,000 to the hospital.</p>
                             <div className="flex items-center gap-4 bg-white/10 p-5 rounded-2xl border border-white/10">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                                   <ShieldCheck size={20} />
                                </div>
                                <div>
                                   <p className="text-[10px] font-black text-emerald-200 uppercase tracking-widest">Security Level</p>
                                   <p className="text-sm font-black italic">Bank-Grade Verification</p>
                                </div>
                             </div>
                          </div>
                          <Button className="w-full h-14 mt-8 bg-white text-emerald-600 font-black rounded-2xl border-none hover:bg-emerald-50 shadow-2xl">
                             Resume Verification
                          </Button>
                       </Card>
                    </div>
                  </div>

                  {/* Main Grid Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Recovery Insights */}
                    <Card className="lg:col-span-2 p-10 bg-white border-none shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] rounded-[3rem]">
                      <div className="flex justify-between items-center mb-10">
                        <div>
                          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Recovery Progress</h3>
                          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Medical Milestone Tracking</p>
                        </div>
                        <div className="flex gap-2">
                          <Badge className="bg-blue-50 text-blue-600 border-none px-4 py-2 font-bold">Orthopedics</Badge>
                          <Badge className="bg-slate-50 text-slate-500 border-none px-4 py-2 font-bold">Case #TMS-9021</Badge>
                        </div>
                      </div>

                      <div className="h-[300px] w-full mb-10">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={RECOVERY_DATA}>
                            <defs>
                              <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={10} />
                            <YAxis hide />
                            <Tooltip 
                              cursor={{stroke: '#2563eb', strokeWidth: 2}}
                              contentStyle={{ borderRadius: '1.25rem', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '12px 16px' }}
                            />
                            <Area type="monotone" dataKey="progress" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorProgress)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>

                      
                    </Card>

                    {/* Quick Appointments */}
                    <div className="space-y-8">
                       <div className="flex justify-between items-center px-2">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Active Team</h3>
                        <button className="text-blue-600 font-black text-xs hover:underline">View All</button>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { name: 'Dr. Sarah Wilson', role: 'Surgeon', time: 'Tomorrow, 10 AM', img: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=100', status: 'Online' },
                          { name: 'Dr. Michael Chen', role: 'Physiotherapist', time: 'Mar 18, 04 PM', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100', status: 'In Clinic' },
                        ].map((doc, i) => (
                          <Card key={i} className="p-6 bg-white border-slate-50 hover:shadow-2xl hover:border-blue-100 transition-all duration-500 cursor-pointer group rounded-[2rem]">
                            <div className="flex items-center gap-5">
                              <div className="relative">
                                <img src={doc.img} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-50 group-hover:ring-blue-100 transition-all" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors">{doc.name}</h4>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.role} • {doc.status}</p>
                                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl w-fit">
                                  <Calendar size={14} className="text-blue-600" />
                                  {doc.time}
                                </div>
                              </div>
                              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                <Video size={18} />
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>

                      {/* Smart Health Alert */}
                      <Card className="p-8 bg-amber-50 border-amber-100 rounded-[2.5rem] relative overflow-hidden">
                        <div className="relative z-10 flex gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm shrink-0">
                            <Info size={24} />
                          </div>
                          <div>
                            <h4 className="text-base font-black text-amber-900">Smart Alert</h4>
                            <p className="text-xs font-bold text-amber-700 leading-relaxed mt-1">Remember to upload your post-op reports for AI-based recovery calibration.</p>
                            <button className="mt-4 text-[10px] font-black text-white bg-amber-600 px-4 py-2 rounded-xl uppercase tracking-widest hover:bg-amber-700 transition-colors">Upload Now</button>
                          </div>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-200/50 rounded-full blur-2xl" />
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'financing' && (
                <EMIRepaymentDashboard />
              )}

              {activeTab === 'health' && (
                <HealthSummaryDashboard />
              )}

              {activeTab === 'documents' && (
                <MedicalRecordsVault />
              )}

              {activeTab === 'appointments' && (
                <AppointmentListView />
              )}

              {activeTab === 'profile' && (
                <div className="space-y-12">
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                      <div className="lg:col-span-2 space-y-10">
                         {/* Personal Info */}
                         <Card className="p-10 bg-white border-none shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] rounded-[3rem]">
                            <div className="flex justify-between items-center mb-10">
                               <h3 className="text-2xl font-black text-slate-900 tracking-tight">Personal Information</h3>
                               <Button size="sm" variant="outline" className="rounded-xl h-10 px-4">Edit Profile</Button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                               <div className="space-y-6">
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                        <User size={18} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</p>
                                        <p className="text-sm font-black text-slate-900">{displayName}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                                        <Mail size={18} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</p>
                                        <p className="text-sm font-black text-slate-900">{displayEmail}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                                        <Phone size={18} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</p>
                                        <p className="text-sm font-black text-slate-900">{displayPhone}</p>
                                     </div>
                                  </div>
                               </div>
                               
                               <div className="space-y-6">
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                                        <MapPin size={18} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Residence</p>
                                        <p className="text-sm font-black text-slate-900 leading-relaxed">{profile?.address || 'Flat 402, Green Glen Layout, Bellandur, Bangalore'}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                                        <Building size={18} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity ID</p>
                                        <p className="text-sm font-black text-slate-900">{profile?.idType || 'Aadhar'}: {profile?.idNumber || '**** **** 4455'}</p>
                                     </div>
                                  </div>
                               </div>
                            </div>
                         </Card>

                         {/* Saved Payment Methods */}
                         <Card className="p-10 bg-white border-none shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] rounded-[3rem]">
                            <div className="flex justify-between items-center mb-10">
                               <h3 className="text-2xl font-black text-slate-900 tracking-tight">Payment Methods</h3>
                               <Button size="sm" variant="outline" className="rounded-xl h-10 px-4 flex gap-2">
                                  <Plus size={16} /> Add New
                               </Button>
                            </div>
                            
                            <div className="space-y-4">
                               {[
                                 { type: 'Primary Account', label: 'HDFC Bank - Savings', info: 'Acc ending in 8921', icon: <Building size={20} />, active: true },
                                 { type: 'Credit Card', label: 'ICICI Amazon Pay', info: 'Visa ending in 4455', icon: <PaymentIcon size={20} />, active: false },
                               ].map((method, i) => (
                                 <div key={i} className={cn(
                                   "flex items-center justify-between p-6 rounded-[2rem] border transition-all duration-300 group cursor-pointer",
                                   method.active ? "bg-blue-50/50 border-blue-200" : "bg-white border-slate-50 hover:bg-slate-50"
                                 )}>
                                    <div className="flex items-center gap-6">
                                       <div className={cn(
                                         "w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm",
                                         method.active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                                       )}>
                                          {method.icon}
                                       </div>
                                       <div>
                                          <p className="text-base font-black text-slate-900">{method.label}</p>
                                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{method.type} • {method.info}</p>
                                       </div>
                                    </div>
                                    {method.active ? (
                                      <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[8px] px-3 py-1">DEFAULT</Badge>
                                    ) : (
                                      <button className="text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                         <MoreHorizontal size={20} />
                                      </button>
                                    )}
                                 </div>
                               ))}
                            </div>
                         </Card>
                      </div>

                      <div className="space-y-10">
                         {/* KYC Checklist */}
                         <Card className="p-8 bg-slate-900 text-white border-none rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10">
                               <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-3">
                                  <ShieldCheck size={24} className="text-blue-400" /> KYC Checklist
                               </h3>
                               <div className="space-y-5">
                                  {[
                                    { task: 'Identity Verification (PAN)', done: true },
                                    { task: 'Address Proof (Aadhar)', done: true },
                                    { task: 'Selfie Liveness Check', done: true },
                                    { task: 'Income Proof Upload', done: false },
                                    { task: 'E-Mandate Setup', done: false },
                                  ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4 group/step cursor-pointer">
                                       <div className={cn(
                                         "w-6 h-6 rounded-lg flex items-center justify-center border transition-all",
                                         step.done ? "bg-emerald-500 border-emerald-500 text-white" : "border-white/20 text-transparent"
                                       )}>
                                          <Check size={14} />
                                       </div>
                                       <span className={cn("text-xs font-bold", step.done ? "text-slate-400 line-through" : "text-white")}>{step.task}</span>
                                    </div>
                                  ))}
                               </div>
                               <div className="mt-10 pt-8 border-t border-white/10">
                                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Overall KYC Progress</p>
                                  <div className="flex items-center gap-4">
                                     <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-[85%] bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                     </div>
                                     <span className="text-xs font-black text-white">85%</span>
                                  </div>
                               </div>
                               <Button className="w-full h-12 mt-8 bg-blue-600 text-white rounded-xl font-black text-xs hover:bg-blue-500 border-none transition-all shadow-lg shadow-blue-600/30">
                                  Complete Pending Tasks
                               </Button>
                            </div>
                            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl" />
                         </Card>

                         {/* Account Security */}
                         <Card className="p-8 bg-white border-slate-100 rounded-[2.5rem] shadow-xl">
                            <h4 className="text-base font-black text-slate-900 mb-6 flex items-center gap-2">
                               <Lock size={18} className="text-blue-600" /> Security
                            </h4>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-blue-600 shadow-sm">
                                        <Fingerprint size={16} />
                                     </div>
                                     <span className="text-xs font-black text-slate-700">Two-Factor Auth</span>
                                  </div>
                                  <Badge className="bg-emerald-50 text-emerald-600 border-none px-3 py-1 font-black text-[8px]">ACTIVE</Badge>
                               </div>
                               <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:bg-slate-50 transition-all cursor-pointer">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                                        <History size={16} />
                                     </div>
                                     <span className="text-xs font-black text-slate-700">Login Activity</span>
                                  </div>
                                  <ChevronRight size={16} className="text-slate-300" />
                               </div>
                               <button className="w-full text-center py-4 text-xs font-black text-blue-600 hover:bg-blue-50 rounded-2xl transition-all">
                                  Change Account Password
                               </button>
                            </div>
                         </Card>
                      </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Chat Button */}
        <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-4">
           <AnimatePresence>
             {showChat && (
               <motion.div
                 initial={{ opacity: 0, scale: 0.9, y: 20 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.9, y: 20 }}
                 className="w-96 h-[500px] bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col"
               >
                 <div className="p-8 bg-blue-600 text-white">
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="text-xl font-black tracking-tight">Medical Concierge</h4>
                       <button onClick={() => setShowChat(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><X size={20} /></button>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                          <Stethoscope size={20} />
                       </div>
                       <div>
                          <p className="text-xs font-bold text-blue-100">AI Assistant</p>
                          <p className="text-sm font-black">Ready to help you</p>
                       </div>
                    </div>
                 </div>
                 <div className="flex-1 p-8 overflow-y-auto space-y-6">
                    <div className="bg-slate-50 p-5 rounded-[1.75rem] rounded-tl-none border border-slate-100">
                       <p className="text-sm font-bold text-slate-700 leading-relaxed">Hello John! I'm your health concierge. How can I assist you with your recovery or financing today?</p>
                    </div>
                    <div className="flex flex-col gap-2">
                       <button className="text-left p-4 bg-white border border-slate-100 rounded-2xl text-xs font-black text-blue-600 hover:bg-blue-50 transition-all">Check EMI status</button>
                       <button className="text-left p-4 bg-white border border-slate-100 rounded-2xl text-xs font-black text-blue-600 hover:bg-blue-50 transition-all">Next physio session info</button>
                       <button className="text-left p-4 bg-white border border-slate-100 rounded-2xl text-xs font-black text-blue-600 hover:bg-blue-50 transition-all">Download insurance NOC</button>
                    </div>
                 </div>
                 <div className="p-8 border-t border-slate-50">
                    <div className="flex gap-2">
                       <input type="text" placeholder="Type your message..." className="flex-1 bg-slate-50 border-none rounded-xl px-5 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                       <button className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-500 transition-all shadow-lg shadow-blue-200">
                          <ArrowRight size={20} />
                       </button>
                    </div>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
           
           <button 
             onClick={() => setShowChat(!showChat)}
             className="w-20 h-20 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-200 hover:scale-105 active:scale-95 transition-all duration-300 relative group"
           >
             <div className="absolute inset-0 bg-blue-600 rounded-[2rem] animate-ping opacity-20 group-hover:opacity-40" />
             <MessageSquare size={32} />
           </button>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[60] lg:hidden"
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 bg-white z-[70] lg:hidden p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-16">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">M</div>
                   <span className="text-xl font-black tracking-tighter">DoctorsMate</span>
                 </div>
                 <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl"><X /></button>
              </div>
              
              <nav className="flex-1 space-y-2">
                {sidebarItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setIsSidebarOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-sm transition-all text-left",
                      activeTab === item.id 
                        ? "bg-blue-600 text-white shadow-xl shadow-blue-100" 
                        : "text-slate-400 hover:bg-slate-50"
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </nav>

              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-4 px-6 py-10 text-slate-400 font-black text-sm border-t border-slate-50"
              >
                <LogOut size={20} />
                Logout
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

function Filter(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}
