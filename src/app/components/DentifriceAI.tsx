import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Upload, Camera, FileImage, AlertCircle, CheckCircle2,
  Brain, Scan, Download, Share2, FileText, Eye,
  ZoomIn, ChevronRight, ArrowRight, Sparkles, Target,
  Activity, TrendingUp, ClipboardCheck, ChevronLeft, X
} from 'lucide-react';
import { Button, Card, Badge, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
interface DentalImage {
  id: string;
  type: 'intraoral' | 'xray' | 'opg' | 'cbct';
  file: File | null;
  preview: string;
  status: 'uploading' | 'uploaded' | 'analyzing' | 'analyzed';
}

interface AIFinding {
  id: string;
  tooth: string;
  condition: string;
  severity: 'Normal' | 'Mild' | 'Moderate' | 'Severe';
  description: string;
  treatment: string;
}

interface DentifriceReport {
  id: string;
  patientName: string;
  date: string;
  findings: AIFinding[];
  overallScore: number;
  recommendations: string[];
  images: DentalImage[];
}

// --- MOCK DATA ---
const MOCK_FINDINGS: AIFinding[] = [
  {
    id: '1',
    tooth: '#16',
    condition: 'Caries (Decay)',
    severity: 'Moderate',
    description: 'Moderate decay detected on occlusal surface',
    treatment: 'Class I Composite Restoration'
  },
  {
    id: '2',
    tooth: '#36',
    condition: 'Bone Loss',
    severity: 'Mild',
    description: 'Early periodontal bone loss around root',
    treatment: 'Scaling & Root Planing'
  },
  {
    id: '3',
    tooth: '#18',
    condition: 'Impacted Tooth',
    severity: 'Severe',
    description: 'Wisdom tooth impacted horizontally',
    treatment: 'Surgical Extraction Required'
  },
  {
    id: '4',
    tooth: '#21',
    condition: 'Root Canal',
    severity: 'Moderate',
    description: 'Periapical radiolucency indicating infection',
    treatment: 'Endodontic Treatment'
  }
];

// --- PATIENT INPUT INTERFACE ---
export const DentifricePatientInput = ({ 
  onComplete 
}: { 
  onComplete: (data: any) => void 
}) => {
  const [step, setStep] = useState<'symptoms' | 'upload' | 'history'>('symptoms');
  const [symptoms, setSymptoms] = useState({
    pain: false,
    sensitivity: false,
    bleeding: false,
    swelling: false
  });
  const [images, setImages] = useState<DentalImage[]>([]);
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [dentalHistory, setDentalHistory] = useState('');

  const handleFileUpload = (type: DentalImage['type']) => {
    // Mock file upload
    const newImage: DentalImage = {
      id: `img-${Date.now()}`,
      type,
      file: null,
      preview: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600',
      status: 'uploading'
    };
    setImages(prev => [...prev, newImage]);
    
    setTimeout(() => {
      setImages(prev => prev.map(img => 
        img.id === newImage.id ? { ...img, status: 'uploaded' } : img
      ));
      toast.success('Image uploaded successfully');
    }, 1500);
  };

  const handleSubmit = () => {
    toast.success('Dental data submitted for AI analysis');
    onComplete({ symptoms, images, chiefComplaint, dentalHistory });
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Progress Stepper */}
      <div className="flex items-center justify-center mb-12">
        {['symptoms', 'upload', 'history'].map((s, idx) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-all",
                step === s ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : 
                "bg-slate-100 text-slate-400"
              )}>
                {idx + 1}
              </div>
              <span className={cn(
                "text-sm font-bold uppercase tracking-widest",
                step === s ? "text-slate-900" : "text-slate-400"
              )}>
                {s}
              </span>
            </div>
            {idx < 2 && <ChevronRight className="mx-4 text-slate-300" size={20} />}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Symptoms Questionnaire */}
        {step === 'symptoms' && (
          <motion.div
            key="symptoms"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-slate-900 mb-3">Tell us your symptoms</h2>
              <p className="text-slate-500 font-medium">Select all that apply</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { key: 'pain', label: 'Pain', icon: <AlertCircle /> },
                { key: 'sensitivity', label: 'Sensitivity', icon: <Activity /> },
                { key: 'bleeding', label: 'Bleeding Gums', icon: <TrendingUp /> },
                { key: 'swelling', label: 'Swelling', icon: <Target /> }
              ].map(symptom => (
                <button
                  key={symptom.key}
                  onClick={() => setSymptoms(prev => ({ ...prev, [symptom.key]: !prev[symptom.key as keyof typeof symptoms] }))}
                  className={cn(
                    "p-8 rounded-3xl border-2 transition-all flex items-center gap-4 text-left",
                    symptoms[symptom.key as keyof typeof symptoms]
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  )}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center",
                    symptoms[symptom.key as keyof typeof symptoms] ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                  )}>
                    {symptom.icon}
                  </div>
                  <span className="font-bold text-lg">{symptom.label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900 uppercase tracking-widest">Chief Complaint</label>
              <textarea
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                placeholder="Describe your main dental concern..."
                className="w-full h-32 p-6 rounded-3xl border-2 border-slate-200 focus:border-blue-600 outline-none resize-none font-medium"
              />
            </div>

            <Button 
              onClick={() => setStep('upload')}
              className="w-full h-16 rounded-2xl text-base font-black bg-blue-600 hover:bg-blue-700"
            >
              Continue to Upload <ArrowRight className="ml-2" />
            </Button>
          </motion.div>
        )}

        {/* Step 2: Image Upload */}
        {step === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-slate-900 mb-3">Upload Dental Images</h2>
              <p className="text-slate-500 font-medium">Upload intraoral photos or X-rays for AI analysis</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { type: 'intraoral', label: 'Intraoral Photo', icon: <Camera /> },
                { type: 'xray', label: 'X-Ray', icon: <Scan /> },
                { type: 'opg', label: 'OPG', icon: <FileImage /> },
                { type: 'cbct', label: 'CBCT Scan', icon: <Brain /> }
              ].map(item => (
                <button
                  key={item.type}
                  onClick={() => handleFileUpload(item.type as DentalImage['type'])}
                  className="p-8 rounded-3xl border-2 border-dashed border-slate-300 hover:border-blue-600 hover:bg-blue-50 transition-all text-center group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 group-hover:bg-blue-600 flex items-center justify-center mx-auto mb-4 text-slate-400 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <span className="font-bold text-slate-900">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Uploaded Images Preview */}
            {images.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">Uploaded Images</h3>
                <div className="grid grid-cols-3 gap-4">
                  {images.map(img => (
                    <div key={img.id} className="relative rounded-2xl overflow-hidden border-2 border-slate-200 group">
                      <img src={img.preview} alt="" className="w-full h-40 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                        <span className="text-white text-xs font-bold uppercase">{img.type}</span>
                      </div>
                      {img.status === 'uploaded' && (
                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                          <CheckCircle2 size={16} className="text-white" />
                        </div>
                      )}
                      {img.status === 'uploading' && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button 
                variant="outline"
                onClick={() => setStep('symptoms')}
                className="flex-1 h-16 rounded-2xl text-base font-black"
              >
                <ChevronLeft className="mr-2" /> Back
              </Button>
              <Button 
                onClick={() => setStep('history')}
                disabled={images.length === 0}
                className="flex-1 h-16 rounded-2xl text-base font-black bg-blue-600 hover:bg-blue-700"
              >
                Continue <ArrowRight className="ml-2" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Dental History */}
        {step === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-slate-900 mb-3">Dental History</h2>
              <p className="text-slate-500 font-medium">Help us understand your dental background</p>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900 uppercase tracking-widest">Previous Dental Work</label>
              <textarea
                value={dentalHistory}
                onChange={(e) => setDentalHistory(e.target.value)}
                placeholder="Previous fillings, root canals, extractions, allergies to medications..."
                className="w-full h-40 p-6 rounded-3xl border-2 border-slate-200 focus:border-blue-600 outline-none resize-none font-medium"
              />
            </div>

            <div className="flex gap-4">
              <Button 
                variant="outline"
                onClick={() => setStep('upload')}
                className="flex-1 h-16 rounded-2xl text-base font-black"
              >
                <ChevronLeft className="mr-2" /> Back
              </Button>
              <Button 
                onClick={handleSubmit}
                className="flex-1 h-16 rounded-2xl text-base font-black bg-blue-600 hover:bg-blue-700"
              >
                <Sparkles className="mr-2" /> Generate AI Report
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- AI REPORT GENERATION VIEW ---
export const DentifriceReportView = ({ 
  report,
  onBack,
  onShare,
  isDoctorView = false
}: { 
  report?: DentifriceReport;
  onBack: () => void;
  onShare?: () => void;
  isDoctorView?: boolean;
}) => {
  const [selectedFinding, setSelectedFinding] = useState<AIFinding | null>(null);
  const [doctorNotes, setDoctorNotes] = useState('');

  const mockReport: DentifriceReport = report || {
    id: 'RPT-2026-001',
    patientName: 'John Doe',
    date: 'Feb 22, 2026',
    findings: MOCK_FINDINGS,
    overallScore: 72,
    recommendations: [
      'Schedule follow-up consultation within 2 weeks',
      'Consider comprehensive oral examination',
      'Treatment plan required for identified issues',
      'Maintain regular brushing and flossing routine'
    ],
    images: []
  };

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'Normal': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'Mild': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'Moderate': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'Severe': return 'bg-rose-50 text-rose-600 border-rose-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  const handleDownloadPDF = () => {
    toast.success('Report PDF downloaded');
  };

  const handleShareWhatsApp = () => {
    toast.success('Report shared via WhatsApp');
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900">Dentifrice AI Report</h1>
            <p className="text-slate-500 font-medium">Report ID: {mockReport.id}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleDownloadPDF}
            className="h-12 rounded-2xl font-bold"
          >
            <Download size={18} className="mr-2" /> Download PDF
          </Button>
          <Button
            onClick={handleShareWhatsApp}
            className="h-12 rounded-2xl font-bold bg-emerald-600 hover:bg-emerald-700"
          >
            <Share2 size={18} className="mr-2" /> Share on WhatsApp
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Overall Health Score */}
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full border-8 border-blue-100 flex items-center justify-center mx-auto mb-4 relative">
              <span className="text-4xl font-black text-blue-600">{mockReport.overallScore}</span>
              <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-blue-600 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1">Overall Oral Health</h3>
            <p className="text-lg font-bold text-slate-900">Good Condition</p>
          </div>
        </Card>

        {/* Findings Summary */}
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Target size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">{mockReport.findings.length}</h3>
              <p className="text-sm font-bold text-slate-500">Issues Detected</p>
            </div>
          </div>
          <div className="space-y-2">
            {mockReport.findings.map((f, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full", f.severity === 'Severe' ? 'bg-rose-500' : f.severity === 'Moderate' ? 'bg-amber-500' : 'bg-blue-500')} />
                <span className="text-sm font-medium text-slate-700">{f.condition}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Patient Info */}
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Patient Name</p>
              <p className="text-lg font-bold text-slate-900">{mockReport.patientName}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Report Date</p>
              <p className="text-lg font-bold text-slate-900">{mockReport.date}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Analysis By</p>
              <p className="text-sm font-bold text-blue-600 flex items-center gap-2">
                <Brain size={16} /> Dentifrice AI Engine
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Detailed Findings */}
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Detailed Findings</h2>
        <div className="grid gap-4">
          {mockReport.findings.map((finding) => (
            <Card 
              key={finding.id}
              className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all cursor-pointer"
              onClick={() => setSelectedFinding(finding)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge className={cn("text-xs font-bold px-3 py-1 rounded-xl border", getSeverityColor(finding.severity))}>
                      {finding.severity}
                    </Badge>
                    <span className="text-sm font-bold text-slate-900 uppercase tracking-widest">Tooth {finding.tooth}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{finding.condition}</h3>
                  <p className="text-slate-600 font-medium mb-3">{finding.description}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-bold text-blue-600">Recommended:</span>
                    <span className="text-slate-700 font-medium">{finding.treatment}</span>
                  </div>
                </div>
                <ChevronRight className="text-slate-400" size={20} />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <Card className="p-8 rounded-3xl border-2 border-blue-100 bg-blue-50/50 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
            <Sparkles size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-black text-slate-900 mb-4">AI Recommendations</h3>
            <ul className="space-y-3">
              {mockReport.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Doctor Review Section (Only for doctors) */}
      {isDoctorView && (
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-6">Doctor's Review & Notes</h3>
          <div className="space-y-4">
            <textarea
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Add clinical notes, modify findings, or approve AI report..."
              className="w-full h-40 p-6 rounded-2xl border-2 border-slate-200 focus:border-blue-600 outline-none resize-none font-medium"
            />
            <div className="flex gap-3">
              <Button className="flex-1 h-14 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700">
                <CheckCircle2 className="mr-2" /> Approve & Finalize Report
              </Button>
              <Button variant="outline" className="h-14 rounded-2xl font-bold">
                Request Revision
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Finding Detail Modal */}
      <AnimatePresence>
        {selectedFinding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-8"
            onClick={() => setSelectedFinding(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[3rem] p-10 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <Badge className={cn("text-xs font-bold px-3 py-1 rounded-xl border mb-3", getSeverityColor(selectedFinding.severity))}>
                    {selectedFinding.severity}
                  </Badge>
                  <h2 className="text-3xl font-black text-slate-900 mb-2">{selectedFinding.condition}</h2>
                  <p className="text-slate-500 font-bold">Tooth {selectedFinding.tooth}</p>
                </div>
                <button
                  onClick={() => setSelectedFinding(null)}
                  className="w-12 h-12 rounded-2xl hover:bg-slate-100 flex items-center justify-center transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-2">Description</h3>
                  <p className="text-slate-700 font-medium text-lg">{selectedFinding.description}</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-2">Recommended Treatment</h3>
                  <p className="text-blue-600 font-bold text-lg">{selectedFinding.treatment}</p>
                </div>

                <div className="pt-6 border-t-2 border-slate-100">
                  <Button className="w-full h-14 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700">
                    Add to Treatment Plan
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- MAIN DENTIFRICE COMPONENT ---
export const DentifriceAI = () => {
  const [view, setView] = useState<'input' | 'analyzing' | 'report'>('input');
  const [inputData, setInputData] = useState<any>(null);

  const handleInputComplete = (data: any) => {
    setInputData(data);
    setView('analyzing');
    
    // Simulate AI analysis
    setTimeout(() => {
      setView('report');
    }, 3000);
  };

  const handleBackToInput = () => {
    setView('input');
    setInputData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {view === 'input' && (
        <DentifricePatientInput onComplete={handleInputComplete} />
      )}

      {view === 'analyzing' && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full border-8 border-blue-100 border-t-blue-600 animate-spin mx-auto mb-8" />
            <h2 className="text-3xl font-black text-slate-900 mb-3">Analyzing Dental Images</h2>
            <p className="text-slate-500 font-medium">Our AI is processing your dental data...</p>
          </div>
        </div>
      )}

      {view === 'report' && (
        <DentifriceReportView 
          onBack={handleBackToInput}
          isDoctorView={false}
        />
      )}
    </div>
  );
};
