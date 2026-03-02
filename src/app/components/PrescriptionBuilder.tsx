import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, X, Download, Send, Pill, Clock, AlertTriangle,
  FileText, Printer, Mail, MessageSquare, Save, Check,
  Search, ChevronDown, Info, Calendar, User, Phone,
  MapPin, Activity, Heart, Shield, Trash2, Eye
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  category: string;
}

interface PrescriptionBuilderProps {
  patientName?: string;
  patientAge?: number;
  patientGender?: string;
  onSave?: (prescription: any) => void;
  onClose?: () => void;
}

const COMMON_MEDICATIONS = [
  { name: 'Paracetamol 500mg', category: 'Analgesic' },
  { name: 'Amoxicillin 500mg', category: 'Antibiotic' },
  { name: 'Ibuprofen 400mg', category: 'Anti-inflammatory' },
  { name: 'Metformin 500mg', category: 'Antidiabetic' },
  { name: 'Atorvastatin 10mg', category: 'Statin' },
  { name: 'Omeprazole 20mg', category: 'Antacid' },
  { name: 'Amlodipine 5mg', category: 'Antihypertensive' },
  { name: 'Cetirizine 10mg', category: 'Antihistamine' },
  { name: 'Aspirin 75mg', category: 'Antiplatelet' },
  { name: 'Levothyroxine 50mcg', category: 'Thyroid' },
];

const FREQUENCIES = [
  'Once daily',
  'Twice daily',
  'Three times daily',
  'Four times daily',
  'Every 6 hours',
  'Every 8 hours',
  'Every 12 hours',
  'As needed',
  'Before meals',
  'After meals',
  'At bedtime'
];

const DURATIONS = [
  '3 days',
  '5 days',
  '7 days',
  '10 days',
  '14 days',
  '30 days',
  '60 days',
  '90 days',
  'Until next visit',
  'Continuous'
];

export const PrescriptionBuilder: React.FC<PrescriptionBuilderProps> = ({
  patientName = 'John Doe',
  patientAge = 45,
  patientGender = 'Male',
  onSave,
  onClose
}) => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [diagnosis, setDiagnosis] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [advice, setAdvice] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [labTests, setLabTests] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [allergies] = useState(['Penicillin', 'Sulfa drugs']);

  const [currentMed, setCurrentMed] = useState({
    name: '',
    dosage: '',
    frequency: '',
    duration: '',
    instructions: '',
    category: ''
  });

  const filteredMedications = COMMON_MEDICATIONS.filter(med =>
    med.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addMedication = () => {
    if (!currentMed.name || !currentMed.dosage || !currentMed.frequency || !currentMed.duration) {
      toast.error('Please fill all medication fields');
      return;
    }

    const newMed: Medication = {
      id: Date.now().toString(),
      ...currentMed
    };

    setMedications([...medications, newMed]);
    setCurrentMed({
      name: '',
      dosage: '',
      frequency: '',
      duration: '',
      instructions: '',
      category: ''
    });
    setSearchQuery('');
    toast.success('Medication added');
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
    toast.success('Medication removed');
  };

  const handleSavePrescription = () => {
    if (medications.length === 0) {
      toast.error('Add at least one medication');
      return;
    }

    const prescription = {
      patientName,
      patientAge,
      patientGender,
      date: new Date().toLocaleDateString(),
      diagnosis,
      symptoms,
      medications,
      advice,
      labTests,
      followUpDate,
      doctorName: 'Dr. Sarah Wilson',
      doctorLicense: 'MED-2024-12345'
    };

    onSave?.(prescription);
    toast.success('Prescription saved successfully');
  };

  const handleDownloadPDF = () => {
    toast.success('Prescription PDF downloaded');
  };

  const handleSendToPatient = () => {
    toast.success('Prescription sent to patient via email and WhatsApp');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl border-2 border-slate-100 p-8 mb-6 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Digital Prescription</h1>
              <p className="text-slate-600 font-bold">Create and manage patient prescription</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                className="rounded-2xl border-2 font-bold"
              >
                <Eye size={18} className="mr-2" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
              {onClose && (
                <Button
                  variant="ghost"
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-900"
                >
                  <X size={24} />
                </Button>
              )}
            </div>
          </div>

          {/* Patient Info */}
          <div className="grid grid-cols-4 gap-4 p-6 bg-blue-50 rounded-2xl border-2 border-blue-100">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-blue-600 mb-1">Patient Name</p>
              <p className="font-black text-slate-900">{patientName}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-blue-600 mb-1">Age / Gender</p>
              <p className="font-black text-slate-900">{patientAge} yrs / {patientGender}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-blue-600 mb-1">Date</p>
              <p className="font-black text-slate-900">{new Date().toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-blue-600 mb-1">Prescription ID</p>
              <p className="font-black text-slate-900">RX-{Date.now().toString().slice(-6)}</p>
            </div>
          </div>

          {/* Allergies Alert */}
          {allergies.length > 0 && (
            <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-2xl flex items-start gap-3">
              <AlertTriangle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-black text-red-900 mb-1">Known Allergies</p>
                <p className="text-sm text-red-700 font-bold">{allergies.join(', ')}</p>
              </div>
            </div>
          )}
        </div>

        {!showPreview ? (
          <>
            {/* Clinical Information */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <Card className="p-8 rounded-3xl border-2 border-slate-100">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Symptoms</h3>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Patient's chief complaints and symptoms..."
                  className="w-full h-32 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-slate-900 font-medium resize-none focus:outline-none focus:border-blue-500"
                />
              </Card>

              <Card className="p-8 rounded-3xl border-2 border-slate-100">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Diagnosis</h3>
                <textarea
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Clinical diagnosis..."
                  className="w-full h-32 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-slate-900 font-medium resize-none focus:outline-none focus:border-blue-500"
                />
              </Card>
            </div>

            {/* Add Medication */}
            <Card className="p-8 rounded-3xl border-2 border-slate-100 mb-6">
              <h3 className="text-lg font-black text-slate-900 mb-6">Add Medication</h3>
              
              <div className="space-y-4">
                {/* Drug Name Search */}
                <div className="relative">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 block">
                    Medication Name
                  </label>
                  <div className="relative">
                    <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      placeholder="Search medication..."
                      className="pl-12 h-14 rounded-2xl border-2 font-bold"
                    />
                  </div>
                  
                  {/* Suggestions Dropdown */}
                  <AnimatePresence>
                    {showSuggestions && searchQuery && filteredMedications.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-10 w-full mt-2 bg-white border-2 border-slate-200 rounded-2xl shadow-2xl max-h-64 overflow-y-auto"
                      >
                        {filteredMedications.map((med, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              setCurrentMed({ ...currentMed, name: med.name, category: med.category });
                              setSearchQuery(med.name);
                              setShowSuggestions(false);
                            }}
                            className="w-full px-6 py-4 text-left hover:bg-blue-50 transition-colors border-b border-slate-100 last:border-none"
                          >
                            <p className="font-bold text-slate-900">{med.name}</p>
                            <p className="text-xs text-slate-500 font-bold">{med.category}</p>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 block">
                      Dosage
                    </label>
                    <Input
                      value={currentMed.dosage}
                      onChange={(e) => setCurrentMed({ ...currentMed, dosage: e.target.value })}
                      placeholder="e.g., 1 tablet"
                      className="h-14 rounded-2xl border-2 font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 block">
                      Frequency
                    </label>
                    <select
                      value={currentMed.frequency}
                      onChange={(e) => setCurrentMed({ ...currentMed, frequency: e.target.value })}
                      className="w-full h-14 px-4 rounded-2xl border-2 border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      <option value="">Select frequency</option>
                      {FREQUENCIES.map(freq => (
                        <option key={freq} value={freq}>{freq}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 block">
                      Duration
                    </label>
                    <select
                      value={currentMed.duration}
                      onChange={(e) => setCurrentMed({ ...currentMed, duration: e.target.value })}
                      className="w-full h-14 px-4 rounded-2xl border-2 border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      <option value="">Select duration</option>
                      {DURATIONS.map(dur => (
                        <option key={dur} value={dur}>{dur}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 block">
                    Special Instructions
                  </label>
                  <Input
                    value={currentMed.instructions}
                    onChange={(e) => setCurrentMed({ ...currentMed, instructions: e.target.value })}
                    placeholder="e.g., Take with food, avoid alcohol"
                    className="h-14 rounded-2xl border-2 font-bold"
                  />
                </div>

                <Button
                  onClick={addMedication}
                  className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black"
                >
                  <Plus size={20} className="mr-2" />
                  Add to Prescription
                </Button>
              </div>
            </Card>

            {/* Medications List */}
            {medications.length > 0 && (
              <Card className="p-8 rounded-3xl border-2 border-slate-100 mb-6">
                <h3 className="text-lg font-black text-slate-900 mb-6">Prescribed Medications ({medications.length})</h3>
                <div className="space-y-3">
                  {medications.map((med, index) => (
                    <motion.div
                      key={med.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200 hover:border-blue-200 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4 flex-1">
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="font-black text-slate-900 mb-1">{med.name}</h4>
                                <Badge className="bg-blue-100 text-blue-700 border-none text-[9px]">
                                  {med.category}
                                </Badge>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-3">
                              <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Dosage</p>
                                <p className="text-sm font-bold text-slate-900">{med.dosage}</p>
                              </div>
                              <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Frequency</p>
                                <p className="text-sm font-bold text-slate-900">{med.frequency}</p>
                              </div>
                              <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Duration</p>
                                <p className="text-sm font-bold text-slate-900">{med.duration}</p>
                              </div>
                            </div>
                            {med.instructions && (
                              <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
                                <p className="text-xs font-bold text-amber-900 flex items-center gap-2">
                                  <Info size={14} />
                                  {med.instructions}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMedication(med.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            )}

            {/* Additional Advice */}
            <Card className="p-8 rounded-3xl border-2 border-slate-100 mb-6">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Medical Advice</h3>
              <textarea
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                placeholder="Lifestyle modifications, dietary restrictions, general instructions..."
                className="w-full h-32 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-slate-900 font-medium resize-none focus:outline-none focus:border-blue-500"
              />
            </Card>

            {/* Follow-up */}
            <Card className="p-8 rounded-3xl border-2 border-slate-100 mb-6">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Follow-up Date</h3>
              <Input
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="h-14 rounded-2xl border-2 font-bold"
              />
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleSavePrescription}
                className="flex-1 h-16 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-base"
              >
                <Save size={20} className="mr-2" />
                Save Prescription
              </Button>
              <Button
                onClick={handleDownloadPDF}
                variant="outline"
                className="h-16 px-8 rounded-2xl border-2 font-black"
              >
                <Download size={20} className="mr-2" />
                Download PDF
              </Button>
              <Button
                onClick={handleSendToPatient}
                variant="outline"
                className="h-16 px-8 rounded-2xl border-2 font-black"
              >
                <Send size={20} className="mr-2" />
                Send to Patient
              </Button>
            </div>
          </>
        ) : (
          // Preview Mode
          <Card className="p-12 rounded-3xl border-2 border-slate-100 bg-white">
            <div className="max-w-4xl mx-auto">
              {/* Letterhead */}
              <div className="border-b-2 border-slate-200 pb-8 mb-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Dr. Sarah Wilson</h2>
                    <p className="text-slate-600 font-bold">MBBS, MD - Cardiology</p>
                    <p className="text-slate-600 font-bold">License No: MED-2024-12345</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-600 font-bold">Apollo Hospital, Mumbai</p>
                    <p className="text-slate-600 font-bold">+91 98765 43210</p>
                    <p className="text-slate-600 font-bold">dr.sarah@hospital.com</p>
                  </div>
                </div>
              </div>

              {/* Prescription Content */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-xs font-black uppercase text-slate-400 mb-1">Patient</p>
                    <p className="font-black text-slate-900">{patientName}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-slate-400 mb-1">Age/Gender</p>
                    <p className="font-black text-slate-900">{patientAge} / {patientGender}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-slate-400 mb-1">Date</p>
                    <p className="font-black text-slate-900">{new Date().toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-slate-400 mb-1">Rx ID</p>
                    <p className="font-black text-slate-900">RX-{Date.now().toString().slice(-6)}</p>
                  </div>
                </div>

                {diagnosis && (
                  <div>
                    <h3 className="text-sm font-black uppercase text-slate-400 mb-2">Diagnosis</h3>
                    <p className="text-slate-900 font-medium">{diagnosis}</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-black uppercase text-slate-400 mb-4">℞ Medications</h3>
                  <div className="space-y-4">
                    {medications.map((med, i) => (
                      <div key={med.id} className="border-l-4 border-blue-600 pl-4 py-2">
                        <p className="font-black text-slate-900 mb-1">{i + 1}. {med.name}</p>
                        <p className="text-sm font-bold text-slate-700">
                          {med.dosage} - {med.frequency} - {med.duration}
                        </p>
                        {med.instructions && (
                          <p className="text-sm text-slate-600 font-medium italic mt-1">
                            {med.instructions}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {advice && (
                  <div>
                    <h3 className="text-sm font-black uppercase text-slate-400 mb-2">Advice</h3>
                    <p className="text-slate-900 font-medium">{advice}</p>
                  </div>
                )}

                {followUpDate && (
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                    <p className="text-sm font-bold text-emerald-900">
                      Follow-up: {new Date(followUpDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>

              {/* Signature */}
              <div className="mt-12 pt-8 border-t-2 border-slate-200 text-right">
                <div className="inline-block">
                  <div className="w-48 h-16 border-b-2 border-slate-300 mb-2"></div>
                  <p className="font-black text-slate-900">Dr. Sarah Wilson</p>
                  <p className="text-sm text-slate-600 font-bold">Digital Signature</p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
