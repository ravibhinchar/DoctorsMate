import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Calendar, Video, FileText, CreditCard, ChevronRight, 
  CheckCircle2, Camera, Upload, AlertCircle, Clock, Star,
  DollarSign, Activity, PieChart, User, Phone, MapPin,
  ArrowRight, ShieldCheck, Heart, Zap, Scan, BrainCircuit,
  Sparkles, Shield, Lock, Smartphone, LayoutDashboard, History,
  Info, Check, X, ArrowUpRight, Building, Landmark, Plus, Home
} from 'lucide-react';
import { Button, Card, Badge, Input, Stepper, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';

// --- MOCK DATA ---
const DOCTORS = [
  { id: 1, name: 'Dr. Sarah Wilson', specialty: 'Senior Cardiologist', rating: 4.9, reviews: 120, price: 500, image: 'https://images.unsplash.com/photo-1762237798212-bcc000c00891', hospital: 'Apollo Hospitals, Sarjapur' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Orthopedic Surgeon', rating: 4.8, reviews: 85, price: 800, image: 'https://images.unsplash.com/photo-1659353888242-e7c29b331c61', hospital: 'Manipal Hospitals, Old Airport Rd' },
  { id: 3, name: 'Dr. Emily Brooks', specialty: 'Dermatologist', rating: 5.0, reviews: 210, price: 450, image: 'https://images.unsplash.com/photo-1592698765727-387c9464cd7f', hospital: 'Fortis Hospital, Bannerghatta' },
];

// --- COMPONENTS ---

export const LandingPage = ({ onStart, onLoginRequest }: { onStart: () => void, onLoginRequest: () => void }) => (
  <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
    <header className="bg-white/90 backdrop-blur-3xl border-b-2 border-slate-50 px-8 py-6 flex justify-between items-center sticky top-0 z-50 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-200 ring-4 ring-blue-50">M</div>
        <span className="text-3xl font-black tracking-tighter text-slate-900 leading-none">DoctorsMate</span>
      </div>
      <div className="hidden lg:flex items-center gap-10">
        {['Specialists', 'Financing', 'Hospitals', 'About'].map(item => (
          <button key={item} className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors cursor-pointer">{item}</button>
        ))}
      </div>
      <div className="flex items-center gap-5">
        <Button variant="ghost" onClick={onLoginRequest} className="hidden sm:flex text-slate-500 font-black text-xs uppercase tracking-widest px-6 h-12 rounded-xl">Sign in</Button>
        <Button onClick={onStart} className="rounded-2xl px-8 h-12 shadow-2xl shadow-blue-200 font-black text-xs uppercase tracking-widest bg-blue-600 text-white hover:bg-blue-500">Get Started</Button>
      </div>
    </header>

    <main className="flex-1">
      <section className="relative min-h-[90vh] flex items-center pt-12 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/30 rounded-full blur-[120px] -mr-96 -mt-96 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-100/20 rounded-full blur-[100px] -ml-64 -mb-64" />
        
        <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm border border-blue-100/50">
              <Sparkles size={14} className="animate-pulse" /> #1 Medical Fintech
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] mb-8 tracking-tighter">
              Quality Care. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 drop-shadow-sm">0% Financing.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-lg font-bold">DoctorsMate bridges the gap between premium medical care and affordability. Connect with specialists and activate surgery financing in minutes.</p>
            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              <Button size="lg" onClick={onStart} className="rounded-[2rem] px-12 h-20 text-base font-black shadow-[0_20px_40px_-10px_rgba(37,99,235,0.3)] group bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all">
                Find Specialist <ArrowRight size={22} className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={onLoginRequest} className="rounded-[2rem] px-12 h-20 text-base font-black border-2 border-slate-100 text-slate-600 hover:bg-white hover:border-blue-100 hover:text-blue-600 hover:shadow-2xl hover:shadow-blue-50 transition-all">
                Access Portal
              </Button>
            </div>
            
            <div className="flex items-center gap-10 pt-10 border-t border-slate-100">
              <div className="flex -space-x-4">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-14 h-14 rounded-[1.25rem] border-4 border-white overflow-hidden bg-slate-100 shadow-xl shadow-slate-200">
                    <img src={`https://i.pravatar.cc/100?u=${i+50}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-amber-400 mb-1.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm font-black text-slate-900 leading-none">Trusted by 12k+ patients </p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">Across 400+ hospitals globally</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_48px_96px_-16px_rgba(0,0,0,0.12)] border-[12px] border-white group">
              <ImageWithFallback src="https://images.unsplash.com/photo-1762237798212-bcc000c00891" className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Floating UI elements - Premium Design */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.1)] z-20 border border-white group cursor-default"
            >
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-emerald-100">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Financing</p>
                  <p className="text-lg font-black text-slate-900 tracking-tight leading-none">Instant Approved</p>
                  <div className="flex items-center gap-1 mt-2">
                    <CheckCircle2 size={12} className="text-emerald-500" />
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">Verified Case</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 p-8 bg-slate-900/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_32px_80px_-20px_rgba(15,23,42,0.4)] z-20 border border-white/10 text-white group cursor-default"
            >
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-500/20">
                  <Video size={32} />
                </div>
                <div>
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Live Consult</p>
                  <p className="text-lg font-black text-white tracking-tight leading-none">Dr. Sarah Wilson</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">In Progress</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  </div>
);

export const DoctorBrowsing = ({ onSelect }: { onSelect: (doc: any) => void }) => {
  const [search, setSearch] = useState('');
  
  const filteredDocs = DOCTORS.filter(doc => 
    doc.name.toLowerCase().includes(search.toLowerCase()) || 
    doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
             <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
             <Badge className="bg-blue-50 text-blue-600 border-none px-4 py-1.5 font-black uppercase tracking-widest text-[9px]">STEP 01: DISCOVERY</Badge>
          </div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-5">Find Verified Specialists</h2>
          <p className="text-slate-500 font-bold text-lg leading-relaxed">
            Choose from our network of 100% verified experts. Your diagnosis will form the foundation of your <span className="text-blue-600">instant financing plan</span>.
          </p>
        </div>
        <Card className="p-6 bg-slate-900 text-white border-none rounded-3xl shadow-2xl shadow-slate-200 flex items-center gap-5">
          <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 backdrop-blur-md">
            <ShieldCheck size={28} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Credibility</p>
            <p className="text-sm font-black tracking-tight leading-snug">MCI Verified <br /> Doctors Only</p>
          </div>
        </Card>
      </div>
      
      <div className="relative group">
        <div className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors">
          <Search size={28} />
        </div>
        <Input 
          placeholder="Search by specialty, hospital, or doctor name..." 
          className="pl-20 h-24 text-xl rounded-[2.5rem] border-none bg-white shadow-[0_12px_48px_-12px_rgba(0,0,0,0.04)] focus:shadow-[0_24px_64px_-16px_rgba(37,99,235,0.12)] transition-all duration-500 font-bold placeholder:text-slate-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
           <Smartphone size={18} className="text-slate-400" />
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Filter</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <AnimatePresence>
          {filteredDocs.map((doc, idx) => (
            <motion.div 
              key={doc.id} 
              layout 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <Card className="p-0 overflow-hidden border-none shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)] hover:shadow-[0_48px_96px_-24px_rgba(0,0,0,0.15)] hover:scale-[1.02] transition-all duration-700 cursor-pointer bg-white rounded-[3rem]" onClick={() => onSelect(doc)}>
                <div className="h-72 relative overflow-hidden">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <Badge className="bg-white/95 backdrop-blur-md text-slate-900 border-none px-4 py-2 font-black shadow-xl flex items-center gap-2 rounded-xl">
                      <Star size={14} fill="currentColor" className="text-amber-400" />
                      {doc.rating}
                    </Badge>
                  </div>
                  <div className="absolute bottom-6 right-6 translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-2xl flex items-center justify-center">
                      <Video size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="mb-8">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">{doc.name}</h3>
                    <p className="text-xs font-black text-blue-600 uppercase tracking-[0.2em]">{doc.specialty}</p>
                  </div>
                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-sm font-bold text-slate-500">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <MapPin size={16} />
                      </div>
                      {doc.hospital}
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold text-emerald-600">
                      <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center">
                        <Clock size={16} />
                      </div>
                      Next Available: 4 PM Today
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Fee Starts</p>
                      <p className="text-2xl font-black text-slate-900 tracking-tighter">₹{doc.price}</p>
                    </div>
                    <Button className="rounded-2xl px-8 h-14 font-black bg-slate-900 text-white group-hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-100 transition-all active:scale-95">Book Consult</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const WaitingRoom = ({ onJoin }: { onJoin: () => void }) => {
  const [countdown, setCountdown] = useState(15);
  
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      onJoin();
    }
  }, [countdown]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] text-center p-8 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.03),transparent_70%)]" />
      
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-32 h-32 bg-blue-50 rounded-[2.5rem] flex items-center justify-center text-blue-600 mb-10 shadow-2xl shadow-blue-100 relative z-10"
      >
        <Video size={48} />
      </motion.div>
      
      <div className="relative z-10 max-w-md">
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter leading-none">Establishing Secure Link</h2>
        <p className="text-slate-500 font-bold text-lg mb-12">
          Dr. Sarah Wilson is wrapping up a surgery. You are next in queue for the <span className="text-blue-600">Smart Consult</span>.
        </p>
        
        <div className="w-full bg-slate-100 rounded-full h-3 mb-6 overflow-hidden p-0.5">
          <motion.div 
            className="bg-blue-600 h-full rounded-full shadow-[0_0_12px_rgba(37,99,235,0.4)]"
            initial={{ width: '0%' }}
            animate={{ width: `${((15-countdown)/15)*100}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        
        <div className="flex items-center justify-between px-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wait Time: {countdown}s</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Link Active</span>
          </div>
        </div>
      </div>
      
      <Card className="mt-20 p-6 bg-slate-50 border-none rounded-[2rem] flex items-center gap-5 max-w-sm">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
          <Shield size={22} />
        </div>
        <p className="text-left text-xs font-bold text-slate-500 leading-relaxed">
          Your connection is end-to-end encrypted with <span className="text-slate-900">HIPAA Compliant Protocol</span>.
        </p>
      </Card>
    </div>
  );
};

export const TeleconsultUI = ({ onFinish }: { onFinish: () => void }) => {
  const [isAiActive, setIsAiActive] = useState(false);
  const [volume, setVolume] = useState(80);

  return (
    <div className="h-screen bg-slate-950 flex flex-col font-sans overflow-hidden">
      <div className="flex-1 relative group">
        <ImageWithFallback src="https://images.unsplash.com/photo-1659353888242-e7c29b331c61" className="w-full h-full object-cover opacity-60 transition-opacity duration-700" />
        
        {/* Dynamic Overlays */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
        
        <div className="absolute top-8 left-8 flex flex-col gap-5 z-20">
          <div className="p-5 bg-white/10 backdrop-blur-2xl rounded-[2rem] border border-white/20 text-white flex items-center gap-4 shadow-2xl">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
            <div className="flex flex-col">
              <span className="font-black text-sm uppercase tracking-widest">Live Consult</span>
              <span className="text-[10px] font-bold text-slate-300">04:12 • Secure Stream</span>
            </div>
          </div>

          <AnimatePresence>
            {isAiActive && (
              <motion.div 
                initial={{ opacity: 0, x: -30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.9 }}
                className="p-6 bg-blue-600/30 backdrop-blur-2xl rounded-[2.5rem] border border-blue-400/30 text-white shadow-2xl max-w-xs"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center animate-pulse">
                    <Scan size={18} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em]">Diagnostic AI Active</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Scan Confidence</span>
                    <span className="text-xs font-black text-blue-200">98.4%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.6)]"
                      animate={{ width: ['0%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <p className="text-[10px] text-blue-100 font-bold leading-relaxed opacity-80">
                    Real-time surgery verification is enabled for insurance & financing approval.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="absolute top-8 right-8 z-20">
           <Badge className="bg-emerald-500 text-white border-none px-4 py-2 rounded-xl font-black text-[10px] tracking-widest shadow-xl flex items-center gap-2">
              <Shield size={14} /> ENCRYPTED
           </Badge>
        </div>
        
        {/* Self View - Premium PIP */}
        <div className="absolute bottom-12 right-12 w-48 h-64 rounded-[2.5rem] bg-slate-900 border-[6px] border-white/10 overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105 cursor-pointer group/self">
          <ImageWithFallback src="https://i.pravatar.cc/300" className="w-full h-full object-cover grayscale-[0.2] group-hover/self:grayscale-0 transition-all duration-500" />
          <div className="absolute bottom-4 left-4 right-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-center">
             <span className="text-[10px] font-black text-white uppercase tracking-widest">You (RA)</span>
          </div>
        </div>

        {/* AI Scanning Visualizer */}
        {isAiActive && (
          <div className="absolute inset-0 pointer-events-none">
             <motion.div 
                className="absolute left-0 right-0 h-0.5 bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,1)] z-10"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
             />
             <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
          </div>
        )}
      </div>
      
      {/* Premium Call Controls */}
      <div className="px-12 py-8 bg-slate-950/90 backdrop-blur-3xl border-t border-white/5 flex items-center justify-between gap-10">
        <div className="flex items-center gap-8">
           <div className="flex flex-col items-center gap-2">
              <button className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all flex items-center justify-center">
                <Smartphone size={24} />
              </button>
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Switch</span>
           </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsAiActive(!isAiActive)}
            className={cn(
              "w-20 h-20 rounded-3xl transition-all flex flex-col items-center justify-center gap-2 shadow-2xl",
              isAiActive ? "bg-blue-600 text-white shadow-blue-500/30" : "bg-white/5 text-slate-400 hover:bg-white/10"
            )}
          >
            <BrainCircuit size={32} />
            <span className="text-[9px] font-black uppercase tracking-tighter">AI SCAN</span>
          </button>

          <button className="w-16 h-16 rounded-2xl bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center shadow-xl">
            <Video size={28} />
          </button>

          <button onClick={onFinish} className="px-12 h-20 rounded-[2.5rem] bg-rose-600 text-white font-black text-lg hover:bg-rose-500 active:scale-95 transition-all shadow-[0_20px_40px_-10px_rgba(225,29,72,0.4)] flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center rotate-[135deg]">
               <Phone size={22} />
            </div>
            End Session
          </button>

          <button className="w-16 h-16 rounded-2xl bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center shadow-xl">
            <Activity size={28} />
          </button>
        </div>

        <div className="w-48">
           <div className="flex justify-between mb-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Volume</span>
              <span className="text-[10px] font-black text-white">{volume}%</span>
           </div>
           <div className="h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer" onClick={(e) => setVolume(Math.round((e.nativeEvent.offsetX / e.currentTarget.clientWidth) * 100))}>
              <motion.div className="h-full bg-white rounded-full" animate={{ width: `${volume}%` }} />
           </div>
        </div>
      </div>
    </div>
  );
};

export const TreatmentPlan = ({ onApply, initialPlan, profile }: { onApply: (plan: any) => void, initialPlan?: any, profile?: any }) => {
  const [tenure, setTenure] = useState(12);
  const cost = parseInt(profile?.requiredAmount || "120000");
  const emi = Math.round(cost / tenure);

  return (
    <div className="p-10 max-w-4xl mx-auto space-y-12 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
             <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
             <Badge variant="success" className="bg-emerald-50 text-emerald-600 border-none px-4 py-1.5 font-black uppercase tracking-widest text-[9px]">DIAGNOSIS VERIFIED</Badge>
          </div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Surgery Financing Hub</h2>
          <p className="text-slate-500 font-bold text-lg leading-relaxed max-w-xl">
            Based on Dr. Sarah's diagnosis and your requested amount of <span className="text-blue-600">₹{cost.toLocaleString()}</span>, we've structured a 0% Interest plan.
          </p>
        </div>
        <Card className="p-6 bg-blue-600 text-white border-none rounded-[2.5rem] shadow-2xl shadow-blue-100 flex items-center gap-5">
           <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <BrainCircuit size={28} />
           </div>
           <div>
              <p className="text-[10px] font-black opacity-80 uppercase tracking-widest">AI Report Status</p>
              <p className="text-sm font-black tracking-tight leading-none mt-1">100% Approval <br /> Confidence</p>
           </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-10 bg-white border-none shadow-[0_32px_80px_-20px_rgba(0,0,0,0.05)] rounded-[3rem] overflow-hidden group">
            <div className="flex justify-between items-start mb-10 pb-8 border-b border-slate-50">
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Knee Replacement</h3>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-2">Hospital ID: #TMS-8921-SAR</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-blue-600 tracking-tighter">₹{cost.toLocaleString()}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">All-Inclusive Package</p>
              </div>
            </div>
            
            <div className="space-y-6 mb-12">
              {[
                { label: 'Pre-surgery Tests', val: `₹${(cost * 0.125).toLocaleString(undefined, {maximumFractionDigits: 0})}`, icon: <Activity size={16} /> },
                { label: 'Surgical Procedure & Implant', val: `₹${(cost * 0.70).toLocaleString(undefined, {maximumFractionDigits: 0})}`, icon: <Zap size={16} /> },
                { label: 'Hospital Stay (3 Days)', val: `₹${(cost * 0.175).toLocaleString(undefined, {maximumFractionDigits: 0})}`, icon: <Home size={16} /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors rounded-[1.5rem] border border-transparent hover:border-slate-100 group/item">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover/item:text-blue-600 transition-colors shadow-sm">
                      {item.icon}
                    </div>
                    <span className="text-sm font-bold text-slate-600 group-hover/item:text-slate-900 transition-colors">{item.label}</span>
                  </div>
                  <span className="font-black text-slate-900">{item.val}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden group/fin">
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-8 flex items-center gap-3">
                  <CreditCard size={22} className="text-blue-400" /> Tenure Selection
                </h4>
                <div className="grid grid-cols-4 gap-4 mb-10">
                  {[6, 12, 18, 24].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTenure(t)}
                      className={cn(
                        "py-5 rounded-2xl font-black text-sm transition-all relative overflow-hidden group/btn",
                        tenure === t ? "bg-blue-600 text-white shadow-2xl shadow-blue-500/30" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10"
                      )}
                    >
                      {t} Months
                      {tenure === t && <motion.div layoutId="tenureDot" className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]" />}
                    </button>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 p-8 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10">
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Monthly EMI</p>
                    <p className="text-4xl font-black text-white tracking-tighter">₹{emi.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-none px-5 py-2 rounded-xl font-black text-xs tracking-widest uppercase">0% Interest</Badge>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Guaranteed Fixed</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
            </div>
          </Card>
        </div>

        <div className="space-y-8">
           <Card className="p-8 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-none rounded-[2.5rem] shadow-2xl shadow-emerald-100 relative overflow-hidden group">
              <div className="relative z-10">
                 <div className="w-16 h-16 bg-white/20 rounded-[1.5rem] flex items-center justify-center backdrop-blur-md mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500">
                    <ShieldCheck size={32} />
                 </div>
                 <h4 className="text-2xl font-black tracking-tight mb-4 leading-tight">Instant Approval Priority</h4>
                 <p className="text-sm font-bold text-emerald-50/80 leading-relaxed mb-8">
                    Your AI diagnostic report has cleared you for <span className="text-white">priority financing</span>. No manual review needed.
                 </p>
                 <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/20">
                    <BrainCircuit size={18} className="text-emerald-200" />
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Confidence: 98.4%</span>
                 </div>
              </div>
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
           </Card>

           <Button size="lg" className="w-full h-24 rounded-[2.5rem] bg-slate-900 text-white font-black text-xl hover:bg-slate-800 shadow-2xl active:scale-95 transition-all group" onClick={() => onApply({ cost, tenure, emi })}>
              Activate Financing <ArrowRight size={24} className="ml-3 group-hover:translate-x-2 transition-transform" />
           </Button>
           
           <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100 text-center">
              <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2">Platform Guarantee</p>
              <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase tracking-tighter">
                Funds disbursed to hospital within 2 minutes of final activation.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export const LoanApplication = ({ onSuccess, profile }: { onSuccess: () => void, profile?: any }) => {
  const [step, setStep] = useState(0);
  const steps = ['Consent', 'Verification', 'E-Mandate', 'Activation'];

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else onSuccess();
  };

  const displayName = profile?.name || 'John Doe';

  return (
    <div className="p-10 max-w-4xl mx-auto min-h-[90vh] flex flex-col font-sans">
      <div className="mb-12">
        <Stepper steps={steps} current={step} />
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {step === 0 && (
              <div className="space-y-12">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest mb-4">
                    <ShieldCheck size={14} /> Surgery Activation
                  </div>
                  <h3 className="text-5xl font-black text-slate-900 tracking-tighter mb-4 leading-none text-center mx-auto">Loan Final Consent</h3>
                  <p className="text-slate-500 font-bold text-lg max-w-lg mx-auto">Confirm your 0% EMI plan and authorize the disbursement to <span className="text-slate-900">Apollo Hospitals</span>.</p>
                </div>
                
                <div className="space-y-8 p-10 bg-white rounded-[3rem] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.05)] border border-slate-50">
                   <div className="flex justify-between items-center pb-6 border-b border-slate-50">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Borrower Name</p>
                        <p className="text-lg font-black text-slate-900">{displayName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">KYC Status</p>
                        <Badge className="bg-emerald-50 text-emerald-600 border-none px-3 py-1 font-black text-[9px]">VERIFIED</Badge>
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-8 pt-2">
                      <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Treatment Plan</p>
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                              <Activity size={20} />
                           </div>
                           <p className="text-sm font-black text-slate-900">Knee Replacement</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hospital</p>
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center">
                              <Building size={20} />
                           </div>
                           <p className="text-sm font-black text-slate-900">Apollo, Bengaluru</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-12 text-center">
                <div className="w-32 h-32 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-50 relative">
                   <Smartphone size={56} />
                   <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-2 -right-2 w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center border-4 border-white"
                   >
                     <Check size={20} strokeWidth={3} />
                   </motion.div>
                </div>
                <div>
                   <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 leading-none">Security Handshake</h3>
                   <p className="text-slate-500 font-bold text-lg max-w-sm mx-auto leading-relaxed">We've sent a 6-digit secure code to <span className="text-slate-900">{profile?.phone || '+91 98*** **210'}</span> to verify this activation.</p>
                </div>
                <div className="flex justify-center gap-4">
                   {[1,2,3,4,5,6].map(i => (
                     <div key={i} className="w-14 h-20 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-2xl font-black text-slate-900 shadow-inner">
                        {i === 1 ? '5' : i === 2 ? '0' : ''}
                        {i > 2 && <div className="w-2 h-2 bg-slate-300 rounded-full" />}
                     </div>
                   ))}
                </div>
              </div>
            )}

            {step === 2 && (
               <div className="space-y-12">
                  <div className="text-center">
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 leading-none">E-Mandate Setup</h3>
                    <p className="text-slate-500 font-bold text-lg max-w-sm mx-auto leading-relaxed">Setup auto-repayment from your primary bank account for a seamless 0% EMI experience.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <Card className="p-8 bg-blue-600 text-white border-none rounded-[3rem] shadow-2xl relative overflow-hidden group">
                        <div className="relative z-10">
                           <Landmark size={32} className="mb-6 opacity-60" />
                           <h4 className="text-xl font-black mb-1">HDFC Bank</h4>
                           <p className="text-xs font-bold text-blue-100 uppercase tracking-widest">Savings Account</p>
                           <p className="text-2xl font-black mt-8 tracking-[0.2em]">**** 8921</p>
                        </div>
                        <div className="absolute right-6 top-6">
                           <CheckCircle2 size={24} className="text-white" />
                        </div>
                        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                     </Card>
                     
                     <div className="p-8 rounded-[3rem] border-2 border-dashed border-slate-100 bg-slate-50/50 flex flex-col items-center justify-center gap-4 group hover:border-blue-400 hover:bg-white transition-all cursor-pointer">
                        <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-300 group-hover:text-blue-600 transition-all">
                           <Plus size={28} />
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Add Another Account</p>
                     </div>
                  </div>
               </div>
            )}

            {step === 3 && (
               <div className="text-center space-y-10 py-10">
                  <div className="relative inline-block">
                     <div className="w-40 h-40 bg-slate-900 rounded-[3.5rem] flex items-center justify-center text-white mx-auto shadow-[0_40px_100px_-20px_rgba(15,23,42,0.3)]">
                        <Zap size={64} className="text-blue-400 animate-pulse" />
                     </div>
                     <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="absolute -inset-4 border border-dashed border-slate-200 rounded-full pointer-events-none" 
                     />
                  </div>
                  <div>
                     <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 leading-none">Ready for Disbursal</h3>
                     <p className="text-slate-500 font-bold text-lg max-w-sm mx-auto leading-relaxed">One final click to authorize ₹1,20,000 for your <span className="text-slate-900 font-black">Life-Changing Surgery</span>.</p>
                  </div>
               </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-between items-center bg-white p-4 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] border border-slate-50">
        <button onClick={() => setStep(Math.max(0, step - 1))} className="px-10 h-16 rounded-2xl text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 transition-all">Previous</button>
        <Button onClick={next} className="px-12 h-16 rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:bg-blue-500 active:scale-95 transition-all">
          {step === steps.length - 1 ? 'Activate Surgery' : 'Confirm & Next'} <ArrowRight size={18} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export const SuccessScreen = ({ onDashboard }: { onDashboard: () => void }) => {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center p-8 text-center bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_70%)]" />
      
      <motion.div 
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 12, stiffness: 100 }}
        className="w-32 h-32 bg-emerald-500 text-white rounded-[3rem] flex items-center justify-center mb-10 shadow-[0_32px_64px_-16px_rgba(16,185,129,0.4)] relative z-10"
      >
        <Check size={64} strokeWidth={4} />
      </motion.div>
      
      <div className="relative z-10 max-w-xl">
        <h2 className="text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-none">Disbursed Successfully</h2>
        <p className="text-slate-500 font-bold text-xl mb-12">
          Funds have been securely transferred to <span className="text-slate-900 font-black">Apollo Hospitals</span>. Your medical journey starts now.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
           <Card className="p-8 bg-slate-50 border-none rounded-[2.5rem] text-left">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Loan Reference</p>
              <p className="text-lg font-black text-slate-900 tracking-tight">#L-9024-Verified</p>
           </Card>
           <Card className="p-8 bg-slate-50 border-none rounded-[2.5rem] text-left">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">First EMI</p>
              <p className="text-lg font-black text-slate-900 tracking-tight">March 15, 2026</p>
           </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-5">
          <Button size="lg" className="flex-1 h-20 rounded-[2rem] font-black text-lg bg-blue-600 text-white shadow-2xl shadow-blue-200 group" onClick={onDashboard}>
             Go to Patient Portal <LayoutDashboard size={22} className="ml-3 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="outline" size="lg" className="h-20 rounded-[2rem] px-10 border-2 border-slate-100 bg-white text-slate-500 font-black hover:bg-slate-50 transition-all">
             Download Receipt
          </Button>
        </div>
      </div>
      
      {/* Abstract Success Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-emerald-400 rounded-full"
          animate={{
            x: [0, (i % 2 === 0 ? 1 : -1) * 200],
            y: [0, (i < 3 ? 1 : -1) * 200],
            opacity: [1, 0],
            scale: [1, 2],
          }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
};
