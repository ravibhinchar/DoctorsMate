import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Activity, ShieldCheck, Users, User,
  DollarSign, Sparkles, BrainCircuit, Shield, 
  Video, FileText, CheckCircle2, TrendingUp,
  LayoutDashboard, Zap, Lock, Globe, ClipboardCheck,
  CreditCard, PieChart, Landmark, HeartPulse,
  Clock, Award
} from 'lucide-react';
import { Button, Card, Badge, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';

const BentoCard = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className={cn(
      "group relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-blue-100",
      className
    )}
  >
    {children}
  </motion.div>
);

export const MarketingLanding = ({ 
  onStart, 
  onLoginRequest, 
  onStartOnboarding 
}: { 
  onStart: () => void, 
  onLoginRequest: () => void, 
  onStartOnboarding: () => void 
}) => {
  return (
    <div className="min-h-screen bg-[#FDFDFF] font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Immersive Background System */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(circle,rgba(99,102,241,0.05)_0%,transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-overlay" />
      </div>

      <header className="bg-white/60 backdrop-blur-3xl border-b border-slate-100/50 px-8 py-5 flex justify-between items-center sticky top-0 z-[100]">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white transition-transform group-hover:rotate-6 group-hover:scale-110 duration-300">
            <HeartPulse size={22} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900">DoctorsMate<span className="text-blue-600">.</span></span>
        </div>
        
        <div className="hidden lg:flex items-center gap-2 p-1 bg-slate-100/50 rounded-2xl border border-slate-200/50 backdrop-blur-md">
          {['Ecosystem', 'Verification', 'Financing', 'Security'].map(item => (
            <button key={item} className="px-5 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-slate-900 hover:bg-white rounded-xl transition-all cursor-pointer">{item}</button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 mr-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Network Live</span>
          </div>
          <Button variant="ghost" onClick={onLoginRequest} className="hidden sm:flex text-slate-900 font-black text-[10px] uppercase tracking-widest px-6 h-11 rounded-xl hover:bg-slate-100">Portal Login</Button>
          <Button onClick={onStart} className="rounded-xl px-8 h-11 shadow-lg shadow-blue-200 font-black text-[10px] uppercase tracking-widest bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all">Start Consult</Button>
        </div>
      </header>

      <main className="relative z-10">
        {/* Modern Hero Section */}
        <section className="container mx-auto px-8 pt-24 pb-32">
          <div className="max-w-5xl mx-auto text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm border border-slate-100">
                <Sparkles size={12} className="animate-pulse" /> Healthcare Disrupted
              </div>
              <h1 className="text-7xl md:text-[6.5rem] font-black text-slate-900 leading-[0.85] mb-10 tracking-[-0.05em]">
                Better care through<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 italic">frictionless</span> finance.
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 mb-14 leading-relaxed max-w-2xl mx-auto font-bold tracking-tight">
                The only unified platform connecting surgical excellence with 0% interest medical financing.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button size="lg" onClick={onStart} className="w-full sm:w-auto rounded-full px-12 h-20 text-base font-black bg-slate-900 text-white shadow-2xl shadow-slate-200 hover:bg-slate-800 hover:-translate-y-1 transition-all group">
                  Book 1:1 Consult <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" onClick={onStartOnboarding} className="w-full sm:w-auto rounded-full px-12 h-20 text-base font-black border-2 border-slate-100 bg-white text-slate-900 hover:border-blue-200 hover:bg-slate-50 transition-all flex items-center gap-3">
                  Join as Doctor
                </Button>
              </div>

              {/* Trust Marquee */}
              <div className="mt-20 pt-10 border-t border-slate-100/50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Integrated with India's Premier Health Systems</p>
                <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                  {['Apollo', 'Fortis', 'Max Healthcare', 'Manipal', 'Cloudnine'].map(h => (
                    <span key={h} className="text-xl font-black tracking-tighter text-slate-900">{h}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual - Dynamic Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
            <BentoCard className="md:col-span-8 p-0" delay={0.1}>
              <div className="relative h-[500px] w-full group">
                <ImageWithFallback src="https://images.unsplash.com/photo-1551076805-e1869033e561" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 text-white">
                  <Badge className="bg-blue-600 text-white border-none font-black mb-4 px-3 py-1">SURGERY HUB</Badge>
                  <h3 className="text-4xl font-black tracking-tighter">Clinical Precision Meet Fintech Speed.</h3>
                </div>
              </div>
            </BentoCard>

            <BentoCard className="md:col-span-4 bg-blue-600 text-white flex flex-col justify-between group/card" delay={0.2}>
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 group-hover/card:rotate-12 transition-transform duration-500">
                <ShieldCheck size={32} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-px w-8 bg-blue-300" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">Fintech Precision</span>
                </div>
                <h4 className="text-3xl font-black tracking-tight mb-4">99.8% Approval</h4>
                <p className="text-blue-100 font-bold leading-relaxed">Our AI-driven risk models approve patient financing in under 120 minutes.</p>
              </div>
            </BentoCard>

            <BentoCard className="md:col-span-4 bg-slate-50" delay={0.3}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 border border-slate-100">
                    <Zap size={24} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-900">Instant Payouts</span>
                </div>
                <h4 className="text-xl font-black tracking-tight leading-snug text-slate-900">Direct hospital disbursements within 24 hours.</h4>
              </div>
            </BentoCard>

            <BentoCard className="md:col-span-8 flex items-center justify-between" delay={0.4}>
              <div className="flex-1 pr-10">
                <h4 className="text-2xl font-black tracking-tight text-slate-900 mb-2">Network of 1,200+</h4>
                <p className="text-slate-500 font-bold">Verified specialists across cardiology, orthopaedics, and more.</p>
              </div>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-white overflow-hidden shadow-lg">
                    <ImageWithFallback src={`https://i.pravatar.cc/150?u=doc${i}`} />
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>
        </section>

        {/* Feature Split Section */}
        <section className="py-32 bg-white border-y border-slate-100">
          <div className="container mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <div>
                  <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-[-0.04em] leading-none mb-8">
                    Your recovery,<br />
                    <span className="text-blue-600">uncompromised.</span>
                  </h2>
                  <p className="text-xl text-slate-500 font-bold leading-relaxed max-w-lg">
                    DoctorsMate removes the financial barrier between you and your health. Access the best surgeons with zero upfront stress.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { icon: Landmark, title: "0% Interest", desc: "No hidden fees or processing surprises." },
                    { icon: Clock, title: "24h Setup", desc: "From consult to approved financing in a day." },
                    { icon: User, title: "Expert Care", desc: "Consultations with top-tier verified surgeons." },
                    { icon: Shield, title: "Data Vault", desc: "HIPAA-compliant medical document storage." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-3 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-900 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <item.icon size={20} />
                      </div>
                      <h4 className="font-black text-slate-900 tracking-tight">{item.title}</h4>
                      <p className="text-sm font-bold text-slate-400 leading-snug">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-blue-50/50 rounded-[4rem] blur-3xl -z-10" />
                <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl border-[12px] border-slate-50">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1576091160550-2173dba999ef" className="w-full aspect-square object-cover" />
                  <div className="absolute top-8 left-8 p-6 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 max-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                       <Activity className="text-blue-600" size={20} />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Recovery Step</span>
                    </div>
                    <p className="text-xs font-black text-slate-900 uppercase">Consultation Complete</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Surgeon Ecosystem Highlight */}
        <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.15),transparent_50%)]" />
          
          <div className="container mx-auto px-8 relative z-10">
            <div className="max-w-3xl mb-24">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">The Operating Room<br /></h2>
              <p className="text-xl text-slate-400 font-bold leading-relaxed max-w-xl">
                We provide surgeons with a high-fidelity digital infrastructure to manage teleconsults, AI diagnostics, and patient financing in one unified portal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { 
                  icon: Video, 
                  title: "Clinical Connect", 
                  desc: "Ultra-low latency HD teleconsultation with encrypted medical file sharing." 
                },
                { 
                  icon: BrainCircuit, 
                  title: "Dentifrice AI", 
                  desc: "Automated diagnostic reports and procedure risk assessments in real-time." 
                },
                { 
                  icon: FileText, 
                  title: "Smart Billing", 
                  desc: "Generate itemized treatment plans that convert instantly into EMI options." 
                }
              ].map((feature, i) => (
                <div key={i} className="p-10 rounded-[3rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-500 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-blue-600 flex items-center justify-center mb-10 shadow-2xl shadow-blue-900/40 group-hover:scale-110 transition-transform">
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight mb-4">{feature.title}</h3>
                  <p className="text-slate-500 font-bold leading-relaxed group-hover:text-slate-300 transition-colors">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
               <div className="flex items-center gap-10">
                  <div className="text-center">
                    <h5 className="text-4xl font-black mb-1 tracking-tighter">12k+</h5>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Procedures Funded</p>
                  </div>
                  <div className="w-px h-12 bg-white/10" />
                  <div className="text-center">
                    <h5 className="text-4xl font-black mb-1 tracking-tighter">₹150Cr+</h5>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Capital Disbursed</p>
                  </div>
               </div>
               <Button onClick={onStartOnboarding} className="w-full md:w-auto h-16 px-12 rounded-2xl bg-white text-slate-950 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-100 transition-all shadow-2xl shadow-white/5">
                 Join the Network
               </Button>
            </div>
          </div>
        </section>

        {/* Security Trust Section */}
        <section className="py-32 bg-[#FDFDFF]">
          <div className="container mx-auto px-8">
            <div className="bg-white rounded-[4rem] border border-slate-100 p-16 md:p-24 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -mr-48 -mt-48 opacity-60" />
               
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
                  <div className="lg:col-span-7 space-y-10">
                    <Badge className="bg-slate-900 text-white border-none px-4 py-1 font-black text-[9px] uppercase tracking-widest">Compliance First</Badge>
                    <h3 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
                      Fintech security for <br />
                      <span className="text-blue-600">medical intimacy.</span>
                    </h3>
                    <p className="text-xl text-slate-500 font-bold leading-relaxed max-w-xl">
                      We treat your health data like bank-grade assets. DoctorsMate is HIPAA, PCI-DSS, and GDPR compliant from the ground up.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {[
                        { icon: Lock, label: "AES-256 Encryption" },
                        { icon: Shield, label: "SOC 2 Type II" },
                        { icon: Globe, label: "Global Standards" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-all">
                          <item.icon size={18} className="text-blue-600" />
                          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-8">
                       <div className="space-y-2">
                         <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                           <span>Security Status</span>
                           <span className="text-emerald-500">ACTIVE</span>
                         </div>
                         <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                           <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            transition={{ duration: 1.5 }}
                            className="h-full bg-emerald-500" 
                           />
                         </div>
                       </div>
                       <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                            <ShieldCheck size={20} />
                          </div>
                          <div className="flex-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Audited By</p>
                            <p className="text-sm font-black text-slate-900">CyberTrust Global</p>
                          </div>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Pricing Transparency Section */}
        <section className="py-32 bg-slate-50">
          <div className="container mx-auto px-8">
            <div className="max-w-4xl mx-auto text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6">Honest care. <span className="text-blue-600">Zero surprises.</span></h2>
              <p className="text-lg text-slate-500 font-bold">We’ve removed the complexity from medical billing. What you see is exactly what you pay.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { label: 'Booking Fee', value: '₹0', desc: 'No charge for consultation booking.' },
                { label: 'Interest Rate', value: '0%', desc: 'Pure subvented EMI for all patients.' },
                { label: 'Processing', value: 'Instant', desc: 'Paperless digital verification.' }
              ].map((item, i) => (
                <Card key={i} className="p-10 bg-white border-slate-100 rounded-[2.5rem] text-center space-y-4 hover:shadow-xl transition-all">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <h4 className="text-5xl font-black text-slate-900 tracking-tighter">{item.value}</h4>
                  <p className="text-xs font-bold text-slate-500 leading-relaxed">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Global Footer */}
        <footer className="bg-slate-50 border-t border-slate-100 py-20">
          <div className="container mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
              <div className="md:col-span-1 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                    <HeartPulse size={20} />
                  </div>
                  <span className="text-xl font-black tracking-tighter">DoctorsMate.</span>
                </div>
                <p className="text-sm font-bold text-slate-400 leading-relaxed">
                  The future of surgical financing and clinical care, delivered through a single unified portal.
                </p>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Platform</h5>
                <ul className="space-y-4">
                  {['For Patients', 'For Doctors', 'For Hospitals', 'Dentifrice AI'].map(link => (
                    <li key={link}><button className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer">{link}</button></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Company</h5>
                <ul className="space-y-4">
                  {['Our Mission', 'Security Hub', 'Terms of Care', 'Privacy Policy'].map(link => (
                    <li key={link}><button className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer">{link}</button></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Newsletter</h5>
                <div className="flex gap-2">
                  <input placeholder="Email" className="flex-1 h-12 bg-white rounded-xl border border-slate-200 px-4 text-sm font-bold focus:outline-none focus:border-blue-400" />
                  <button className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white"><ArrowRight size={18} /></button>
                </div>
              </div>
            </div>
            
            <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">© 2026 DoctorsMate Fintech Pvt Ltd. Bengaluru, India.</p>
              <div className="flex gap-6">
                {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                  <button key={social} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 cursor-pointer">{social}</button>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Modern Floating CTA */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] px-4 w-full max-w-2xl"
      >
        <div className="bg-slate-900/90 backdrop-blur-2xl rounded-full p-2 border border-white/10 shadow-2xl flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-4 pl-6">
             <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <div key={i} className="w-9 h-9 rounded-full border-2 border-slate-900 overflow-hidden">
                   <ImageWithFallback src={`https://i.pravatar.cc/150?u=user${i}`} />
                 </div>
               ))}
             </div>
             <p className="text-white text-[9px] font-black uppercase tracking-widest">12k+ Active Users</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="ghost" onClick={onLoginRequest} className="flex-1 sm:flex-none h-14 px-8 rounded-full text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">Portal</Button>
            <Button onClick={onStart} className="flex-1 sm:flex-none h-14 px-10 rounded-full bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-500 transition-all">GET LOAN NOW</Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
