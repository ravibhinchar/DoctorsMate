import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, ShieldCheck, MapPin, Building2, 
  Upload, CheckCircle2, ArrowRight, ChevronLeft,
  FileText, Briefcase, GraduationCap, Award,
  Sparkles, Globe, HeartPulse, UserPlus, Fingerprint,
  User, DollarSign, Activity, Lock
} from 'lucide-react';
import { Button, Card, Badge, Input, Stepper, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DoctorOnboardingProps {
  onComplete: () => void;
  onBack: () => void;
}

export const DoctorOnboarding = ({ onComplete, onBack }: DoctorOnboardingProps) => {
  const [step, setStep] = useState(0);
  const steps = ["Professional Profile", "Experience & Clinicals", "Document Vault", "Final Verification"];
  
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    registrationId: '',
    hospital: '',
    experience: '',
    email: '',
    phone: '',
    degree: '',
    university: '',
    prevHospital: '',
    achievements: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const handleFinish = () => {
    onComplete();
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
            <span className="text-[10px] font-black uppercase tracking-widest">Exit Onboarding</span>
          </button>
          
          <div className="flex items-center gap-3">
             <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <ImageWithFallback src={`https://i.pravatar.cc/150?u=doc${i}`} />
                  </div>
                ))}
             </div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Joined by 40+ doctors today</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Context & Stepper */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-blue-100">
                <Sparkles size={14} /> Surgeon Fast-Track
              </div>
              <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
                Your Digital <br />
                <span className="text-blue-600">Practice</span> Awaits.
              </h2>
              <p className="text-xl text-slate-500 font-bold leading-relaxed max-w-sm">
                Complete your clinical profile in 120 seconds and join India's largest surgical financing network.
              </p>
            </div>

            <div className="space-y-8 relative before:absolute before:left-7 before:top-8 before:bottom-8 before:w-px before:bg-slate-100">
               {[
                 { icon: ShieldCheck, title: "Verified Status", desc: "Instant MCI/NMC credential matching", color: "text-blue-600", bg: "bg-blue-50", badge: "Live" },
                 { icon: DollarSign, title: "Zero Collection Stress", desc: "Direct disbursals for all your procedures", color: "text-emerald-600", bg: "bg-emerald-50", badge: "Instant" },
                 { icon: Activity, title: "Patient Recovery", desc: "Real-time surgery & recovery tracking", color: "text-purple-600", bg: "bg-purple-50", badge: "Smart Hub" }
               ].map((item, i) => (
                 <div key={i} className="flex gap-6 group relative">
                   <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 relative z-10 shadow-lg shadow-white ring-4 ring-white", item.bg, item.color, "group-hover:scale-110 group-hover:rotate-3")}>
                      <item.icon size={26} strokeWidth={2.5} />
                   </div>
                   <div className="pt-1.5 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">{item.title}</h4>
                        {item.badge && <span className={cn("text-[8px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded-md", item.bg, item.color)}>{item.badge}</span>}
                      </div>
                      <p className="text-xs font-bold text-slate-500 leading-relaxed max-w-[240px]">{item.desc}</p>
                   </div>
                 </div>
               ))}
            </div>

            <div className="pt-8">
              <div className="flex gap-2">
                {[0, 1, 2, 3].map((s) => (
                  <div 
                    key={s} 
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-all duration-500",
                      step >= s ? "bg-blue-600" : "bg-slate-100"
                    )} 
                  />
                ))}
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-4">
                Step {step + 1} of 4: {steps[step]}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Card className="p-12 rounded-[3.5rem] border border-slate-50 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.08)] bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-[100px] -mr-32 -mt-32" />
              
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
                      <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Clinical Credentials</h3>
                      <p className="text-sm font-bold text-slate-400">Provide your professional details to unlock financing for your patients.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                        <div className="relative">
                           <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <Input 
                            placeholder="Dr. Alexander Wright" 
                            className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold text-lg px-6 focus:bg-white transition-colors"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                           />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registration ID (NMC/MCI)</label>
                        <div className="relative">
                           <Award className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <Input 
                            placeholder="MCI-2023-XXXX" 
                            className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                            value={formData.registrationId}
                            onChange={(e) => setFormData({...formData, registrationId: e.target.value})}
                           />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Specialization</label>
                      <div className="relative">
                         <Stethoscope className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                         <Input 
                          placeholder="e.g. Cardiothoracic Surgeon" 
                          className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                          value={formData.specialty}
                          onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                         />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Primary Hospital / Clinic</label>
                      <div className="relative">
                         <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                         <Input 
                          placeholder="Apollo Hospitals, Bengaluru" 
                          className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                          value={formData.hospital}
                          onChange={(e) => setFormData({...formData, hospital: e.target.value})}
                         />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Years of Experience</label>
                        <Input 
                          placeholder="12+" 
                          className="h-16 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                          value={formData.experience}
                          onChange={(e) => setFormData({...formData, experience: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Phone</label>
                        <Input 
                          placeholder="+91 98765 43210" 
                          className="h-16 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button onClick={nextStep} className="w-full h-18 rounded-[1.75rem] bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-[0_25px_50px_-10px_rgba(37,99,235,0.6)] transition-all flex items-center justify-center gap-3 group">
                        Next: Experience <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <p className="text-center text-[10px] font-bold text-slate-400 mt-6 flex items-center justify-center gap-2">
                        <Lock size={12} /> Encrypted & HIPAA Compliant Data Handling
                      </p>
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
                      <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Clinical Background</h3>
                      <p className="text-sm font-bold text-slate-400">Tell us more about your academic and professional journey.</p>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Highest Medical Degree</label>
                        <div className="relative">
                           <GraduationCap className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <Input 
                            placeholder="e.g. MS Orthopaedics, FRCS" 
                            className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                            value={formData.degree}
                            onChange={(e) => setFormData({...formData, degree: e.target.value})}
                           />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">University / Institute</label>
                        <div className="relative">
                           <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <Input 
                            placeholder="AIIMS, New Delhi" 
                            className="h-16 pl-14 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                            value={formData.university}
                            onChange={(e) => setFormData({...formData, university: e.target.value})}
                           />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Previous Clinical Affiliation</label>
                        <Input 
                          placeholder="Fortis Memorial Research Institute" 
                          className="h-16 rounded-2xl bg-slate-50 border-slate-100 font-bold px-6 focus:bg-white transition-colors"
                          value={formData.prevHospital}
                          onChange={(e) => setFormData({...formData, prevHospital: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" onClick={prevStep} className="h-16 flex-1 rounded-2xl border-2 font-black text-xs uppercase tracking-widest">Back</Button>
                      <Button onClick={nextStep} className="h-16 flex-[2] rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100">
                        Next: Documents <ArrowRight size={18} className="ml-2" />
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
                    <div className="space-y-3">
                      <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Document Vault</h3>
                      <p className="text-sm font-bold text-slate-400">Upload your credentials for final verification and compliance check.</p>
                    </div>

                    <div className="space-y-4">
                      {[
                        { label: "MCI / NMC Registration Certificate", icon: FileText },
                        { label: "Post-Graduate Medical Degree", icon: Award },
                        { label: "Government Issued Identity (Aadhar/PAN)", icon: User }
                      ].map((doc, i) => (
                        <div key={i} className="p-6 rounded-[2rem] border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-between group hover:border-blue-400 hover:bg-white transition-all cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                                 <doc.icon size={24} />
                              </div>
                              <span className="text-xs font-black text-slate-900 uppercase tracking-tight">{doc.label}</span>
                           </div>
                           <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                              <Upload size={18} />
                           </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" onClick={prevStep} className="h-16 flex-1 rounded-2xl border-2 font-black text-xs uppercase tracking-widest">Back</Button>
                      <Button onClick={nextStep} className="h-16 flex-[2] rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100">
                        Submit for Verification <ShieldCheck size={18} className="ml-2" />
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
                        <div className="w-32 h-32 bg-emerald-50 rounded-[3rem] flex items-center justify-center text-emerald-600 mx-auto shadow-2xl shadow-emerald-100 relative z-10">
                          <CheckCircle2 size={56} strokeWidth={2.5} />
                        </div>
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute inset-0 bg-emerald-200 rounded-full blur-3xl -z-10"
                        />
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Profile Active!</h3>
                        <p className="text-lg font-bold text-slate-500 max-w-sm mx-auto leading-relaxed">
                          Welcome to the network, <span className="text-slate-900">{formData.name || 'Doctor'}</span>. Your practice is now ready for financing disbursals.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-[2.5rem] p-8 space-y-4 border border-slate-100">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MCI Status</span>
                         <Badge className="bg-emerald-500 text-white border-none font-black px-3 py-1 text-[9px]">VERIFIED</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Network Access</span>
                         <Badge className="bg-blue-600 text-white border-none font-black px-3 py-1 text-[9px]">FULL ACCESS</Badge>
                      </div>
                      <div className="pt-4 border-t border-slate-200 flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                            <Building2 size={20} className="text-slate-400" />
                         </div>
                         <div>
                            <p className="text-xs font-black text-slate-900 uppercase">{formData.hospital || 'Medical Facility'}</p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Assigned Center</p>
                         </div>
                      </div>
                    </div>

                    <Button onClick={handleFinish} className="w-full h-18 rounded-[1.75rem] bg-slate-950 text-white font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-900/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3">
                      Enter Doctor Dashboard <ArrowRight size={18} />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-slate-50 rounded-full blur-3xl opacity-50" />
            </Card>

            <div className="mt-12 p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100 flex items-center gap-6">
               <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <ShieldCheck size={32} />
               </div>
               <div>
                  <h4 className="text-sm font-black text-blue-900 uppercase tracking-tight">Standardized Credentialing</h4>
                  <p className="text-[10px] font-bold text-blue-800 opacity-60 leading-relaxed mt-1">
                    We follow international medical standards to ensure only verified professionals join the DoctorsMate network.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
