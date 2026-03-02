import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  ChevronRight,
  Stethoscope,
  LayoutDashboard,
  ShieldAlert,
  Fingerprint
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';

interface LoginPortalProps {
  onLogin: (role: 'patient' | 'doctor' | 'admin') => void;
  onBack: () => void;
  onStartOnboarding: () => void;
}

export const LoginPortal = ({ onLogin, onBack, onStartOnboarding }: LoginPortalProps) => {
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor' | 'admin' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const portals = [
    {
      id: 'patient',
      title: 'Patient Portal',
      description: 'Book consults, track recovery, and manage EMI financing.',
      icon: <User className="text-blue-600" size={24} />,
      color: 'blue',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      accentColor: 'bg-blue-600'
    },
    {
      id: 'doctor',
      title: 'Doctor Dashboard',
      description: 'Manage appointments, build treatment plans, and track earnings.',
      icon: <Stethoscope className="text-emerald-600" size={24} />,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
      accentColor: 'bg-emerald-600'
    },
    {
      id: 'admin',
      title: 'Admin Console',
      description: 'Operational oversight, risk management, and doctor verification.',
      icon: <ShieldCheck className="text-purple-600" size={24} />,
      color: 'purple',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100',
      accentColor: 'bg-purple-600'
    }
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      onLogin(selectedRole as any);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] flex items-center justify-center p-6 font-sans">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Role Selection */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors mb-8 group"
            >
              <ChevronRight size={18} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-black uppercase tracking-widest">Back to Landing</span>
            </button>
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Choose your portal</h2>
            <p className="text-slate-500 font-bold text-lg max-w-md">Select the account type you want to access to continue to your dedicated dashboard.</p>
          </div>

          <div className="grid gap-4">
            {portals.map((portal) => (
              <button
                key={portal.id}
                onClick={() => setSelectedRole(portal.id as any)}
                className={cn(
                  "flex items-center gap-6 p-6 rounded-[2rem] border-2 text-left transition-all duration-500 group relative overflow-hidden",
                  selectedRole === portal.id 
                    ? `bg-white ${portal.borderColor} shadow-2xl shadow-slate-200/50 scale-[1.02]` 
                    : "bg-white border-slate-50 hover:border-slate-100 hover:shadow-xl hover:shadow-slate-100/50"
                )}
              >
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500",
                  selectedRole === portal.id ? portal.bgColor : "bg-slate-50"
                )}>
                  {portal.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-slate-900 mb-1">{portal.title}</h3>
                  <p className="text-xs font-bold text-slate-400 leading-relaxed">{portal.description}</p>
                </div>
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                  selectedRole === portal.id ? `${portal.accentColor} text-white` : "bg-slate-50 text-slate-300"
                )}>
                  <ChevronRight size={20} />
                </div>
                
                {selectedRole === portal.id && (
                  <motion.div 
                    layoutId="portalGlow"
                    className={cn("absolute left-0 top-0 w-1.5 h-full", portal.accentColor)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-5">
          <Card className="p-10 bg-white border-slate-100 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-10">
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <Fingerprint size={24} />
                </div>
                <Badge variant="outline" className="border-slate-100 text-slate-400 font-bold px-4 py-1.5 text-[10px] uppercase tracking-widest">Secured Login</Badge>
              </div>

              <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-8">
                {selectedRole ? `Sign in as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}` : 'Sign in to access'}
              </h3>

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      type="email" 
                      placeholder="name@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-14 pl-14 rounded-2xl bg-slate-50 border-slate-100 focus:bg-white transition-all font-bold"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-14 pl-14 rounded-2xl bg-slate-50 border-slate-100 focus:bg-white transition-all font-bold"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center px-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded-md border-slate-200 text-blue-600 focus:ring-blue-500 transition-all" />
                    <span className="text-xs font-bold text-slate-400 group-hover:text-slate-600 transition-colors">Remember me</span>
                  </label>
                  <button type="button" className="text-xs font-black text-blue-600 hover:text-blue-700 transition-colors">Forgot Password?</button>
                </div>

                <Button 
                  type="submit"
                  disabled={!selectedRole}
                  className={cn(
                    "w-full h-16 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl transition-all active:scale-95 mt-4",
                    !selectedRole 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                      : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
                  )}
                >
                  Secure Login <ArrowRight size={20} className="ml-2" />
                </Button>
              </form>

              <div className="mt-8 text-center p-6 bg-blue-50/50 rounded-3xl border border-blue-100/50">
                 <p className="text-xs font-bold text-slate-500 mb-4">
                   Are you a medical professional?
                 </p>
                 <Button 
                   onClick={onStartOnboarding}
                   variant="outline"
                   className="w-full h-12 rounded-xl border-blue-200 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2"
                 >
                   Join the Specialist Network <ArrowRight size={14} />
                 </Button>
              </div>

              <div className="mt-10 pt-10 border-t border-slate-50 flex flex-col gap-6">
                <div className="flex items-center gap-4 text-slate-400">
                  <ShieldAlert size={18} className="shrink-0" />
                  <p className="text-[10px] font-bold leading-relaxed">
                    By logging in, you agree to our <span className="text-slate-900">Terms of Service</span> and <span className="text-slate-900">HIPAA Data Protection Policy</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Background elements for the login card */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-slate-50 rounded-full blur-3xl" />
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-50 opacity-50 rounded-full blur-3xl" />
          </Card>
        </div>
      </div>
    </div>
  );
};
