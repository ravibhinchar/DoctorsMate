import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity, Heart, Thermometer, Wind, Droplet, TrendingUp,
  TrendingDown, Minus, Plus, Calendar, Clock, AlertCircle,
  CheckCircle2, Info, Target, Award, Zap, Brain, Eye,
  Pill, Stethoscope, Scale, Footprints, Moon, Sun, Apple, ChevronRight, Trophy
} from 'lucide-react';
import { Button, Card, Badge, cn } from './UI';
import { toast } from 'sonner';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

// --- TYPES ---
export interface VitalSign {
  id: string;
  type: 'blood_pressure' | 'heart_rate' | 'temperature' | 'oxygen' | 'weight' | 'glucose' | 'respiratory_rate';
  value: string;
  unit: string;
  timestamp: string;
  status: 'normal' | 'warning' | 'critical';
  note?: string;
}

export interface HealthMetric {
  name: string;
  current: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: string;
  icon: React.ReactNode;
  color: string;
}

export interface MedicationReminder {
  id: string;
  name: string;
  dosage: string;
  time: string;
  frequency: string;
  taken: boolean;
  icon: React.ReactNode;
}

// --- MOCK DATA ---
const SAMPLE_VITALS: VitalSign[] = [
  {
    id: 'V-001',
    type: 'blood_pressure',
    value: '120/80',
    unit: 'mmHg',
    timestamp: 'Today, 9:00 AM',
    status: 'normal'
  },
  {
    id: 'V-002',
    type: 'heart_rate',
    value: '72',
    unit: 'bpm',
    timestamp: 'Today, 9:00 AM',
    status: 'normal'
  },
  {
    id: 'V-003',
    type: 'temperature',
    value: '98.6',
    unit: '°F',
    timestamp: 'Today, 9:00 AM',
    status: 'normal'
  },
  {
    id: 'V-004',
    type: 'oxygen',
    value: '98',
    unit: '%',
    timestamp: 'Today, 9:00 AM',
    status: 'normal'
  },
  {
    id: 'V-005',
    type: 'weight',
    value: '75',
    unit: 'kg',
    timestamp: 'Today, 8:00 AM',
    status: 'normal'
  },
  {
    id: 'V-006',
    type: 'glucose',
    value: '95',
    unit: 'mg/dL',
    timestamp: 'Today, 8:30 AM',
    status: 'normal'
  }
];

const BP_TREND_DATA = [
  { date: 'Mon', systolic: 118, diastolic: 78 },
  { date: 'Tue', systolic: 122, diastolic: 82 },
  { date: 'Wed', systolic: 120, diastolic: 80 },
  { date: 'Thu', systolic: 119, diastolic: 79 },
  { date: 'Fri', systolic: 121, diastolic: 81 },
  { date: 'Sat', systolic: 120, diastolic: 80 },
  { date: 'Sun', systolic: 120, diastolic: 80 }
];

const HEART_RATE_DATA = [
  { time: '6 AM', rate: 65 },
  { time: '9 AM', rate: 72 },
  { time: '12 PM', rate: 78 },
  { time: '3 PM', rate: 75 },
  { time: '6 PM', rate: 80 },
  { time: '9 PM', rate: 70 },
  { time: 'Now', rate: 72 }
];

const HEALTH_METRICS: HealthMetric[] = [
  {
    name: 'Steps',
    current: 8450,
    target: 10000,
    unit: 'steps',
    trend: 'up',
    change: '+12%',
    icon: <Footprints size={24} />,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Sleep',
    current: 7.5,
    target: 8,
    unit: 'hours',
    trend: 'stable',
    change: '0%',
    icon: <Moon size={24} />,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    name: 'Water',
    current: 2.1,
    target: 3.0,
    unit: 'liters',
    trend: 'up',
    change: '+5%',
    icon: <Droplet size={24} />,
    color: 'from-cyan-500 to-blue-500'
  },
  {
    name: 'Calories',
    current: 1850,
    target: 2000,
    unit: 'kcal',
    trend: 'down',
    change: '-8%',
    icon: <Apple size={24} />,
    color: 'from-orange-500 to-red-500'
  }
];

const MEDICATIONS: MedicationReminder[] = [
  {
    id: 'MED-001',
    name: 'Aspirin',
    dosage: '75mg',
    time: '9:00 AM',
    frequency: 'Daily',
    taken: true,
    icon: <Pill size={20} />
  },
  {
    id: 'MED-002',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    time: '2:00 PM',
    frequency: 'Daily',
    taken: false,
    icon: <Pill size={20} />
  },
  {
    id: 'MED-003',
    name: 'Omega-3',
    dosage: '1000mg',
    time: '9:00 PM',
    frequency: 'Daily',
    taken: false,
    icon: <Pill size={20} />
  }
];

const HEALTH_SCORE_DATA = [
  { category: 'Cardiovascular', score: 85 },
  { category: 'Respiratory', score: 90 },
  { category: 'Metabolic', score: 78 },
  { category: 'Mental', score: 82 },
  { category: 'Sleep', score: 75 },
  { category: 'Nutrition', score: 88 }
];

// --- VITAL SIGN ICON ---
const getVitalIcon = (type: VitalSign['type'], size = 24) => {
  switch(type) {
    case 'blood_pressure': return <Activity size={size} />;
    case 'heart_rate': return <Heart size={size} />;
    case 'temperature': return <Thermometer size={size} />;
    case 'oxygen': return <Wind size={size} />;
    case 'weight': return <Scale size={size} />;
    case 'glucose': return <Droplet size={size} />;
    case 'respiratory_rate': return <Wind size={size} />;
  }
};

// --- VITAL SIGN COLOR ---
const getVitalColor = (status: VitalSign['status']) => {
  switch(status) {
    case 'normal': return 'from-emerald-500 to-green-500';
    case 'warning': return 'from-amber-500 to-orange-500';
    case 'critical': return 'from-red-500 to-rose-500';
  }
};

// --- VITAL SIGN CARD ---
const VitalSignCard = ({ vital }: { vital: VitalSign }) => {
  const colorClass = getVitalColor(vital.status);
  
  return (
    <Card className="p-6 rounded-3xl border-2 border-slate-50 hover:border-blue-100 transition-all hover:shadow-xl group">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-tr text-white shadow-lg",
          colorClass
        )}>
          {getVitalIcon(vital.type, 28)}
        </div>
        <Badge className={cn(
          "text-[10px] font-black uppercase tracking-wider",
          vital.status === 'normal' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
          vital.status === 'warning' ? "bg-amber-50 text-amber-600 border-amber-100" :
          "bg-red-50 text-red-600 border-red-100"
        )}>
          {vital.status}
        </Badge>
      </div>
      
      <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">
        {vital.type.replace('_', ' ')}
      </h3>
      
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-4xl font-black text-slate-900">{vital.value}</span>
        <span className="text-lg font-bold text-slate-500">{vital.unit}</span>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Clock size={14} />
        <span className="font-medium">{vital.timestamp}</span>
      </div>
      
      {vital.note && (
        <div className="mt-4 p-3 bg-slate-50 rounded-2xl">
          <p className="text-xs text-slate-600 leading-relaxed">{vital.note}</p>
        </div>
      )}
    </Card>
  );
};

// --- HEALTH METRIC CARD ---
const HealthMetricCard = ({ metric }: { metric: HealthMetric }) => {
  const progress = (metric.current / metric.target) * 100;
  
  return (
    <Card className="p-6 rounded-3xl border-2 border-slate-50 hover:border-blue-100 transition-all hover:shadow-xl">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-tr text-white shadow-lg",
          metric.color
        )}>
          {metric.icon}
        </div>
        <div className="flex items-center gap-1.5">
          {metric.trend === 'up' && <TrendingUp className="text-emerald-600" size={16} />}
          {metric.trend === 'down' && <TrendingDown className="text-red-600" size={16} />}
          {metric.trend === 'stable' && <Minus className="text-slate-400" size={16} />}
          <span className={cn(
            "text-sm font-black",
            metric.trend === 'up' ? "text-emerald-600" :
            metric.trend === 'down' ? "text-red-600" :
            "text-slate-400"
          )}>
            {metric.change}
          </span>
        </div>
      </div>
      
      <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">{metric.name}</h3>
      
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-3xl font-black text-slate-900">{metric.current}</span>
        <span className="text-sm font-bold text-slate-500">/ {metric.target} {metric.unit}</span>
      </div>
      
      <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={cn("absolute inset-y-0 left-0 rounded-full bg-gradient-to-r", metric.color)}
        />
      </div>
    </Card>
  );
};

// --- MEDICATION REMINDER CARD ---
const MedicationCard = ({ 
  medication, 
  onToggle 
}: { 
  medication: MedicationReminder; 
  onToggle: (id: string) => void;
}) => {
  return (
    <div className={cn(
      "p-5 rounded-2xl border-2 transition-all",
      medication.taken 
        ? "bg-emerald-50 border-emerald-100" 
        : "bg-white border-slate-100 hover:border-blue-100"
    )}>
      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggle(medication.id)}
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all",
            medication.taken 
              ? "bg-emerald-600 text-white" 
              : "bg-slate-100 text-slate-400 hover:bg-blue-100 hover:text-blue-600"
          )}
        >
          {medication.taken ? <CheckCircle2 size={24} /> : medication.icon}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h4 className={cn(
              "font-bold text-lg truncate",
              medication.taken ? "text-emerald-900 line-through" : "text-slate-900"
            )}>
              {medication.name}
            </h4>
            <Badge className={cn(
              "ml-2 flex-shrink-0",
              medication.taken 
                ? "bg-emerald-100 text-emerald-700 border-emerald-200" 
                : "bg-blue-50 text-blue-600 border-blue-100"
            )}>
              {medication.time}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="font-bold text-slate-600">{medication.dosage}</span>
            <span className="text-slate-400">•</span>
            <span className="font-medium text-slate-500">{medication.frequency}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN HEALTH SUMMARY DASHBOARD ---
export const HealthSummaryDashboard = ({
  vitals = SAMPLE_VITALS
}: {
  vitals?: VitalSign[];
}) => {
  const [medications, setMedications] = useState(MEDICATIONS);
  const [selectedView, setSelectedView] = useState<'overview' | 'vitals' | 'trends' | 'medications'>('overview');

  const handleToggleMedication = (id: string) => {
    setMedications(prev => prev.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ));
    const med = medications.find(m => m.id === id);
    if (med && !med.taken) {
      toast.success(`Marked ${med.name} as taken`);
    }
  };

  const takenCount = medications.filter(m => m.taken).length;
  const overallHealthScore = Math.round(
    HEALTH_SCORE_DATA.reduce((sum, item) => sum + item.score, 0) / HEALTH_SCORE_DATA.length
  );

  return (
    <div className="space-y-8">
      {/* Health Score Overview */}
      <Card className="p-8 rounded-[2.5rem] border-2 border-blue-100 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-xl flex items-center justify-center">
                <Activity className="text-white" size={40} />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider opacity-90">Your Health Score</p>
                <h2 className="text-6xl font-black">{overallHealthScore}</h2>
              </div>
            </div>
            <p className="text-white/90 font-medium text-lg leading-relaxed">
              Your health metrics are looking great! Keep up the good work with your daily routine.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 min-w-[280px]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Medications</p>
                <p className="text-3xl font-black">{takenCount}/{medications.length}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Vitals</p>
                <p className="text-3xl font-black">{vitals.filter(v => v.status === 'normal').length}/{vitals.length}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['overview', 'vitals', 'trends', 'medications'] as const).map((view) => (
          <button
            key={view}
            onClick={() => setSelectedView(view)}
            className={cn(
              "px-8 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all",
              selectedView === view
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
            )}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </button>
        ))}
      </div>

      {/* Content Based on Selected View */}
      {selectedView === 'overview' && (
        <>
          {/* Health Metrics Grid */}
          <div>
            <h3 className="text-2xl font-black text-slate-900 mb-6">Daily Activity</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HEALTH_METRICS.map((metric, i) => (
                <HealthMetricCard key={i} metric={metric} />
              ))}
            </div>
          </div>

          {/* Quick Vitals */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Latest Vitals</h3>
              <Button 
                variant="outline" 
                onClick={() => setSelectedView('vitals')}
                className="rounded-full"
              >
                View All <ChevronRight size={16} className="ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vitals.slice(0, 3).map((vital) => (
                <VitalSignCard key={vital.id} vital={vital} />
              ))}
            </div>
          </div>

          {/* Health Score Radar */}
          <Card className="p-8 rounded-[2.5rem] border-2 border-slate-50">
            <h3 className="text-2xl font-black text-slate-900 mb-6">Health Score Breakdown</h3>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={HEALTH_SCORE_DATA}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 12, fontWeight: 'bold', fill: '#64748b' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 11, fontWeight: 'bold' }} />
                <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} strokeWidth={3} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {selectedView === 'vitals' && (
        <div>
          <h3 className="text-2xl font-black text-slate-900 mb-6">All Vital Signs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vitals.map((vital) => (
              <VitalSignCard key={vital.id} vital={vital} />
            ))}
          </div>
        </div>
      )}

      {selectedView === 'trends' && (
        <>
          {/* Blood Pressure Trend */}
          <Card className="p-8 rounded-[2.5rem] border-2 border-slate-50">
            <h3 className="text-2xl font-black text-slate-900 mb-6">Blood Pressure Trend (7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={BP_TREND_DATA}>
                <defs>
                  <linearGradient id="colorSystolic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDiastolic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <YAxis tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSystolic)" />
                <Area type="monotone" dataKey="diastolic" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorDiastolic)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-8 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500" />
                <span className="text-sm font-bold text-slate-600">Systolic</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-500" />
                <span className="text-sm font-bold text-slate-600">Diastolic</span>
              </div>
            </div>
          </Card>

          {/* Heart Rate Trend */}
          <Card className="p-8 rounded-[2.5rem] border-2 border-slate-50">
            <h3 className="text-2xl font-black text-slate-900 mb-6">Heart Rate Trend (Today)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={HEART_RATE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <YAxis tick={{ fontSize: 12, fontWeight: 'bold' }} domain={[60, 85]} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={4} dot={{ fill: '#ef4444', r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {selectedView === 'medications' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-black text-slate-900">Today's Medications</h3>
            <Badge className="bg-blue-50 text-blue-600 border-blue-100 text-base px-4 py-2">
              {takenCount} / {medications.length} taken
            </Badge>
          </div>
          
          <div className="space-y-4">
            {medications.map((med) => (
              <MedicationCard 
                key={med.id} 
                medication={med} 
                onToggle={handleToggleMedication}
              />
            ))}
          </div>

          {takenCount === medications.length && (
            <Card className="p-8 rounded-3xl bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-100 text-center mt-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Perfect Day!</h3>
              <p className="text-slate-600 font-medium">You've taken all your medications for today. Keep it up!</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};