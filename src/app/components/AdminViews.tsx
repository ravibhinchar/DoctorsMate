import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, CheckCircle2, AlertCircle, Clock, Search, 
  Filter, MoreHorizontal, Download, LayoutDashboard,
  Users, CreditCard, ChevronRight, ChevronLeft, ArrowRight,
  TrendingUp, TrendingDown, ShieldCheck, Activity, PieChart, BarChart3,
  ExternalLink, FileText, CheckCircle, Upload, DollarSign, BrainCircuit, Scan, User, Mail, MapPin, Phone
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area,
  Cell, Pie
} from 'recharts';
import { toast } from 'sonner';

const PIPELINE_STAGES = [
  { id: 'pending', name: 'Verification', color: 'slate' },
  { id: 'review', name: 'Risk Review', color: 'amber' },
  { id: 'approved', name: 'Approved', color: 'blue' },
  { id: 'disbursed', name: 'Disbursed', color: 'emerald' },
];

function StatItem({ label, value, trend, icon }: any) {
  return (
    <Card className="border-none shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="p-2.5 bg-slate-50 rounded-xl">{icon}</div>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-lg",
          trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"
        )}>{trend}</span>
      </div>
      <p className="text-sm text-slate-500 mb-1">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </Card>
  );
}

export const LoanDetailView = ({ loan, onBack, onUpdateStatus }: { loan: any, onBack: () => void, onUpdateStatus: (id: string, status: any) => void }) => {
  const [isFlagging, setIsFlagging] = useState(false);

  if (!loan) return null;

  const currentStageIndex = PIPELINE_STAGES.findIndex(s => s.id === loan.status);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 pb-32">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" onClick={onBack}>
          <ChevronLeft size={20} className="mr-1" /> Back to Pipeline
        </Button>
        <Badge variant="info" className="bg-purple-50 text-purple-600 border-purple-100 uppercase tracking-widest text-[10px]">Case ID: {loan.id}</Badge>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{loan.patient}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-slate-500 font-medium">{loan.doctor}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span className="text-slate-500 font-medium">Orthopedics</span>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span className="text-slate-500 font-medium">{loan.date}</span>
          </div>
        </div>
        <div className="flex gap-3 w-full lg:w-auto">
          <Button variant="danger" outline onClick={() => setIsFlagging(true)}>
            <ShieldAlert size={18} className="mr-2" /> Flag for Review
          </Button>
          <Button className="bg-blue-600 shadow-xl shadow-blue-100 px-8" onClick={() => onUpdateStatus(loan.id, 'approved')}>
            <CheckCircle2 size={18} className="mr-2" /> Approve Financing
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-2 bg-white rounded-3xl shadow-sm border border-slate-100">
        {PIPELINE_STAGES.map((stage, idx) => (
          <div key={stage.id} className="relative p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all",
                idx <= currentStageIndex ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-slate-100 text-slate-400"
              )}>
                {idx + 1}
              </div>
              <span className={cn("text-sm font-bold", idx <= currentStageIndex ? "text-slate-900" : "text-slate-400")}>{stage.name}</span>
            </div>
            {idx < PIPELINE_STAGES.length - 1 && (
              <div className={cn(
                "hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 -translate-y-1/2",
                idx < currentStageIndex ? "bg-blue-600" : "bg-slate-100"
              )} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <FileText size={18} className="text-blue-600" /> Medical Case Details
              </h3>
              <Badge variant="success">AI Verified</Badge>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Primary Diagnosis</p>
                  <p className="text-sm font-bold text-slate-900">Severe Osteoarthritis - Right Knee</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Recommended Procedure</p>
                  <p className="text-sm font-bold text-slate-900">Total Knee Replacement (TKR)</p>
                </div>
              </div>

              {loan.aiReport && (
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-2 mb-3">
                    <BrainCircuit size={16} className="text-blue-600" />
                    <span className="text-xs font-bold text-blue-900">Dentifrice AI Insight</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                      <p className="text-[9px] font-bold text-slate-400 uppercase">Confidence</p>
                      <p className="text-sm font-black text-blue-600">{loan.aiReport.confidence}</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                      <p className="text-[9px] font-bold text-slate-400 uppercase">Risk Level</p>
                      <p className="text-sm font-black text-emerald-600">Low</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                      <p className="text-[9px] font-bold text-slate-400 uppercase">Verification</p>
                      <p className="text-sm font-black text-slate-900 italic">MCI-Verified</p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Treatment Cost Breakdown</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Surgical Procedure & Implant</span>
                    <span className="text-sm font-bold text-slate-900">₹85,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Post-Op Physiotherapy (6 Sessions)</span>
                    <span className="text-sm font-bold text-slate-900">₹12,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Diagnostic & Lab Services</span>
                    <span className="text-sm font-bold text-slate-900">₹8,000</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Users size={18} className="text-blue-600" /> Contact Information
              </h3>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Patient Contact</p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Email Address</p>
                        <p className="text-sm font-bold text-slate-900">{loan.patientEmail || `${loan.patient.toLowerCase().replace(/\s+/g, '.')}@example.com`}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Mobile Number</p>
                        <p className="text-sm font-bold text-slate-900">{loan.patientPhone || "+91 98765 43210"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-600 transition-all">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Verified Address</p>
                        <p className="text-sm font-bold text-slate-900 leading-tight">{loan.patientAddress || "123, Maple Street, Indiranagar, Bangalore - 560038"}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Doctor & Hospital Contact</p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Official Email</p>
                        <p className="text-sm font-bold text-slate-900">{loan.doctorEmail || `${loan.doctor.toLowerCase().replace(/dr\.\s+/g, '').replace(/\s+/g, '.')}@hospital.com`}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Reception/Clinic</p>
                        <p className="text-sm font-bold text-slate-900">+91 80-4567-8900</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-all">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Facility Location</p>
                        <p className="text-sm font-bold text-slate-900 leading-tight">Apollo Hospitals, Sarjapur Road, Bangalore</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden">
             <div className="p-6 border-b border-slate-50 bg-slate-50/50">
               <h3 className="font-bold text-slate-900 flex items-center gap-2">
                 <ShieldCheck size={18} className="text-emerald-600" /> Patient Financial Profile
               </h3>
             </div>
             <div className="p-8">
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                 <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">CIBIL Score</p>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-black text-emerald-600">782</p>
                      <Badge variant="success" className="text-[9px]">Excellent</Badge>
                    </div>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Monthly Income</p>
                    <p className="text-xl font-bold text-slate-900">₹65,000</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">DTI Ratio</p>
                    <p className="text-xl font-bold text-slate-900">22.4%</p>
                 </div>
               </div>
               
               <div className="space-y-4">
                 <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Identity Verification (KYC)</p>
                        <p className="text-[10px] text-slate-500">Aadhar & PAN Link Verified</p>
                      </div>
                    </div>
                    <Badge variant="success">Completed</Badge>
                 </div>

                 <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Income Documents</p>
                        <p className="text-[10px] text-slate-500">Form 16 & Salary Slips</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600 font-bold h-8">View Docs</Button>
                 </div>

                 {loan.medicalDocs && loan.medicalDocs.length > 0 && (
                    <div className="pt-4 border-t border-slate-50">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Supporting Medical Files (Doctor Provided)</p>
                      <div className="space-y-2">
                        {loan.medicalDocs.map((doc: any, i: number) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-blue-50/50 border border-blue-100/50 rounded-xl">
                            <div className="flex items-center gap-3">
                              <FileText size={16} className="text-blue-600" />
                              <span className="text-xs font-bold text-slate-700">{doc.name}</span>
                            </div>
                            <Button variant="ghost" size="sm" className="h-7 text-[10px] text-blue-600">Download</Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
               </div>
             </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-slate-900 text-white border-none shadow-2xl">
            <h3 className="font-bold mb-6 flex items-center gap-2 text-blue-400">
              <DollarSign size={18} /> Financial Terms
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Loan Amount</p>
                  <p className="text-3xl font-black text-white">{loan.amount}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Tenure</p>
                  <p className="text-lg font-bold text-white">12 Months</p>
                </div>
              </div>
              
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                 <div className="flex justify-between text-xs font-medium">
                   <span className="text-slate-400">Interest Rate</span>
                   <span className="text-emerald-400 font-bold">0% (Subvented)</span>
                 </div>
                 <div className="flex justify-between text-xs font-medium">
                   <span className="text-slate-400">Monthly EMI</span>
                   <span className="text-white font-bold">₹{Math.round((loan.numericAmount || 0) / 12).toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between text-xs font-medium">
                   <span className="text-slate-400">Processing Fee</span>
                   <span className="text-white font-bold">₹999 (Waived)</span>
                 </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                 <div className="flex justify-between items-center mb-1">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Partner GTV Impact</p>
                    <Badge variant="info" className="bg-blue-500/20 text-blue-400 border-none">5% Comm.</Badge>
                 </div>
                 <p className="text-xl font-bold text-white">₹{((loan.numericAmount || 0) * 0.05).toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Activity size={18} className="text-blue-600" /> Audit Log
            </h3>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {[
                { time: '10:45 AM', action: 'KYC Verified', user: 'System (AI)', color: 'bg-emerald-500' },
                { time: '09:30 AM', action: 'Treatment Plan Uploaded', user: 'Dr. Sarah Wilson', color: 'bg-blue-500' },
                { time: '09:25 AM', action: 'Surgery Fin. Request Created', user: 'John Doe', color: 'bg-slate-400' },
              ].map((log, i) => (
                <div key={i} className="relative pl-8">
                  <div className={cn("absolute left-[9px] top-1.5 w-1.5 h-1.5 rounded-full ring-4 ring-white", log.color)} />
                  <p className="text-xs font-bold text-slate-900">{log.action}</p>
                  <p className="text-[10px] text-slate-500">{log.time} • {log.user}</p>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-xs h-10">View Full History</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const DoctorDetailView = ({ doctor, onBack, onVerify }: { doctor: any, onBack: () => void, onVerify: (id: string) => void }) => {
  if (!doctor) return null;

  const mockDocuments = [
    { name: 'MCI_Registration_Certificate.pdf', type: 'Professional', status: 'Verified' },
    { name: 'Medical_Degree_MBBS.pdf', type: 'Education', status: 'Verified' },
    { name: 'Specialization_MD_Cardiology.pdf', type: 'Education', status: 'Verified' },
    { name: 'Hospital_NOC_Letter.pdf', type: 'Employment', status: 'Pending' },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 pb-32">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" onClick={onBack}>
          <ChevronLeft size={20} className="mr-1" /> Back to Queue
        </Button>
        <Badge variant="info" className="bg-blue-50 text-blue-600 border-blue-100 uppercase tracking-widest text-[10px]">Doctor ID: {doctor.id}</Badge>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold shadow-inner">
            {doctor.name.split(' ').pop()?.[0] || doctor.name[0]}
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">{doctor.name}</h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-slate-500 font-medium">{doctor.specialty}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <Badge variant={doctor.status === 'Verified' ? 'success' : doctor.status === 'Verifying' ? 'info' : 'warning'}>
                {doctor.status}
              </Badge>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="text-slate-500 font-medium">Joined {doctor.date}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 w-full lg:w-auto">
          <Button variant="outline" className="bg-white">
            <MoreHorizontal size={18} className="mr-2" /> More Actions
          </Button>
          {doctor.status !== 'Verified' && (
            <Button className="bg-blue-600 shadow-xl shadow-blue-100 px-8" onClick={() => {
              onVerify(doctor.id);
              onBack();
            }}>
              <CheckCircle size={18} className="mr-2" /> Approve & Verify
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <FileText size={18} className="text-blue-600" /> Professional Credentials
              </h3>
              <Badge variant="info">MCI Verified</Badge>
            </div>
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">MCI Registration No.</p>
                  <p className="text-sm font-bold text-slate-900">MCI-12345-SAR-WIL</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Qualification</p>
                  <p className="text-sm font-bold text-slate-900">MBBS, MD (Cardiology)</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Years of Experience</p>
                  <p className="text-sm font-bold text-slate-900">12+ Years</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Primary Affiliation</p>
                  <p className="text-sm font-bold text-slate-900">Apollo Hospitals, Bangalore</p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-4">Verification Documents</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mockDocuments.map((doc, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                          <FileText size={18} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 truncate max-w-[120px]">{doc.name}</p>
                          <p className="text-[10px] text-slate-400">{doc.type}</p>
                        </div>
                      </div>
                      <Badge variant={doc.status === 'Verified' ? 'success' : 'warning'} className="text-[8px]">
                        {doc.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <CreditCard size={18} className="text-blue-600" /> Banking & Payout Details
              </h3>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Bank Name</p>
                    <p className="text-sm font-bold text-slate-900">HDFC Bank Ltd.</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Account Number</p>
                    <p className="text-sm font-bold text-slate-900">**** **** 8921</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">IFSC Code</p>
                    <p className="text-sm font-bold text-slate-900">HDFC0001234</p>
                  </div>
                </div>
                <div className="p-6 bg-blue-50 rounded-[2.5rem] flex flex-col justify-between">
                   <div>
                     <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Settlement Cycle</p>
                     <h4 className="text-xl font-black text-slate-900">Weekly Payout</h4>
                   </div>
                   <div className="mt-6 flex items-center gap-3">
                     <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                       <DollarSign size={20} />
                     </div>
                     <p className="text-xs font-bold text-slate-500">5% Platform commission applied per successful disbursement.</p>
                   </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-slate-900 text-white border-none shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold mb-6 flex items-center gap-2 text-blue-400">
                <Activity size={18} /> Platform Performance
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Consultations</p>
                  <p className="text-3xl font-black text-white">128</p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Financing Conversion</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-blue-500 rounded-full" />
                    </div>
                    <span className="text-sm font-black">65%</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Current Earnings</p>
                  <p className="text-xl font-black text-emerald-400">₹45,200</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          </Card>

          <Card>
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Mail size={18} className="text-blue-600" /> Contact Info
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Mail size={16} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-900">{doctor.email || doctor.name.toLowerCase().replace(/\s+/g, '.') + '@hospital.com'}</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Phone size={16} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-900">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <MapPin size={16} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-900 leading-tight">Sarjapur Road, Bangalore, 560103</span>
              </div>
            </div>
            <Button variant="ghost" className="w-full mt-6 text-xs h-10">Send Direct Message</Button>
          </Card>

          <Card className="bg-amber-50 border-amber-100">
             <div className="flex items-start gap-3">
               <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
               <p className="text-xs font-medium text-amber-800 leading-relaxed">
                 Doctor has 1 pending document (NOC). Verification can proceed but disbursements will be locked until NOC is verified.
               </p>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const AdminEarningsView = ({ loans, doctors, onViewDoctor }: { loans: any[], doctors: any[], onViewDoctor: (doctor: any) => void }) => {
  const doctorEarnings = useMemo(() => {
    return doctors.map(doc => {
      const docLoans = loans.filter(l => l.doctor === doc.name && l.status === 'disbursed');
      const disbursedAmount = docLoans.reduce((acc, l) => acc + (l.numericAmount || 0), 0);
      const totalCommission = disbursedAmount * 0.05;
      return {
        ...doc,
        dispatched: docLoans.length,
        totalVolume: disbursedAmount,
        commission: totalCommission
      };
    }).sort((a, b) => b.totalVolume - a.totalVolume);
  }, [loans, doctors]);

  const totalPlatformVolume = doctorEarnings.reduce((acc, d) => acc + d.totalVolume, 0);
  const totalPlatformCommission = doctorEarnings.reduce((acc, d) => acc + d.commission, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Partner Financials</h2>
          <p className="text-slate-500">Global overview of doctor commissions and treatment disbursements.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="bg-white"><Download size={18} className="mr-2" /> Report</Button>
           <Button className="bg-blue-600 shadow-lg shadow-blue-100">Settlement Run</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-600 text-white border-none p-6">
          <p className="text-xs font-bold text-blue-100 uppercase tracking-widest mb-1">Total Disbursed (GTV)</p>
          <h3 className="text-3xl font-black">₹{(totalPlatformVolume / 100000).toFixed(2)}L</h3>
          <p className="text-xs text-blue-100 mt-2 flex items-center gap-1 opacity-80">
            <TrendingUp size={12} /> Across all medical partners
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Doctor Commissions</p>
          <h3 className="text-3xl font-black text-slate-900">₹{(totalPlatformCommission / 1000).toFixed(1)}K</h3>
          <p className="text-xs text-emerald-600 mt-2 font-bold flex items-center gap-1">
            <TrendingUp size={12} /> +12.5% from last month
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Active Medical Partners</p>
          <h3 className="text-3xl font-black text-slate-900">{doctors.length}</h3>
          <p className="text-xs text-slate-400 mt-2">Verified & Referrals active</p>
        </Card>
      </div>

      <Card className="overflow-hidden border-none shadow-sm bg-white">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
           <h3 className="font-bold text-slate-900">Doctor Performance & Earnings</h3>
           <div className="relative w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <Input placeholder="Search doctor..." className="pl-10 h-10" />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Doctor Name</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Dispatched</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider text-right">Volume (GTV)</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider text-right">Commission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {doctorEarnings.map((doc, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 cursor-pointer group/name" onClick={() => onViewDoctor(doc)}>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs uppercase group-hover/name:bg-blue-600 group-hover/name:text-white transition-all">
                        {doc.name[4] || doc.name[0]}
                      </div>
                      <span className="font-bold text-slate-900 group-hover/name:text-blue-600 transition-colors">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={doc.status === 'Verified' ? 'success' : 'warning'}>{doc.status}</Badge>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-600">{doc.dispatched} Cases</td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">₹{(doc.totalVolume / 100000).toFixed(2)}L</td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-black text-emerald-600">₹{doc.commission.toLocaleString()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export const DoctorsQueueView = ({ doctors, onVerifyDoctor, onViewDoctor }: { doctors: any[], onVerifyDoctor: (id: string) => void, onViewDoctor: (doctor: any) => void }) => {
  const [search, setSearch] = useState('');
  
  const handleBulkUpload = () => {
    toast.info('Selecting bulk medical registration CSV...');
    setTimeout(() => toast.success('5 doctors added from hospital CSV export.'), 1500);
  };

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 space-y-6"
    >
      <Card className="border-none shadow-sm overflow-hidden bg-white">
        <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="text-xl font-bold text-slate-900">Doctor Verification Queue</h3>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              placeholder="Search Doctor..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Specialty</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider">Applied Date</th>
                <th className="px-6 py-4 font-bold text-slate-400 text-[10px] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((doc) => (
                <tr key={doc.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                        {doc.name.split(' ').pop()?.[0] || doc.name[0]}
                      </div>
                      <div className="cursor-pointer group/name" onClick={() => onViewDoctor(doc)}>
                        <p className="font-bold text-slate-900 text-sm group-hover/name:text-blue-600 transition-colors">{doc.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-[10px] text-slate-400 font-mono tracking-tighter">{doc.id}</p>
                          <div className="w-1 h-1 rounded-full bg-slate-200" />
                          <p className="text-[10px] text-blue-500 font-bold">{doc.email || doc.name.toLowerCase().replace(/\s+/g, '.') + '@hospital.com'}</p>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{doc.specialty}</td>
                  <td className="px-6 py-4">
                    <Badge variant={doc.status === 'Verified' ? 'success' : doc.status === 'Verifying' ? 'info' : 'warning'}>
                      {doc.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{doc.date}</td>
                  <td className="px-6 py-4 text-right">
                    {doc.status !== 'Verified' ? (
                      <Button size="sm" onClick={() => onVerifyDoctor(doc.id)} className="shadow-md shadow-blue-50">Verify Now</Button>
                    ) : (
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><FileText size={16} /></Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreHorizontal size={16} /></Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-600 text-white border-none">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle size={20} />
            <h4 className="font-bold">Verified Network</h4>
          </div>
          <p className="text-3xl font-extrabold mb-1">842</p>
          <p className="text-xs opacity-80">Doctors currently active in the platform.</p>
        </Card>
        <Card className="bg-white">
          <h4 className="font-bold text-slate-900 mb-4 text-sm">Credential Breakdown</h4>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">94%</div>
            <div>
              <p className="text-sm font-bold text-slate-900">High Credibility</p>
              <p className="text-xs text-slate-500">Profiles with verified MCI & NOC documents.</p>
            </div>
          </div>
        </Card>
        <Card className="bg-white border-dashed border-2 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors" onClick={handleBulkUpload}>
          <Upload size={24} className="text-slate-300 mb-2" />
          <p className="text-xs font-bold text-slate-500 uppercase">Mass Verification</p>
          <p className="text-[10px] text-slate-400">Upload bulk CSV for verification</p>
        </Card>
      </div>
    </motion.div>
  );
};

export const RiskManagementView = ({ loans, onViewLoan }: { loans: any[], onViewLoan: (loan: any) => void }) => {
  const [isAuditing, setIsAuditing] = useState(false);

  const runAudit = () => {
    setIsAuditing(true);
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      {
        loading: 'Scanning system for fraudulent patterns...',
        success: 'System Audit Complete: 2 high-risk patterns identified.',
        error: 'Audit failed',
      }
    );
    setTimeout(() => setIsAuditing(false), 2000);
  };

  const pieData = [
    { name: 'Low Risk', value: 70, color: '#10b981' },
    { name: 'Medium Risk', value: 20, color: '#f59e0b' },
    { name: 'High Risk', value: 10, color: '#ef4444' },
  ];

  const riskLogs = [
    { id: 'L-9023', patient: 'Kristin Watson', flag: 'High Ticket Amount', severity: 'High', date: '10 mins ago', aiVerified: false },
    { id: 'L-9022', patient: 'Guy Hawkins', flag: 'Mismatched Bank', severity: 'Medium', date: '1 hour ago', aiVerified: true },
    { id: 'L-9021', patient: 'Jenny Wilson', flag: 'New Location Scan', severity: 'Low', date: '3 hours ago', aiVerified: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Risk Management</h2>
          <p className="text-slate-500">Real-time fraud detection and credit exposure monitoring.</p>
        </div>
        <Button variant="danger" size="lg" onClick={runAudit} disabled={isAuditing} className="shadow-lg shadow-rose-100">
          <ShieldAlert size={20} className="mr-2" /> {isAuditing ? 'Auditing...' : 'Run System Audit'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900">Credit Exposure Trends</h3>
            <Badge variant="info">Real-time</Badge>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { date: '1 Feb', exposure: 400 },
                { date: '4 Feb', exposure: 600 },
                { date: '8 Feb', exposure: 550 },
                { date: '12 Feb', exposure: 900 },
                { date: '16 Feb', exposure: 1200 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="exposure" stroke="#2563eb" strokeWidth={3} dot={{fill: '#2563eb', r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-none shadow-sm flex flex-col h-full bg-white overflow-hidden p-0">
          <div className="p-6 pb-0">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-lg font-bold text-slate-900">Risk Distribution</h3>
              <button className="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-lg hover:bg-slate-50">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-500 font-medium">Portfolio-wide credit health overview</p>
          </div>
          
          <div className="flex-1 p-6 flex flex-col">
            <div className="h-[200px] w-full relative mb-8 group">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={8}
                    cornerRadius={6}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1500}
                    animationBegin={200}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity outline-none cursor-pointer" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-transform group-hover:scale-110">
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight">85</p>
                <div className="flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Score</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-2 mt-auto">
              {pieData.map((risk, idx) => (
                <motion.div 
                  key={risk.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: risk.color }} />
                    <div>
                      <span className="text-xs font-bold text-slate-700 block leading-tight">{risk.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {risk.name === 'High Risk' ? 'Immediate Attention' : risk.name === 'Medium Risk' ? 'Watchlist' : 'Optimal'}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900 block leading-tight">{risk.value}%</span>
                    <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden mt-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${risk.value}%` }}
                        className="h-full rounded-full" 
                        style={{ backgroundColor: risk.color }} 
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-emerald-600 text-white border-none p-6 shadow-xl shadow-emerald-100">
          <div className="flex items-center gap-3 mb-4">
            <BrainCircuit size={24} className="text-emerald-100" />
            <h4 className="font-bold">AI Prevention</h4>
          </div>
          <p className="text-3xl font-black mb-1">82%</p>
          <p className="text-xs opacity-80">Fraud cases caught by Dentifrice AI before submission.</p>
        </Card>
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
           <Card className="p-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Audit Score</p>
             <h3 className="text-2xl font-black text-slate-900">9.4/10</h3>
             <p className="text-xs text-emerald-600 mt-2 font-bold">Excellent Portfolio Health</p>
           </Card>
           <Card className="p-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Blocked Apps</p>
             <h3 className="text-2xl font-black text-slate-900">12</h3>
             <p className="text-xs text-slate-400 mt-2">Prevented this month</p>
           </Card>
           <Card className="p-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Verified Revenue</p>
             <h3 className="text-2xl font-black text-slate-900">₹8.4L</h3>
             <p className="text-xs text-blue-600 mt-2 font-bold">AI-Justified Treatments</p>
           </Card>
        </div>
      </div>

      <Card className="bg-white border-none shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Fraud Alerts</h3>
        <div className="space-y-4">
          {riskLogs.map(log => {
            const linkedLoan = loans.find(l => l.id === log.id);
            return (
              <div 
                key={log.id} 
                onClick={() => linkedLoan && onViewLoan(linkedLoan)}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-transparent hover:border-slate-200 transition-all group cursor-pointer"
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                  log.severity === 'High' ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                )}>
                  <ShieldAlert size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900">{log.flag}</h4>
                      {log.aiVerified && (
                        <Badge variant="success" className="bg-emerald-500/10 text-emerald-600 border-none flex items-center gap-1">
                          <Scan size={10} /> AI Verified
                        </Badge>
                      )}
                    </div>
                    <Badge variant={log.severity === 'High' ? 'error' : 'warning'}>{log.severity} Severity</Badge>
                  </div>
                  <p className="text-xs text-slate-500">Patient: {log.patient} • Ticket: {log.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-400 mb-2">{log.date}</p>
                  <Button variant="outline" size="sm" className="bg-white opacity-0 group-hover:opacity-100 transition-opacity">Investigate</Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
};

export const AdminDashboard = ({ 
  loans, 
  doctors, 
  onUpdateLoanStatus, 
  onVerifyDoctor,
  onViewLoan,
  onViewDoctor
}: { 
  loans: any[], 
  doctors: any[], 
  onUpdateLoanStatus: (id: string, status: any) => void,
  onVerifyDoctor: (id: string) => void,
  onViewLoan: (loan: any) => void,
  onViewDoctor: (doctor: any) => void
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [pipelineState, setPipelineState] = useState<'loans' | 'doctors'>('loans');

  const stats = useMemo(() => {
    const totalActive = loans.reduce((acc, l) => acc + (l.numericAmount || 0), 0);
    const defaults = 0.8;
    const newDocs = doctors.filter(d => d.status === 'Pending').length;
    return { totalActive, defaults, newDocs };
  }, [loans, doctors]);

  const filteredLoans = loans.filter(l => 
    l.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
    l.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const moveLoan = (id: string, currentStatus: string, direction: 'forward' | 'backward') => {
    const currentIndex = PIPELINE_STAGES.findIndex(s => s.id === currentStatus);
    let nextIndex = direction === 'forward' ? currentIndex + 1 : currentIndex - 1;
    
    if (nextIndex >= 0 && nextIndex < PIPELINE_STAGES.length) {
      onUpdateLoanStatus(id, PIPELINE_STAGES[nextIndex].id);
    }
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Operations Control</h1>
          <p className="text-slate-500">System health is normal. {stats.newDocs} doctor verifications pending.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none bg-white">
            <Download size={18} className="mr-2" /> Export
          </Button>
          <Button variant="danger" className="flex-1 md:flex-none">
            <ShieldAlert size={18} className="mr-2" /> Fraud Alerts (2)
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatItem label="Active Loans" value={`₹${(stats.totalActive / 10000000).toFixed(2)} Cr`} trend="+14%" icon={<CreditCard className="text-blue-600" />} />
        <StatItem label="Default Rate" value={`${stats.defaults}%`} trend="-0.2%" icon={<AlertCircle className="text-emerald-600" />} />
        <StatItem label="Pending Verifications" value={stats.newDocs.toString()} trend="+1" icon={<Users className="text-amber-600" />} />
        <StatItem label="Avg. Approval" value="4.2 min" trend="-1m" icon={<Clock className="text-slate-600" />} />
      </div>

      <div className="flex gap-1 bg-slate-200/50 p-1 rounded-xl w-fit">
        <button 
          onClick={() => setPipelineState('loans')}
          className={cn("px-6 py-2 rounded-lg text-sm font-bold transition-all", pipelineState === 'loans' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
        >
          Surgery Financing Pipeline
        </button>
        <button 
          onClick={() => setPipelineState('doctors')}
          className={cn("px-6 py-2 rounded-lg text-sm font-bold transition-all", pipelineState === 'doctors' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
        >
          Medical Partner Queue
        </button>
      </div>

      <AnimatePresence mode="wait">
        {pipelineState === 'loans' ? (
          <motion.div 
            key="loans"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
              {PIPELINE_STAGES.map(stage => {
                const stageLoans = filteredLoans.filter(l => l.status === stage.id);
                return (
                  <div key={stage.id} className="space-y-4 min-h-[400px] bg-slate-100/50 p-3 rounded-2xl border border-slate-100/50">
                    <div className="flex items-center justify-between px-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", {
                          'bg-slate-400': stage.color === 'slate',
                          'bg-amber-400': stage.color === 'amber',
                          'bg-blue-400': stage.color === 'blue',
                          'bg-emerald-400': stage.color === 'emerald',
                        })} />
                        <span className="font-bold text-slate-700 text-sm">{stage.name}</span>
                        <span className="text-xs text-slate-400 font-bold">({stageLoans.length})</span>
                      </div>
                      <MoreHorizontal size={16} className="text-slate-400" />
                    </div>
                    
                    <div className="space-y-3">
                      {stageLoans.map(loan => (
                        <Card key={loan.id} className="p-4 border-none shadow-sm hover:shadow-md transition-all group relative overflow-hidden bg-white cursor-pointer" onClick={() => onViewLoan(loan)}>
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{loan.id}</span>
                              {loan.aiReport && (
                                <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                                  <Scan size={10} /> AI
                                </div>
                              )}
                            </div>
                            <Badge variant={loan.risk === 'High' ? 'error' : loan.risk === 'Medium' ? 'warning' : 'success'}>
                              {loan.risk}
                            </Badge>
                          </div>
                          
                          <div className="mb-3">
                            <h4 className="font-bold text-slate-900 text-sm mb-0.5">{loan.patient}</h4>
                            <div className="flex items-center gap-1.5">
                              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter shrink-0">Surgery Request</p>
                              <div className="w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                              <p className="text-[10px] text-slate-500 font-medium truncate">{loan.doctor}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mb-4">
                            <div className="flex-1 flex flex-col items-center justify-center py-2 bg-slate-50 rounded-xl border border-slate-100/50">
                               <ShieldCheck size={12} className="text-emerald-500 mb-0.5" />
                               <span className="text-[8px] font-bold text-slate-400 uppercase">KYC Done</span>
                            </div>
                            <div 
                               className="flex-1 flex flex-col items-center justify-center py-2 bg-slate-50 rounded-xl border border-slate-100/50 hover:bg-blue-50 hover:border-blue-100 transition-all group/docs cursor-pointer"
                               onClick={(e) => {
                                 e.stopPropagation();
                                 toast.info(`Opening secure document vault for ${loan.patient}...`);
                                 onViewLoan(loan);
                               }}
                            >
                               <FileText size={12} className="text-blue-500 mb-0.5 group-hover/docs:scale-110 transition-transform" />
                               <span className="text-[8px] font-bold text-slate-400 group-hover/docs:text-blue-600 uppercase transition-colors">3 Docs</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center py-2 bg-slate-50 rounded-xl border border-slate-100/50">
                               <Activity size={12} className="text-amber-500 mb-0.5" />
                               <span className="text-[8px] font-bold text-slate-400 uppercase">782 Score</span>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                            <div className="flex flex-col">
                               <p className="text-sm font-black text-slate-900 leading-none">{loan.amount}</p>
                               <p className="text-[9px] text-slate-400 font-bold mt-1">12m • 0% EMI</p>
                            </div>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  moveLoan(loan.id, loan.status, 'backward');
                                }}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400 disabled:opacity-30"
                                disabled={stage.id === 'pending'}
                              >
                                <ChevronLeft size={16} />
                              </button>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  moveLoan(loan.id, loan.status, 'forward');
                                }}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400 disabled:opacity-30"
                                disabled={stage.id === 'disbursed'}
                              >
                                <ChevronRight size={16} />
                              </button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <DoctorsQueueView doctors={doctors} onVerifyDoctor={onVerifyDoctor} onViewDoctor={onViewDoctor} />
        )}
      </AnimatePresence>
    </div>
  );
};
