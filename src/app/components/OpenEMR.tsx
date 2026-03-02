import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText, Activity, AlertCircle, Pill, Calendar,
  TrendingUp, Clipboard, TestTube, Heart, Thermometer,
  Droplet, User, Plus, Edit, Save, X, Check, Search,
  Filter, Download, Upload, Eye, Stethoscope, Zap,
  Shield, Brain, Target, ChevronDown, ChevronRight
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
interface PatientEMR {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  currentMedications: Medication[];
  vitals: VitalSign[];
  encounters: Encounter[];
  labResults: LabResult[];
  problems: Problem[];
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
}

interface VitalSign {
  id: string;
  date: string;
  bp: string;
  pulse: number;
  temp: number;
  weight: number;
  height: number;
  spo2: number;
}

interface Encounter {
  id: string;
  date: string;
  doctor: string;
  chiefComplaint: string;
  diagnosis: string;
  treatment: string;
  notes: string;
}

interface LabResult {
  id: string;
  date: string;
  test: string;
  result: string;
  range: string;
  status: 'Normal' | 'Abnormal' | 'Critical';
}

interface Problem {
  id: string;
  condition: string;
  onset: string;
  status: 'Active' | 'Resolved' | 'Chronic';
  severity: 'Mild' | 'Moderate' | 'Severe';
}

interface ToothCondition {
  number: number;
  status: 'healthy' | 'caries' | 'filled' | 'missing' | 'crown' | 'root_canal' | 'implant';
  notes?: string;
}

// --- MOCK DATA ---
const MOCK_EMR: PatientEMR = {
  id: 'P-001',
  name: 'John Doe',
  age: 35,
  gender: 'Male',
  bloodGroup: 'O+',
  allergies: ['Penicillin', 'Sulfa drugs'],
  chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
  currentMedications: [
    {
      id: 'M-001',
      name: 'Metformin 500mg',
      dosage: '500mg',
      frequency: 'Twice daily',
      startDate: 'Jan 15, 2026',
      prescribedBy: 'Dr. Sarah Wilson'
    },
    {
      id: 'M-002',
      name: 'Amlodipine 5mg',
      dosage: '5mg',
      frequency: 'Once daily',
      startDate: 'Jan 15, 2026',
      prescribedBy: 'Dr. Michael Chen'
    }
  ],
  vitals: [
    {
      id: 'V-001',
      date: 'Feb 22, 2026',
      bp: '130/85',
      pulse: 78,
      temp: 98.2,
      weight: 75,
      height: 175,
      spo2: 98
    },
    {
      id: 'V-002',
      date: 'Feb 15, 2026',
      bp: '128/82',
      pulse: 75,
      temp: 98.0,
      weight: 74.5,
      height: 175,
      spo2: 97
    }
  ],
  encounters: [
    {
      id: 'E-001',
      date: 'Feb 20, 2026',
      doctor: 'Dr. Sarah Wilson',
      chiefComplaint: 'Routine dental checkup',
      diagnosis: 'Mild gingivitis, Caries on #16',
      treatment: 'Scaling and polishing, Composite restoration planned',
      notes: 'Patient advised on oral hygiene. Follow-up in 2 weeks for filling.'
    }
  ],
  labResults: [
    {
      id: 'L-001',
      date: 'Feb 18, 2026',
      test: 'HbA1c',
      result: '6.8%',
      range: '< 7.0%',
      status: 'Normal'
    },
    {
      id: 'L-002',
      date: 'Feb 18, 2026',
      test: 'Fasting Blood Sugar',
      result: '128 mg/dL',
      range: '70-100 mg/dL',
      status: 'Abnormal'
    }
  ],
  problems: [
    {
      id: 'P-001',
      condition: 'Type 2 Diabetes Mellitus',
      onset: 'Jan 2024',
      status: 'Chronic',
      severity: 'Moderate'
    },
    {
      id: 'P-002',
      condition: 'Hypertension',
      onset: 'Jun 2023',
      status: 'Chronic',
      severity: 'Mild'
    }
  ]
};

// --- DENTAL CHART COMPONENT ---
export const DentalChart = ({ 
  onToothSelect 
}: { 
  onToothSelect?: (tooth: number) => void 
}) => {
  const [teethConditions, setTeethConditions] = useState<ToothCondition[]>([
    { number: 16, status: 'caries', notes: 'Moderate decay' },
    { number: 24, status: 'filled', notes: 'Composite restoration' },
    { number: 36, status: 'crown', notes: 'Porcelain crown' },
    { number: 18, status: 'missing', notes: 'Extracted 2023' },
    { number: 46, status: 'root_canal', notes: 'RCT completed' }
  ]);
  
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);

  const getToothCondition = (number: number): ToothCondition | undefined => {
    return teethConditions.find(t => t.number === number);
  };

  const getToothColor = (status: ToothCondition['status']) => {
    switch (status) {
      case 'healthy': return '#34D399'; // green
      case 'caries': return '#FCA5A5'; // red
      case 'filled': return '#60A5FA'; // blue
      case 'missing': return '#D1D5DB'; // gray
      case 'crown': return '#FBBF24'; // yellow
      case 'root_canal': return '#A78BFA'; // purple
      case 'implant': return '#4ADE80'; // bright green
      default: return '#F3F4F6';
    }
  };

  const handleToothClick = (number: number) => {
    setSelectedTooth(number);
    onToothSelect?.(number);
  };

  const Tooth = ({ number }: { number: number }) => {
    const condition = getToothCondition(number);
    const isSelected = selectedTooth === number;
    
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleToothClick(number)}
        className={cn(
          "w-8 h-10 rounded-lg transition-all relative group",
          isSelected ? "ring-4 ring-blue-600" : ""
        )}
        style={{ 
          backgroundColor: condition ? getToothColor(condition.status) : '#F9FAFB',
          border: '2px solid #E5E7EB'
        }}
      >
        <span className="text-[9px] font-black text-slate-700">{number}</span>
        {condition && (
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-blue-600 border-2 border-white" />
        )}
        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[9px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
          Tooth #{number}
          {condition && (
            <div className="text-[8px] font-medium">{condition.status.replace('_', ' ')}</div>
          )}
        </div>
      </motion.button>
    );
  };

  const upperTeeth = [
    [18, 17, 16, 15, 14, 13, 12, 11],
    [21, 22, 23, 24, 25, 26, 27, 28]
  ];

  const lowerTeeth = [
    [48, 47, 46, 45, 44, 43, 42, 41],
    [31, 32, 33, 34, 35, 36, 37, 38]
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-8 border-2 border-slate-100">
        <h3 className="text-xl font-black text-slate-900 mb-6">Universal Tooth Numbering</h3>
        
        {/* Upper Arch */}
        <div className="mb-8">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Upper Arch</p>
          <div className="flex gap-8 justify-center">
            {upperTeeth.map((quadrant, idx) => (
              <div key={idx} className="flex gap-1.5">
                {quadrant.map(num => <Tooth key={num} number={num} />)}
              </div>
            ))}
          </div>
        </div>

        {/* Lower Arch */}
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Lower Arch</p>
          <div className="flex gap-8 justify-center">
            {lowerTeeth.map((quadrant, idx) => (
              <div key={idx} className="flex gap-1.5">
                {quadrant.map(num => <Tooth key={num} number={num} />)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-7 gap-3">
        {[
          { status: 'healthy', label: 'Healthy' },
          { status: 'caries', label: 'Decay' },
          { status: 'filled', label: 'Filled' },
          { status: 'crown', label: 'Crown' },
          { status: 'root_canal', label: 'Root Canal' },
          { status: 'missing', label: 'Missing' },
          { status: 'implant', label: 'Implant' }
        ].map(item => (
          <div key={item.status} className="flex items-center gap-2">
            <div 
              className="w-5 h-5 rounded-lg border-2 border-slate-200"
              style={{ backgroundColor: getToothColor(item.status as any) }}
            />
            <span className="text-xs font-medium text-slate-600">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Selected Tooth Details */}
      {selectedTooth && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 rounded-3xl p-6 border-2 border-blue-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-lg font-black text-slate-900 mb-1">Tooth #{selectedTooth}</h4>
              {getToothCondition(selectedTooth) && (
                <Badge className="text-xs font-bold px-3 py-1 rounded-xl">
                  {getToothCondition(selectedTooth)!.status.replace('_', ' ').toUpperCase()}
                </Badge>
              )}
            </div>
            <button
              onClick={() => setSelectedTooth(null)}
              className="w-8 h-8 rounded-xl hover:bg-blue-100 flex items-center justify-center transition-all"
            >
              <X size={16} />
            </button>
          </div>
          {getToothCondition(selectedTooth)?.notes && (
            <p className="text-sm text-slate-700 font-medium mb-4">
              {getToothCondition(selectedTooth)!.notes}
            </p>
          )}
          <div className="flex gap-2">
            <Button className="flex-1 h-10 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700">
              <Edit size={14} className="mr-2" /> Edit Condition
            </Button>
            <Button variant="outline" className="flex-1 h-10 rounded-xl font-bold text-sm">
              View History
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// --- PATIENT EMR DASHBOARD ---
export const PatientEMRDashboard = ({ patient = MOCK_EMR }: { patient?: PatientEMR }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'medications' | 'problems' | 'encounters' | 'labs' | 'dental'>('overview');
  const [isEditing, setIsEditing] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FileText size={16} /> },
    { id: 'vitals', label: 'Vitals', icon: <Activity size={16} /> },
    { id: 'medications', label: 'Medications', icon: <Pill size={16} /> },
    { id: 'problems', label: 'Problems', icon: <AlertCircle size={16} /> },
    { id: 'encounters', label: 'Encounters', icon: <Stethoscope size={16} /> },
    { id: 'labs', label: 'Lab Results', icon: <TestTube size={16} /> },
    { id: 'dental', label: 'Dental Chart', icon: <Target size={16} /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-slate-100 px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-black text-3xl">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900 mb-2">{patient.name}</h1>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-slate-600 font-medium">{patient.age} years • {patient.gender}</span>
                  <span className="text-slate-600 font-medium">Blood Group: {patient.bloodGroup}</span>
                  <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    ID: {patient.id}
                  </Badge>
                </div>
                {/* Allergies */}
                {patient.allergies.length > 0 && (
                  <div className="flex items-center gap-2 mt-3">
                    <AlertCircle size={16} className="text-rose-500" />
                    <span className="text-sm font-bold text-rose-600">Allergies:</span>
                    <div className="flex gap-2">
                      {patient.allergies.map(allergy => (
                        <Badge key={allergy} className="text-xs font-bold px-2 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-200">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="h-11 rounded-xl font-bold">
                <Download size={16} className="mr-2" /> Export EMR
              </Button>
              <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                <Plus size={16} className="mr-2" /> New Entry
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all border-2",
                  activeTab === tab.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-3 gap-6">
            {/* Chronic Conditions */}
            <Card className="p-6 rounded-3xl border-2 border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
                  <AlertCircle size={20} />
                </div>
                <h3 className="text-lg font-black text-slate-900">Chronic Conditions</h3>
              </div>
              <div className="space-y-2">
                {patient.chronicConditions.map(condition => (
                  <div key={condition} className="p-3 bg-rose-50 rounded-xl border border-rose-100">
                    <p className="text-sm font-bold text-rose-700">{condition}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Current Medications */}
            <Card className="p-6 rounded-3xl border-2 border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Pill size={20} />
                </div>
                <h3 className="text-lg font-black text-slate-900">Current Medications</h3>
              </div>
              <div className="space-y-3">
                {patient.currentMedications.map(med => (
                  <div key={med.id} className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-sm font-bold text-slate-900 mb-1">{med.name}</p>
                    <p className="text-xs text-slate-600 font-medium">{med.frequency}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Latest Vitals */}
            <Card className="p-6 rounded-3xl border-2 border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Activity size={20} />
                </div>
                <h3 className="text-lg font-black text-slate-900">Latest Vitals</h3>
              </div>
              {patient.vitals[0] && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 font-medium">Blood Pressure</span>
                    <span className="text-lg font-black text-slate-900">{patient.vitals[0].bp}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 font-medium">Heart Rate</span>
                    <span className="text-lg font-black text-slate-900">{patient.vitals[0].pulse} bpm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 font-medium">SpO2</span>
                    <span className="text-lg font-black text-slate-900">{patient.vitals[0].spo2}%</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-3">{patient.vitals[0].date}</p>
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === 'vitals' && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-6">
              {[
                { label: 'Blood Pressure', value: patient.vitals[0].bp, icon: <Heart />, color: 'rose' },
                { label: 'Heart Rate', value: `${patient.vitals[0].pulse} bpm`, icon: <Activity />, color: 'blue' },
                { label: 'Temperature', value: `${patient.vitals[0].temp}°F`, icon: <Thermometer />, color: 'amber' },
                { label: 'SpO2', value: `${patient.vitals[0].spo2}%`, icon: <Droplet />, color: 'emerald' }
              ].map(vital => (
                <Card key={vital.label} className="p-6 rounded-3xl border-2 border-slate-100">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", `bg-${vital.color}-50 text-${vital.color}-600`)}>
                    {vital.icon}
                  </div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{vital.label}</p>
                  <p className="text-3xl font-black text-slate-900">{vital.value}</p>
                </Card>
              ))}
            </div>

            {/* Vitals History */}
            <Card className="p-8 rounded-3xl border-2 border-slate-100">
              <h3 className="text-xl font-black text-slate-900 mb-6">Vitals History</h3>
              <div className="space-y-4">
                {patient.vitals.map(vital => (
                  <div key={vital.id} className="p-6 bg-slate-50 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-slate-900">{vital.date}</span>
                    </div>
                    <div className="grid grid-cols-6 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500 font-medium mb-1">BP</p>
                        <p className="text-slate-900 font-bold">{vital.bp}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium mb-1">Pulse</p>
                        <p className="text-slate-900 font-bold">{vital.pulse}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium mb-1">Temp</p>
                        <p className="text-slate-900 font-bold">{vital.temp}°F</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium mb-1">Weight</p>
                        <p className="text-slate-900 font-bold">{vital.weight} kg</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium mb-1">Height</p>
                        <p className="text-slate-900 font-bold">{vital.height} cm</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-medium mb-1">SpO2</p>
                        <p className="text-slate-900 font-bold">{vital.spo2}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'medications' && (
          <Card className="p-8 rounded-3xl border-2 border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Current Medications</h3>
              <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                <Plus size={16} className="mr-2" /> Add Medication
              </Button>
            </div>
            <div className="space-y-4">
              {patient.currentMedications.map(med => (
                <div key={med.id} className="p-6 bg-blue-50 rounded-2xl border-2 border-blue-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-black text-slate-900 mb-2">{med.name}</h4>
                      <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                        <div>
                          <p className="text-slate-500 font-medium mb-1">Dosage</p>
                          <p className="text-slate-900 font-bold">{med.dosage}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 font-medium mb-1">Frequency</p>
                          <p className="text-slate-900 font-bold">{med.frequency}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 font-medium mb-1">Start Date</p>
                          <p className="text-slate-900 font-bold">{med.startDate}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">Prescribed by: {med.prescribedBy}</p>
                    </div>
                    <Button variant="outline" className="h-10 rounded-xl font-bold">
                      <Edit size={14} className="mr-2" /> Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'problems' && (
          <Card className="p-8 rounded-3xl border-2 border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Problem List</h3>
              <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                <Plus size={16} className="mr-2" /> Add Problem
              </Button>
            </div>
            <div className="space-y-4">
              {patient.problems.map(problem => (
                <div key={problem.id} className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-black text-slate-900 mb-2">{problem.condition}</h4>
                      <div className="flex items-center gap-3">
                        <Badge className={cn(
                          "text-xs font-bold px-3 py-1 rounded-xl border",
                          problem.status === 'Active' ? "bg-rose-50 text-rose-600 border-rose-200" :
                          problem.status === 'Chronic' ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-emerald-50 text-emerald-600 border-emerald-200"
                        )}>
                          {problem.status}
                        </Badge>
                        <Badge className={cn(
                          "text-xs font-bold px-3 py-1 rounded-xl border",
                          problem.severity === 'Severe' ? "bg-rose-50 text-rose-600 border-rose-200" :
                          problem.severity === 'Moderate' ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-blue-50 text-blue-600 border-blue-200"
                        )}>
                          {problem.severity}
                        </Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="h-10 rounded-xl font-bold">
                      <Edit size={14} className="mr-2" /> Update
                    </Button>
                  </div>
                  <p className="text-sm text-slate-600 font-medium">Onset: {problem.onset}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'encounters' && (
          <Card className="p-8 rounded-3xl border-2 border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Clinical Encounters</h3>
            </div>
            <div className="space-y-6">
              {patient.encounters.map(encounter => (
                <div key={encounter.id} className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-black text-slate-900 mb-1">{encounter.doctor}</h4>
                      <p className="text-sm text-slate-600 font-medium">{encounter.date}</p>
                    </div>
                    <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                      {encounter.id}
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Chief Complaint</p>
                      <p className="text-sm text-slate-900 font-medium">{encounter.chiefComplaint}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Diagnosis</p>
                      <p className="text-sm text-slate-900 font-medium">{encounter.diagnosis}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Treatment</p>
                      <p className="text-sm text-slate-900 font-medium">{encounter.treatment}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Clinical Notes</p>
                      <p className="text-sm text-slate-900 font-medium">{encounter.notes}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'labs' && (
          <Card className="p-8 rounded-3xl border-2 border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Laboratory Results</h3>
              <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                <Upload size={16} className="mr-2" /> Upload Results
              </Button>
            </div>
            <div className="space-y-4">
              {patient.labResults.map(result => (
                <div key={result.id} className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h4 className="text-lg font-black text-slate-900">{result.test}</h4>
                        <Badge className={cn(
                          "text-xs font-bold px-3 py-1 rounded-xl border",
                          result.status === 'Normal' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          result.status === 'Abnormal' ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-rose-50 text-rose-600 border-rose-200"
                        )}>
                          {result.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="text-slate-500 font-medium">Result: </span>
                          <span className="text-slate-900 font-bold">{result.result}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-medium">Normal Range: </span>
                          <span className="text-slate-900 font-bold">{result.range}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-medium">{result.date}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="h-10 rounded-xl font-bold">
                      <Eye size={14} className="mr-2" /> View Report
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'dental' && (
          <DentalChart onToothSelect={(tooth) => toast.info(`Selected tooth #${tooth}`)} />
        )}
      </div>
    </div>
  );
};
