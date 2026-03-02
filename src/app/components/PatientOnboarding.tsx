import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Mail, Phone, MapPin, Calendar, 
  ShieldCheck, ArrowRight, ChevronLeft,
  Upload, CheckCircle2, Heart, Activity,
  Lock, Zap, Sparkles, CreditCard, Landmark,
  Smartphone, Fingerprint, Camera, Info,
  Thermometer, Pill, AlertCircle, FileText, Shield,
  DollarSign
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PatientOnboardingProps {
  onComplete: (data: any) => void;
  onBack: () => void;
}

export const PatientOnboarding = ({ onComplete, onBack }: PatientOnboardingProps) => {
  const [step, setStep] = useState(0);
  const steps = ["Personal Hub", "Medical Profile", "Identity Vault", "Ready for Care"];
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    allergies: '',
    address: '',
    requiredAmount: '150000',
    idType: 'Aadhar',
    idNumber: '',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200'
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const handleFinish = () => {
    onComplete(formData);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] flex flex-col items-center py-12 px-6 font-sans selection:bg-blue-100">
      <div className="max-w-5xl w-full">
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors group"
          >
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Home</span>
          </button>
          
          <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secured by AES-256 Encryption</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Vision & Progress */}
          <div className="lg:col-span-4 space-y-12 lg:sticky lg:top-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-blue-100">
                <Sparkles size={14} /> Patient Onboarding
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
                Your Health, <br />
                <span className="text-blue-600 font-black italic">Simplified.</span>
              </h2>
              <p className="text-lg text-slate-500 font-bold leading-relaxed">
                Create your global health hub in minutes. Connect with top specialists and activate 0% EMI financing.
              </p>
            </div>

            <div className="space-y-4">
              {steps.map((label, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                   <div className={cn(
                     "w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-all duration-500",
                     step === idx ? "bg-blue-600 text-white shadow-lg shadow-blue-100 scale-110" : 
                     step > idx ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-300"
                   )}>
                     {step > idx ? <Check size={16} /> : `0${idx + 1}`}
                   </div>
                   <div className="flex flex-col">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest transition-colors",
                        step === idx ? "text-blue-600" : "text-slate-400"
                      )}>{label}</span>
                      {step === idx && <motion.span layoutId="activeStep" className="text-xs font-bold text-slate-900">Current Phase</motion.span>}
                   </div>
                </div>
              ))}
            </div>

            <Card className="p-8 bg-slate-900 text-white border-none rounded-[2.5rem] shadow-2xl mt-12 overflow-hidden relative group">
               <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                     <ShieldCheck size={24} className="text-blue-400" />
                  </div>
                  <h4 className="text-lg font-black tracking-tight mb-2">Financing Pre-Check</h4>
                  <p className="text-xs font-bold text-slate-400 leading-relaxed">By completing this profile, you automatically qualify for instant loan pre-approvals up to ₹2.5L.</p>
               </div>
               <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl group-hover:bg-blue-600/40 transition-all duration-700" />
            </Card>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-8">
            <Card className="p-12 rounded-[4rem] border border-slate-50 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.06)] bg-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/30 rounded-full blur-[100px] -mr-32 -mt-32" />
               
               <AnimatePresence mode="wait">
                 {step === 0 && (
                   <motion.div 
                     key="step0"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-10 relative z-10"
                   >
                     <div className="space-y-3">
                       <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Personal Identity</h3>
                       <p className="text-sm font-bold text-slate-400">Let's start with the basics to personalize your care experience.</p>
                     </div>

                     <div className="flex flex-col sm:flex-row gap-10 items-center">
                        <div className="relative group">
                           <div className="w-32 h-32 rounded-[2.5rem] border-4 border-slate-50 overflow-hidden shadow-xl ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                              <ImageWithFallback src={formData.avatar} className="w-full h-full object-cover" />
                           </div>
                           <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 text-white rounded-xl shadow-lg flex items-center justify-center hover:bg-blue-500 transition-colors">
                              <Camera size={18} />
                           </button>
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                           <div className="space-y-1.5">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                              <div className="relative">
                                 <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                 <Input 
                                  placeholder="John Doe" 
                                  className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold text-lg focus:bg-white focus:border-blue-200 transition-all"
                                  value={formData.name}
                                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                                 />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                           <div className="relative">
                              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                              <Input 
                               placeholder="john@example.com" 
                               className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-all"
                               value={formData.email}
                               onChange={(e) => setFormData({...formData, email: e.target.value})}
                              />
                           </div>
                        </div>
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mobile Number</label>
                           <div className="relative">
                              <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                              <Input 
                               placeholder="+91 98765 43210" 
                               className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-all"
                               value={formData.phone}
                               onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              />
                           </div>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date of Birth</label>
                           <div className="relative">
                              <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                              <Input 
                               type="date"
                               className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-all"
                               value={formData.dob}
                               onChange={(e) => setFormData({...formData, dob: e.target.value})}
                              />
                           </div>
                        </div>
                        <div className="space-y-1.5">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                           <select 
                             className="w-full h-16 rounded-2xl bg-slate-50 border border-slate-100 font-bold px-6 focus:bg-white focus:border-blue-200 outline-none appearance-none transition-all"
                             value={formData.gender}
                             onChange={(e) => setFormData({...formData, gender: e.target.value})}
                           >
                             <option value="">Select Gender</option>
                             <option value="Male">Male</option>
                             <option value="Female">Female</option>
                             <option value="Other">Other</option>
                           </select>
                        </div>
                     </div>

                     <div className="pt-6">
                        <Button onClick={nextStep} className="w-full h-18 rounded-[2rem] bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-blue-100 hover:bg-blue-500 active:scale-95 transition-all flex items-center justify-center gap-3 group">
                           Continue to Health Hub <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                     </div>
                   </motion.div>
                 )}

                 {step === 1 && (
                   <motion.div 
                     key="step1"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-10 relative z-10"
                   >
                     <div className="space-y-3">
                       <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Medical Profile</h3>
                       <p className="text-sm font-bold text-slate-400">Essential medical data helps our doctors prepare for your consult better.</p>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Blood Group</label>
                           <div className="grid grid-cols-4 gap-2">
                              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                                <button 
                                  key={bg}
                                  onClick={() => setFormData({...formData, bloodGroup: bg})}
                                  className={cn(
                                    "h-14 rounded-xl font-black text-xs transition-all",
                                    formData.bloodGroup === bg ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                                  )}
                                >{bg}</button>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-4">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Known Allergies</label>
                           <div className="relative">
                              <Pill className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                              <Input 
                               placeholder="e.g. Penicillin, Peanuts" 
                               className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-all"
                               value={formData.allergies}
                               onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                              />
                           </div>
                           <p className="text-[10px] font-bold text-slate-400 ml-1 italic">* AI will cross-reference this during diagnosis</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                        <div className="flex justify-between items-center ml-1">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estimated Procedure Budget</label>
                           <span className="text-xs font-black text-blue-600">₹{(parseInt(formData.requiredAmount || "0") / 100000).toFixed(2)}L</span>
                        </div>
                        <div className="relative">
                           <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <Input 
                             type="number"
                             placeholder="e.g. 1,50,000" 
                             className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-all"
                             value={formData.requiredAmount}
                             onChange={(e) => setFormData({...formData, requiredAmount: e.target.value})}
                           />
                        </div>
                        <div className="flex gap-2">
                           {[50000, 150000, 250000, 500000].map(amt => (
                             <button 
                               key={amt}
                               onClick={() => setFormData({...formData, requiredAmount: amt.toString()})}
                               className={cn(
                                 "flex-1 py-2 rounded-xl text-[9px] font-black transition-all",
                                 formData.requiredAmount === amt.toString() ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                               )}
                             >
                               ₹{(amt/1000).toFixed(0)}K
                             </button>
                           ))}
                        </div>
                     </div>

                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Residential Address</label>
                        <div className="relative">
                           <MapPin className="absolute left-5 top-7 text-slate-300" size={18} />
                           <textarea 
                             placeholder="Street, City, Pincode" 
                             className="w-full h-32 pl-14 pt-6 rounded-[2rem] bg-slate-50 border border-slate-100 font-bold px-6 focus:bg-white focus:border-blue-200 outline-none transition-all resize-none"
                             value={formData.address}
                             onChange={(e) => setFormData({...formData, address: e.target.value})}
                           />
                        </div>
                     </div>

                     <div className="flex gap-4">
                        <Button variant="outline" onClick={prevStep} className="h-18 flex-1 rounded-2xl border-2 font-black text-xs uppercase tracking-widest">Back</Button>
                        <Button onClick={nextStep} className="h-18 flex-[2] rounded-2xl bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-100 group">
                           Step 3: Identity <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                     </div>
                   </motion.div>
                 )}

                 {step === 2 && (
                   <motion.div 
                     key="step2"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-10 relative z-10"
                   >
                     <div className="space-y-3 text-center">
                       <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[1.75rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-50">
                          <Fingerprint size={40} />
                       </div>
                       <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Fintech Identity Vault</h3>
                       <p className="text-sm font-bold text-slate-400 max-w-sm mx-auto">Verify your identity once to unlock instant 0% EMI financing for all procedures.</p>
                     </div>

                     <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                           {['Aadhar', 'PAN', 'Passport'].map(type => (
                             <button 
                               key={type}
                               onClick={() => setFormData({...formData, idType: type})}
                               className={cn(
                                 "h-16 rounded-2xl font-black text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-3",
                                 formData.idType === type ? "bg-slate-900 text-white shadow-xl" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                               )}
                             >
                               {type === 'Aadhar' && <Smartphone size={16} />}
                               {type === 'PAN' && <CreditCard size={16} />}
                               {type === 'Passport' && <Landmark size={16} />}
                               {type}
                             </button>
                           ))}
                        </div>

                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{formData.idType} Number</label>
                           <Input 
                             placeholder={`Enter your ${formData.idType} number`}
                             className="h-18 rounded-2xl bg-slate-50 border-slate-100 font-bold px-8 focus:bg-white transition-all text-center tracking-widest text-lg"
                             value={formData.idNumber}
                             onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                           />
                        </div>

                        <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-slate-100 bg-slate-50 flex flex-col items-center justify-center gap-4 group hover:border-blue-400 hover:bg-white transition-all cursor-pointer">
                           <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-300 group-hover:text-blue-600 transition-colors">
                              <Upload size={32} />
                           </div>
                           <div className="text-center">
                              <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Upload ID Photo</p>
                              <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">PNG, JPG or PDF (Max 5MB)</p>
                           </div>
                        </div>
                     </div>

                     <div className="flex gap-4">
                        <Button variant="outline" onClick={prevStep} className="h-18 flex-1 rounded-2xl border-2 font-black text-xs uppercase tracking-widest">Back</Button>
                        <Button onClick={nextStep} className="h-18 flex-[2] rounded-[2rem] bg-emerald-600 text-white font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-emerald-100">
                           Verify & Secure <ShieldCheck size={18} className="ml-2" />
                        </Button>
                     </div>
                   </motion.div>
                 )}

                 {step === 3 && (
                   <motion.div 
                     key="step3"
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="space-y-10 py-8 relative z-10"
                   >
                     <div className="text-center space-y-6">
                       <div className="relative inline-block">
                         <div className="w-32 h-32 bg-blue-50 rounded-[3rem] flex items-center justify-center text-blue-600 mx-auto shadow-2xl shadow-blue-100 relative z-10">
                           <CheckCircle2 size={56} strokeWidth={2.5} />
                         </div>
                         <motion.div 
                           animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.1, 0.5] }}
                           transition={{ repeat: Infinity, duration: 3 }}
                           className="absolute inset-0 bg-blue-200 rounded-full blur-3xl -z-10"
                         />
                       </div>
                       
                       <div className="space-y-3">
                         <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">All Set, {formData.name.split(' ')[0]}!</h3>
                         <p className="text-lg font-bold text-slate-500 max-w-sm mx-auto leading-relaxed">
                           Your global health hub is active. You're now connected to India's most advanced clinical & financing network.
                         </p>
                       </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">EMI Pre-Approval</p>
                           <p className="text-xl font-black text-slate-900">₹{(parseInt(formData.requiredAmount || "150000") / 1000).toFixed(0)}K <span className="text-[10px] text-emerald-600 font-black">LOCKED</span></p>
                        </div>
                        <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Data Privacy</p>
                           <p className="text-xl font-black text-slate-900 flex items-center gap-2">100% <Shield size={16} className="text-blue-500" /></p>
                        </div>
                     </div>

                     <Button onClick={handleFinish} className="w-full h-18 rounded-[2rem] bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-200 hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-3">
                        Enter Patient Portal <ArrowRight size={18} />
                     </Button>
                   </motion.div>
                 )}
               </AnimatePresence>
               
               <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-slate-50/50 rounded-full blur-3xl opacity-50" />
            </Card>

            <div className="mt-12 p-8 bg-white rounded-[3rem] border border-slate-50 shadow-sm flex items-center gap-8">
               <div className="flex -space-x-4">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white overflow-hidden shadow-lg shadow-slate-200">
                       <ImageWithFallback src={`https://i.pravatar.cc/100?u=user${i+20}`} />
                    </div>
                 ))}
               </div>
               <div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Community of 12k+ Verified Users</h4>
                  <p className="text-[10px] font-bold text-slate-400 leading-relaxed mt-1 uppercase tracking-widest">
                     Join the network that's changing medical financing in India.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Check = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
