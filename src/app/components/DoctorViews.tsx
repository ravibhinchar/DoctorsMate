import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Activity, FilePlus, DollarSign, Clock, 
  Plus, Search, Briefcase, Trash2, Send, CheckCircle2,
  Calendar, User, CreditCard, ChevronRight, MessageSquare,
  FileText, ShieldCheck, Upload, AlertCircle, Phone, MapPin, Mail,
  ChevronLeft, MoreHorizontal, Video, Camera, Scan, Zap, BrainCircuit
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area
} from 'recharts';
import { toast } from 'sonner';

const REVENUE_DATA = [
  { name: 'Jan', amount: 45000 },
  { name: 'Feb', amount: 52000 },
  { name: 'Mar', amount: 48000 },
  { name: 'Apr', amount: 61000 },
  { name: 'May', amount: 55000 },
  { name: 'Jun', amount: 67000 },
];

export const DentifriceAIScan = ({ onComplete }: { onComplete: (report: any) => void }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [hasScanned, setHasScanned] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setHasScanned(true);
          onComplete({
            findings: [
              { tooth: '16', condition: 'Deep Caries', severity: 'High' },
              { tooth: '17', condition: 'Marginal Bone Loss', severity: 'Medium' },
              { tooth: '24', condition: 'Periapical Lesion', severity: 'High' }
            ],
            confidence: '98.4%',
            generatedAt: new Date().toLocaleTimeString()
          });
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  return (
    <Card className="border-2 border-dashed border-blue-200 bg-blue-50/30 overflow-hidden relative">
      {!hasScanned ? (
        <div className="p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-200 relative">
            <Scan size={32} className={cn(isScanning && "animate-pulse")} />
            {isScanning && (
              <motion.div 
                className="absolute inset-0 border-2 border-white rounded-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Dentifrice AI Analysis</h4>
            <p className="text-xs text-slate-500 mt-1">Upload X-rays or Intraoral scans for instant diagnostic verification.</p>
          </div>
          {isScanning ? (
            <div className="space-y-2 max-w-xs mx-auto">
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  className="bg-blue-600 h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                />
              </div>
              <p className="text-[10px] font-bold text-blue-600 uppercase animate-pulse">Analyzing structures... {scanProgress}%</p>
            </div>
          ) : (
            <Button size="sm" onClick={startScan} className="bg-blue-600 hover:bg-blue-700">
              <Camera size={16} className="mr-2" /> Start AI Scan
            </Button>
          )}
        </div>
      ) : (
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Badge variant="success" className="bg-emerald-500 text-white">AI Analysis Verified</Badge>
              <span className="text-[10px] text-slate-400 font-bold">Today, 2:45 PM</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setHasScanned(false)}>Rescan</Button>
          </div>
          <div className="space-y-3">
            {[
              { t: '16', c: 'Deep Caries', s: 'High' },
              { t: '17', c: 'Bone Loss', s: 'Medium' },
              { t: '24', c: 'Lesion', s: 'High' }
            ].map((f, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center font-bold text-xs text-slate-600 border border-slate-100">
                    {f.t}
                  </div>
                  <span className="text-sm font-bold text-slate-900">{f.c}</span>
                </div>
                <Badge variant={f.s === 'High' ? 'error' : 'warning'}>{f.s}</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-blue-600 rounded-xl text-white flex items-center gap-3">
            <BrainCircuit size={20} className="shrink-0" />
            <p className="text-[10px] leading-tight font-medium">Diagnostic report generated with 98.4% confidence. This report will be used to justify the treatment plan for lender approval.</p>
          </div>
        </div>
      )}
    </Card>
  );
};

export const DoctorEarningsView = ({ loans }: { loans: any[] }) => {
  const earningsData = [
    { name: 'Mon', amount: 4500 },
    { name: 'Tue', amount: 5200 },
    { name: 'Wed', amount: 4800 },
    { name: 'Thu', amount: 6100 },
    { name: 'Fri', amount: 5500 },
    { name: 'Sat', amount: 3200 },
    { name: 'Sun', amount: 2100 },
  ];

  const totalCommission = loans
    .filter(l => l.status === 'disbursed')
    .reduce((acc, l) => acc + (l.numericAmount * 0.05), 0); // 5% commission mock

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Earnings & Commissions</h2>
          <p className="text-slate-500">Track your referral revenue and payout history.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-100">
          <DollarSign size={18} className="mr-2" /> Request Payout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 text-white border-none p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Earned</p>
          <h3 className="text-3xl font-black text-white">₹{totalCommission.toLocaleString()}</h3>
          <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <CheckCircle2 size={12} /> ₹12,400 available for withdrawal
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Commission Rate</p>
          <h3 className="text-3xl font-black text-slate-900">5.0%</h3>
          <p className="text-xs text-blue-600 mt-2">Standard Medical Partner Tier</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Next Payout</p>
          <h3 className="text-3xl font-black text-slate-900">Feb 22</h3>
          <p className="text-xs text-slate-400 mt-2">Weekly settlement cycle</p>
        </Card>
      </div>

      <Card className="p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-8">Weekly Revenue Trend</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={earningsData}>
              <defs>
                <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Area type="monotone" dataKey="amount" stroke="#10b981" fillOpacity={1} fill="url(#colorEarnings)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="overflow-hidden border-none shadow-sm">
        <div className="p-6 border-b border-slate-50">
          <h3 className="font-bold text-slate-900">Recent Payouts</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reference</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm">
            {[
              { date: 'Feb 15, 2026', amount: '₹14,500', status: 'Completed', ref: 'TXN-9021882' },
              { date: 'Feb 08, 2026', amount: '₹12,200', status: 'Completed', ref: 'TXN-8812991' },
              { date: 'Feb 01, 2026', amount: '₹18,900', status: 'Completed', ref: 'TXN-7721002' },
            ].map((p, i) => (
              <tr key={i} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-slate-600">{p.date}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{p.amount}</td>
                <td className="px-6 py-4">
                  <Badge variant="success">{p.status}</Badge>
                </td>
                <td className="px-6 py-4 text-slate-400 font-mono text-xs">{p.ref}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export const DoctorProfileView = ({}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Wilson',
    specialty: 'Senior Cardiologist',
    experience: '12 Years',
    hospital: 'Apollo Hospitals, Mumbai',
    email: 'sarah.wilson@doctorsmate.com',
    phone: '+91 98765 43210',
    address: 'Apollo Hospitals, Sarjapur Road, Bangalore - 560103',
    linkedin: 'linkedin.com/in/drsarahwilson',
    bio: 'Board-certified cardiologist with over 12 years of experience in non-invasive cardiology and preventative heart care. Dedicated to patient education and personalized treatment plans.',
    registrationNo: 'MCI-12345-SAR-WIL',
    degree: 'MBBS, MD (Cardiology), FACC',
    teleconsultFee: '500',
    clinicFee: '800',
    sessionDuration: '20 mins',
    bankName: 'HDFC Bank',
    accountNo: '**** **** 8921',
    ifsc: 'HDFC0001234',
    payoutType: 'Weekly'
  });

  const handleSave = () => {
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-3xl bg-blue-100 overflow-hidden shadow-inner flex items-center justify-center">
              <User size={48} className="text-blue-400" />
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-slate-100 text-blue-600 hover:bg-blue-50 transition-colors">
              <Camera size={16} />
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">{profile.name}</h2>
            <div className="flex items-center gap-3 mt-1">
              <Badge variant="info">{profile.specialty}</Badge>
              <span className="text-sm text-slate-500 flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-500" /> Verified Professional
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          {isEditing ? (
            <>
              <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-0 overflow-hidden border-none shadow-sm bg-white">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <User size={18} className="text-blue-600" /> Personal Information
              </h3>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ProfileField label="Full Name" value={profile.name} isEditing={isEditing} onChange={(v) => setProfile({...profile, name: v})} />
              <ProfileField label="Email Address" value={profile.email} isEditing={isEditing} onChange={(v) => setProfile({...profile, email: v})} />
              <ProfileField label="Phone Number" value={profile.phone} isEditing={isEditing} onChange={(v) => setProfile({...profile, phone: v})} />
              <ProfileField label="Hospital Affiliation" value={profile.hospital} isEditing={isEditing} onChange={(v) => setProfile({...profile, hospital: v})} />
              <ProfileField label="Practice Address" value={profile.address} isEditing={isEditing} onChange={(v) => setProfile({...profile, address: v})} />
              <ProfileField label="LinkedIn Profile" value={profile.linkedin} isEditing={isEditing} onChange={(v) => setProfile({...profile, linkedin: v})} />
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Professional Bio</label>
                {isEditing ? (
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm bg-slate-50/50"
                    rows={4}
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  />
                ) : (
                  <p className="text-sm text-slate-600 leading-relaxed">{profile.bio}</p>
                )}
              </div>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden border-none shadow-sm bg-white">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Briefcase size={18} className="text-blue-600" /> Professional Credentials
              </h3>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ProfileField label="Registration Number" value={profile.registrationNo} isEditing={isEditing} onChange={(v) => setProfile({...profile, registrationNo: v})} />
              <ProfileField label="Degrees" value={profile.degree} isEditing={isEditing} onChange={(v) => setProfile({...profile, degree: v})} />
              <ProfileField label="Years of Experience" value={profile.experience} isEditing={isEditing} onChange={(v) => setProfile({...profile, experience: v})} />
              <ProfileField label="Specialization" value={profile.specialty} isEditing={isEditing} onChange={(v) => setProfile({...profile, specialty: v})} />
            </div>
          </Card>

          <Card className="p-0 overflow-hidden border-none shadow-sm bg-white">
            <div className="p-6 border-b border-slate-50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <CreditCard size={18} className="text-blue-600" /> Bank & Payout Details
              </h3>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ProfileField label="Bank Name" value={profile.bankName} isEditing={isEditing} onChange={(v) => setProfile({...profile, bankName: v})} />
              <ProfileField label="Account Number" value={profile.accountNo} isEditing={isEditing} onChange={(v) => setProfile({...profile, accountNo: v})} />
              <ProfileField label="IFSC Code" value={profile.ifsc} isEditing={isEditing} onChange={(v) => setProfile({...profile, ifsc: v})} />
              <ProfileField label="Payout Frequency" value={profile.payoutType} isEditing={isEditing} onChange={(v) => setProfile({...profile, payoutType: v})} />
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-slate-900 text-white border-none shadow-xl shadow-slate-200">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Clock size={18} className="text-blue-400" /> Consultation Fees
            </h3>
            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Teleconsultation</p>
                  <Badge variant="success" className="bg-emerald-500/20 text-emerald-400 border-none">Active</Badge>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">₹</span>
                    <input 
                      className="bg-transparent text-xl font-bold outline-none border-b border-white/20 w-full"
                      value={profile.teleconsultFee}
                      onChange={(e) => setProfile({...profile, teleconsultFee: e.target.value})}
                    />
                  </div>
                ) : (
                  <p className="text-2xl font-black">₹{profile.teleconsultFee}</p>
                )}
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">In-Clinic Visit</p>
                  <Badge variant="warning" className="bg-amber-500/20 text-amber-400 border-none">Clinic Link Required</Badge>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">₹</span>
                    <input 
                      className="bg-transparent text-xl font-bold outline-none border-b border-white/20 w-full"
                      value={profile.clinicFee}
                      onChange={(e) => setProfile({...profile, clinicFee: e.target.value})}
                    />
                  </div>
                ) : (
                  <p className="text-2xl font-black">₹{profile.clinicFee}</p>
                )}
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" /> Weekly Availability
            </h3>
            <div className="space-y-3">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                <div key={day} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-none">
                  <span className="text-sm font-medium text-slate-600">{day}</span>
                  <span className="text-xs font-bold text-slate-900">09:00 AM - 05:00 PM</span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2 border-b border-slate-50 last:border-none">
                <span className="text-sm font-medium text-slate-400">Sat - Sun</span>
                <span className="text-[10px] font-bold text-slate-300 uppercase">Unavailable</span>
              </div>
              <Button variant="ghost" className="w-full mt-2 h-10 text-xs">Configure Hours</Button>
            </div>
          </Card>

          <Card className="bg-emerald-50 border-emerald-100">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 text-sm">Profile Verified</h4>
                <p className="text-xs text-emerald-600 mt-1 leading-relaxed">Your professional credentials were last verified on Jan 10, 2026.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

function ProfileField({ label, value, isEditing, onChange }: { label: string, value: string, isEditing: boolean, onChange: (v: string) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{label}</label>
      {isEditing ? (
        <Input 
          className="h-11 bg-slate-50/50 border-slate-200" 
          value={value} 
          onChange={(e) => onChange(e.target.value)} 
        />
      ) : (
        <p className="text-sm font-bold text-slate-900">{value}</p>
      )}
    </div>
  );
}

export const DoctorDashboard = ({ onCreatePlan, onViewPatient, loans }: { onCreatePlan: () => void, onViewPatient: (p: any) => void, loans: any[] }) => {
  const stats = useMemo(() => {
    const totalDisbursed = loans.filter(l => l.status === 'disbursed').reduce((acc, l) => acc + l.numericAmount, 0);
    const pending = loans.filter(l => l.status === 'pending' || l.status === 'review').length;
    return { totalDisbursed, pending };
  }, [loans]);

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Doctor Dashboard</h1>
          <p className="text-slate-500">Welcome back, Dr. Sarah. You have {stats.pending} pending referrals.</p>
        </div>
        <Button size="lg" onClick={onCreatePlan} className="w-full md:w-auto shadow-lg shadow-blue-100">
          <Plus size={20} className="mr-2" /> New Treatment Plan
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Patients" value="1,284" trend="+12%" icon={<Users className="text-blue-600" />} />
        <StatCard label="Teleconsultations" value="48" trend="+5%" icon={<Activity className="text-emerald-600" />} />
        <StatCard label="Total Disbursed" value={`₹${(stats.totalDisbursed / 100000).toFixed(1)}L`} trend="+18%" icon={<DollarSign className="text-amber-600" />} />
        <StatCard label="Pending Referrals" value={stats.pending.toString()} trend="-2" icon={<Clock className="text-slate-600" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900">Revenue Analytics</h3>
            <div className="flex gap-2">
              <select className="bg-slate-50 border-none rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-50 grid grid-cols-2 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Today's Earnings</p>
                <p className="text-xl font-bold text-slate-900">₹12,400</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Average Ticket</p>
                <p className="text-xl font-bold text-slate-900">₹85,000</p>
             </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Active Referrals</h3>
            <div className="space-y-4">
              {loans.length === 0 ? (
                <div className="text-center py-12 text-slate-400">No active referrals</div>
              ) : (
                loans.map((loan) => (
                  <div 
                    key={loan.id} 
                    onClick={() => onViewPatient(loan)}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group border border-transparent hover:border-slate-100"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold shrink-0">
                      {loan.patient[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">{loan.patient}</h4>
                      <p className="text-xs text-slate-500">{loan.amount} • {loan.date}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={loan.status === 'pending' || loan.status === 'review' ? 'warning' : 'success'}>
                        {loan.status}
                      </Badge>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                ))
              )}
            </div>
            <Button variant="ghost" className="w-full mt-6" onClick={() => onViewPatient(null)}>View All Referrals</Button>
          </Card>

          <Card className="bg-slate-50 border-none">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" /> Today's Schedule
            </h3>
            <div className="space-y-4">
              {[
                { time: '02:30 PM', patient: 'Robert Fox', type: 'Follow-up' },
                { time: '04:00 PM', patient: 'Esther Howard', type: 'Teleconsult' },
              ].map((apt, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-[10px] font-bold text-slate-400 pt-0.5">{apt.time}</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{apt.patient}</p>
                    <p className="text-[10px] text-slate-500">{apt.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

function StatCard({ label, value, trend, icon }: any) {
  return (
    <Card className="flex flex-col justify-between p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-slate-50 rounded-xl">{icon}</div>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-lg",
          trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"
        )}>
          {trend}
        </span>
      </div>
      <div>
        <p className="text-sm text-slate-500 mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </Card>
  );
}

export const PatientsListView = ({ loans, onViewPatient }: { loans: any[], onViewPatient: (p: any) => void }) => {
  const [search, setSearch] = useState('');
  
  const filtered = loans.filter(l => l.patient.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Patients</h2>
          <p className="text-slate-500">Manage all your patients and their financing status.</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search patients..." 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Card className="overflow-hidden border-none shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Patient Name</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Treatment ID</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Financing</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map(p => (
              <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs">
                      {p.patient[0]}
                    </div>
                    <span className="font-bold text-slate-900">{p.patient}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{p.id}</td>
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900 text-sm">{p.amount}</p>
                  <p className="text-[10px] text-slate-400">0% Interest EMI</p>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={p.status === 'disbursed' ? 'success' : 'warning'}>{p.status}</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm" onClick={() => onViewPatient(p)}>Details</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export const PatientDetailView = ({ patient, onBack }: { patient: any, onBack: () => void }) => {
  if (!patient) return <div className="p-8 text-center text-slate-400">No patient selected</div>;

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-3xl font-bold text-slate-900">Case Details: {patient.id}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-2xl font-bold">
                  {patient.patient[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{patient.patient}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><Phone size={14} /> +91 98765 43210</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> Mumbai, India</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><MessageSquare size={16} className="mr-2" /> Message</Button>
                <Button variant="outline" size="sm"><FileText size={16} /></Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 border-t border-slate-50 pt-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block">Primary Diagnosis</label>
                <p className="font-medium text-slate-900">Total Knee Replacement (Left)</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block">Referral Date</label>
                <p className="font-medium text-slate-900">{patient.date}</p>
              </div>
            </div>
          </Card>

          {patient.aiReport && (
            <Card className="border-emerald-100 bg-emerald-50/30">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-emerald-900">
                <BrainCircuit size={20} className="text-emerald-600" /> Dentifrice AI Diagnostic Report
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {patient.aiReport.findings.map((f: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-100 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs border border-emerald-100">
                        {f.tooth}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{f.condition}</span>
                    </div>
                    <Badge variant={f.severity === 'High' ? 'error' : 'warning'}>{f.severity}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-emerald-600 uppercase tracking-wider px-1">
                <span>Confidence: {patient.aiReport.confidence}</span>
                <span>Verified: {patient.aiReport.generatedAt}</span>
              </div>
            </Card>
          )}

          <Card>
            <h3 className="font-bold mb-6 text-lg">Financing Status</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Total Loan Amount</p>
                  <p className="text-xl font-bold text-slate-900">{patient.amount}</p>
                </div>
                <Badge variant={patient.status === 'disbursed' ? 'success' : 'warning'} className="px-4 py-1">
                  {patient.status.toUpperCase()}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-slate-900">Loan Pipeline Progress</span>
                  <span className="text-blue-600 font-bold">75%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
                <div className="flex justify-between gap-2">
                  {['Applied', 'Review', 'Approved', 'Disbursed'].map((step, i) => (
                    <div key={step} className="flex flex-col items-center gap-1 flex-1">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        i <= 2 ? "bg-blue-600" : "bg-slate-200"
                      )} />
                      <span className={cn(
                        "text-[10px] font-bold",
                        i <= 2 ? "text-blue-600" : "text-slate-400"
                      )}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4">Treatment History</h3>
            <div className="space-y-4">
              {[
                { date: 'Feb 16, 2026', event: 'Treatment Plan Created', doctor: 'Dr. Sarah Wilson' },
                { date: 'Feb 15, 2026', event: 'Teleconsultation Completed', doctor: 'Dr. Sarah Wilson' },
                { date: 'Feb 14, 2026', event: 'Initial Inquiry', doctor: 'DoctorsMate AI' },
              ].map((h, i) => (
                <div key={i} className="flex gap-4 border-l-2 border-slate-100 pl-4 pb-4">
                  <div className="shrink-0 w-24">
                    <p className="text-[10px] font-bold text-slate-400">{h.date}</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{h.event}</p>
                    <p className="text-xs text-slate-500">By {h.doctor}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-900 text-white border-none">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Activity size={18} /> Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="secondary" className="w-full bg-white/10 border-none text-white hover:bg-white/20">Schedule Surgery</Button>
              <Button variant="secondary" className="w-full bg-white/10 border-none text-white hover:bg-white/20">Upload Reports</Button>
              <Button variant="secondary" className="w-full bg-white/10 border-none text-white hover:bg-white/20">Refer to Specialist</Button>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4">Patient Documents</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <FileText className="text-blue-600" size={18} />
                  <span className="text-xs font-bold text-slate-700">MRI_Scan_Knee.pdf</span>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <FileText className="text-blue-600" size={18} />
                  <span className="text-xs font-bold text-slate-700">Blood_Work_Feb.pdf</span>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <Button variant="outline" className="w-full border-dashed"><Upload size={14} className="mr-2" /> Add Document</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const VerificationStatusView = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Verification Center</h2>
        <p className="text-slate-500">Manage your professional credentials and hospital affiliations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm bg-blue-600 text-white">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <Badge variant="success" className="bg-emerald-400 text-white border-none">Active</Badge>
          </div>
          <h3 className="text-xl font-bold mb-2">MCI Verified Professional</h3>
          <p className="text-sm opacity-80 mb-6">Your medical registration is verified. You can refer patients for 0% interest financing.</p>
          <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
            <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Registration Number</p>
            <p className="font-mono font-bold">MCI-12345-SAR-WIL</p>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h4 className="font-bold mb-4 text-sm">Security Score</h4>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path className="text-slate-100" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="4" />
                  <path className="text-emerald-500" strokeDasharray="92, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="4" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-emerald-600">92%</div>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">High Trust Profile</p>
                <p className="text-xs text-slate-500">Your profile is more secure than 85% of other doctors.</p>
              </div>
            </div>
          </Card>

          <Card>
             <h4 className="font-bold mb-4 text-sm">Action Items</h4>
             <div className="space-y-3">
               <div className="flex items-center gap-3">
                 <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                   <CheckCircle2 size={12} />
                 </div>
                 <span className="text-xs font-medium text-slate-600">KYC Update</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                   <CheckCircle2 size={12} />
                 </div>
                 <span className="text-xs font-medium text-slate-600">Hospital NOC</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                   <AlertCircle size={12} />
                 </div>
                 <span className="text-xs font-medium text-slate-900">Renew Signature (Expires in 12 days)</span>
               </div>
             </div>
          </Card>
        </div>
      </div>

      <Card>
        <h3 className="font-bold mb-6">Verification Steps</h3>
        <div className="space-y-0">
          {[
            { title: 'Identity Verification', desc: 'Government ID & Selfie check completed', status: 'completed' },
            { title: 'Medical License', desc: 'MCI/DCI registration verified by admin', status: 'completed' },
            { title: 'Hospital Affiliation', desc: 'Apollo Hospital (Mumbai) link verified', status: 'completed' },
            { title: 'Digital Signature', desc: 'Token based e-sign setup', status: 'pending' },
          ].map((step, i) => (
            <div key={i} className="flex gap-4 group">
              <div className="flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                  step.status === 'completed' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                )}>
                  {step.status === 'completed' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                </div>
                {i < 3 && <div className="w-0.5 h-12 bg-slate-100" />}
              </div>
              <div className="pt-2 pb-6">
                <h4 className={cn("font-bold text-sm", step.status === 'completed' ? "text-slate-900" : "text-slate-500")}>{step.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{step.desc}</p>
                {step.status === 'pending' && <Button size="sm" variant="outline" className="mt-3">Complete Step</Button>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export const ScheduleView = ({ loans }: { loans: any[] }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isAdding, setIsAdding] = useState(false);
  const [newAppt, setNewAppt] = useState({ patient: '', time: '09:00', type: 'Teleconsult' });

  const appointments = useMemo(() => {
    // Combine mock data with loans that have a date
    const base = [
      { id: '1', patient: 'Robert Fox', time: '02:30 PM', type: 'Follow-up', status: 'confirmed' },
      { id: '2', patient: 'Esther Howard', time: '04:00 PM', type: 'Teleconsult', status: 'confirmed' },
    ];
    
    const fromLoans = loans.map(l => ({
      id: l.id,
      patient: l.patient,
      time: '10:00 AM', // Default time for demo
      type: 'Surgery Prep',
      status: l.status === 'disbursed' ? 'confirmed' : 'pending'
    }));

    return [...base, ...fromLoans];
  }, [loans]);

  const handleAddAppointment = () => {
    if (!newAppt.patient) return toast.error('Please enter patient name');
    toast.success(`Appointment scheduled for ${newAppt.patient}`);
    setIsAdding(false);
    setNewAppt({ patient: '', time: '09:00', type: 'Teleconsult' });
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Schedule</h2>
          <p className="text-slate-500">Manage your consultations and surgical procedures.</p>
        </div>
        <Button onClick={() => setIsAdding(true)} className="shadow-lg shadow-blue-100">
          <Plus size={20} className="mr-2" /> New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Side */}
        <Card className="lg:col-span-4 p-4">
          <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="font-bold text-slate-900">February 2026</h3>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" className="p-1 h-8 w-8"><ChevronLeft size={16} /></Button>
              <Button variant="ghost" size="sm" className="p-1 h-8 w-8"><ChevronRight size={16} /></Button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`${d}-${i}`} className="text-[10px] font-bold text-slate-400 uppercase">{d}</span>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }).map((_, i) => {
              const day = i + 1;
              const isToday = day === 16;
              const isSelected = day === selectedDate.getDate();
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDate(new Date(2026, 1, day))}
                  className={cn(
                    "aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-all relative",
                    isSelected ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "hover:bg-slate-50 text-slate-600",
                    isToday && !isSelected && "text-blue-600"
                  )}
                >
                  {day}
                  {day === 16 && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-blue-600 rounded-full" />}
                  {(day === 20 || day === 22) && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-amber-400 rounded-full" />}
                </button>
              );
            })}
          </div>

          <div className="mt-8 space-y-3">
            <p className="text-[10px] font-bold text-slate-400 uppercase px-2">Upcoming Milestones</p>
            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100 text-amber-900">
              <Activity size={18} />
              <div className="flex-1">
                <p className="text-xs font-bold">Knee Surgery #TMS-8921</p>
                <p className="text-[10px] opacity-80">Scheduled for Feb 22</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Agenda Side */}
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Agenda: {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              </h3>
              <Badge variant="info">{appointments.length} Sessions</Badge>
            </div>

            <div className="space-y-4">
              {appointments.map((appt) => (
                <div key={appt.id} className="flex items-start gap-4 p-4 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
                  <div className="w-20 pt-1">
                    <p className="text-sm font-bold text-slate-900">{appt.time}</p>
                    <p className="text-[10px] text-slate-400 font-medium">60 min</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-900">{appt.patient}</h4>
                      <Badge variant={appt.status === 'confirmed' ? 'success' : 'warning'}>
                        {appt.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Video size={12} className="text-blue-600" /> {appt.type}
                      </p>
                      <button className="text-xs text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        Join Call
                      </button>
                    </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              ))}
              
              {isAdding && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/20"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <Input 
                      placeholder="Patient Name" 
                      value={newAppt.patient}
                      onChange={(e) => setNewAppt({...newAppt, patient: e.target.value})}
                    />
                    <Input 
                      type="time" 
                      value={newAppt.time}
                      onChange={(e) => setNewAppt({...newAppt, time: e.target.value})}
                    />
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-white text-sm"
                      value={newAppt.type}
                      onChange={(e) => setNewAppt({...newAppt, type: e.target.value})}
                    >
                      <option>Teleconsult</option>
                      <option>Surgery Prep</option>
                      <option>Follow-up</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsAdding(false)}>Cancel</Button>
                    <Button size="sm" onClick={handleAddAppointment}>Schedule</Button>
                  </div>
                </motion.div>
              )}
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-slate-900 text-white border-none">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-400" /> Weekly Capacity
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="opacity-60">Consultation Slots</span>
                  <span className="font-bold text-blue-400">12 / 20</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[60%] h-full bg-blue-400" />
                </div>
              </div>
            </Card>
            <Card className="bg-blue-600 text-white border-none">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <MessageSquare size={18} className="text-white" /> Patient Requests
              </h4>
              <p className="text-xs opacity-80 mb-3">You have 3 new appointment requests waiting for approval.</p>
              <Button variant="secondary" size="sm" className="w-full bg-white text-blue-600 border-none">Review Requests</Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PlanBuilder = ({ onBack, onSend }: { onBack: () => void, onSend: (data: any) => void }) => {
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [category, setCategory] = useState('Orthopedics');
  const [items, setItems] = useState([{ id: 1, desc: 'Primary Surgical Procedure', cost: '85000' }]);
  const [offerZeroInterest, setOfferZeroInterest] = useState(true);
  const [aiReport, setAiReport] = useState<any>(null);
  const [docs, setDocs] = useState<{name: string, type: string}[]>([
    { name: 'Hospital_NOC_Template.pdf', type: 'System generated' }
  ]);

  const addDoc = () => {
    toast.info('Opening file selector...');
    setTimeout(() => {
      const newDoc = { name: `Medical_Report_${Math.floor(Math.random()*1000)}.pdf`, type: 'Doctor Uploaded' };
      setDocs(prev => [...prev, newDoc]);
      toast.success('Document attached to treatment plan.');
    }, 1000);
  };

  const total = useMemo(() => {
    return items.reduce((acc, item) => acc + (parseFloat(item.cost) || 0), 0);
  }, [items]);

  const addItem = () => {
    setItems([...items, { id: Date.now(), desc: '', cost: '' }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: number, field: 'desc' | 'cost', value: string) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSend = () => {
    if (!patientName) {
      toast.error('Please enter patient name');
      return;
    }
    if (total === 0) {
      toast.error('Please add at least one item with cost');
      return;
    }
    
    onSend({
      patient: patientName,
      patientEmail: patientEmail,
      patientPhone: patientPhone,
      amount: `₹${(total / 100000).toFixed(2)}L`,
      numericAmount: total,
      doctor: 'Dr. Sarah Wilson',
      doctorEmail: 'sarah.wilson@doctorsmate.com',
      doctorPhone: '+91 98765 43210',
      risk: total > 200000 ? 'Medium' : 'Low',
      aiReport: aiReport,
      medicalDocs: docs
    });
    onBack();
  };

  return (
    <div className="p-8 max-w-4xl mx-auto pb-24">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-3xl font-bold text-slate-900">Surgery Financing Request</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Patient & Case Details</h3>
              <Badge variant="info" className="bg-blue-50 text-blue-600 border-blue-100">Medical Loan Pipeline</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Patient Name</label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <Input 
                    placeholder="Enter full name" 
                    className="pl-10" 
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Specialty Category</label>
                <select 
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Cardiology</option>
                  <option>Orthopedics</option>
                  <option>Dental</option>
                  <option>Dermatology</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Patient Email</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <Input 
                    placeholder="name@example.com" 
                    className="pl-10" 
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Patient Phone</label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <Input 
                    placeholder="+91 00000 00000" 
                    className="pl-10" 
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card>

          {category === 'Dental' && (
            <DentifriceAIScan onComplete={setAiReport} />
          )}

          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Supporting Medical Documents</h3>
              <Button variant="outline" size="sm" onClick={addDoc}>
                <Upload size={16} className="mr-1" /> Attach File
              </Button>
            </div>
            <div className="space-y-3">
              {docs.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                      <FileText size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{doc.name}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{doc.type}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setDocs(docs.filter((_, i) => i !== idx))}
                    className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {docs.length === 0 && (
                <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-2xl">
                  <p className="text-xs text-slate-400">No supporting documents attached</p>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Itemized Treatment Costs</h3>
              <Button variant="secondary" size="sm" onClick={addItem}>
                <Plus size={16} className="mr-1" /> Add Procedure Item
              </Button>
            </div>
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-4 items-end"
                  >
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Description</label>
                      <Input 
                        placeholder="e.g. Implant or Surgical Fee" 
                        value={item.desc}
                        onChange={(e) => updateItem(item.id, 'desc', e.target.value)}
                      />
                    </div>
                    <div className="w-32">
                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Amount (₹)</label>
                      <Input 
                        placeholder="0.00" 
                        type="number"
                        value={item.cost}
                        onChange={(e) => updateItem(item.id, 'cost', e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-3 text-slate-300 hover:text-red-500 transition-colors mb-0.5"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
              <div>
                <span className="text-slate-500 font-medium">Loan Amount Requested</span>
                <p className="text-xs text-slate-400">Total GTV impact</p>
              </div>
              <span className="text-2xl font-extrabold text-slate-900">₹{total.toLocaleString()}</span>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-900 text-white border-none shadow-xl shadow-slate-200">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Zap size={18} className="text-amber-400" /> Lender Approval Control
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div>
                  <p className="text-xs font-bold text-white">0% Interest EMI</p>
                  <p className="text-[10px] text-slate-400">Eligibility: Pre-approved</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                </div>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Estimated Patient EMI</p>
                <p className="text-xl font-black">₹{Math.round(total / 12).toLocaleString()} <span className="text-xs font-normal text-slate-400">/ 12m</span></p>
              </div>
            </div>
          </Card>

          <Card className="bg-blue-50 border-blue-100">
             <h4 className="font-bold text-blue-900 text-sm mb-2">Partner Earnings</h4>
             <p className="text-xs text-blue-700 leading-relaxed mb-4">Your 5% referral commission (₹{(total * 0.05).toLocaleString()}) will be disbursed to your bank after lender approval.</p>
             <ul className="space-y-2">
               <li className="flex items-center gap-2 text-[10px] font-bold text-blue-600">
                 <CheckCircle2 size={12} /> Instant Lender Decision
               </li>
               <li className="flex items-center gap-2 text-[10px] font-bold text-blue-600">
                 <CheckCircle2 size={12} /> No Recourse for Doctors
               </li>
               <li className="flex items-center gap-2 text-[10px] font-bold text-blue-600">
                 <CheckCircle2 size={12} /> Priority Disbursement
               </li>
             </ul>
          </Card>

          <div className="pt-4">
            <Button size="lg" className="w-full shadow-lg shadow-blue-100" onClick={handleSend}>
              <Send size={18} className="mr-2" /> Submit for Approval
            </Button>
            <p className="text-[10px] text-center text-slate-400 mt-4 px-4 leading-relaxed">
              Submitting this request initiates a credit check for the patient and starts the lender verification flow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
