import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp, TrendingDown, Users, DollarSign, Activity,
  Calendar, Download, Filter, ArrowUpRight, ArrowDownRight,
  Clock, CheckCircle2, XCircle, AlertCircle, Target,
  BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon,
  Zap, Shield, FileText, CreditCard
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { Button, Card, Badge, cn } from './UI';
import { toast } from 'sonner';

// --- MOCK DATA ---
const REVENUE_DATA = [
  { month: 'Jan', consultations: 45000, financing: 280000, total: 325000 },
  { month: 'Feb', consultations: 52000, financing: 320000, total: 372000 },
  { month: 'Mar', consultations: 48000, financing: 298000, total: 346000 },
  { month: 'Apr', consultations: 61000, financing: 385000, total: 446000 },
  { month: 'May', consultations: 55000, financing: 342000, total: 397000 },
  { month: 'Jun', consultations: 67000, financing: 425000, total: 492000 }
];

const SPECIALTY_DISTRIBUTION = [
  { name: 'Dentistry', value: 45, color: '#3B82F6' },
  { name: 'Cardiology', value: 25, color: '#EF4444' },
  { name: 'Neurology', value: 15, color: '#8B5CF6' },
  { name: 'Orthopedics', value: 10, color: '#F59E0B' },
  { name: 'General', value: 5, color: '#10B981' }
];

const CONSULTATION_TRENDS = [
  { date: 'Week 1', video: 120, audio: 45, chat: 30 },
  { date: 'Week 2', video: 145, audio: 52, chat: 38 },
  { date: 'Week 3', video: 132, audio: 48, chat: 35 },
  { date: 'Week 4', video: 168, audio: 62, chat: 45 }
];

const FINANCING_METRICS = [
  { category: 'Dental Surgery', applications: 48, approved: 42, avgAmount: 125000 },
  { category: 'Cardiac Procedures', applications: 32, approved: 28, avgAmount: 285000 },
  { category: 'Orthopedic Surgery', applications: 24, approved: 21, avgAmount: 195000 },
  { category: 'Eye Surgery', applications: 18, approved: 16, avgAmount: 85000 }
];

const DOCTOR_PERFORMANCE = [
  { name: 'Dr. Sarah Wilson', consultations: 284, rating: 4.9, revenue: 227200, successRate: 98 },
  { name: 'Dr. Michael Chen', consultations: 312, rating: 4.8, revenue: 374400, successRate: 96 },
  { name: 'Dr. Emily Brooks', consultations: 198, rating: 4.7, revenue: 138600, successRate: 97 },
  { name: 'Dr. Alan Rickman', consultations: 156, rating: 4.6, revenue: 124800, successRate: 95 }
];

const USER_ACQUISITION = [
  { date: 'Jan', patients: 450, doctors: 12 },
  { date: 'Feb', patients: 680, doctors: 18 },
  { date: 'Mar', patients: 540, doctors: 15 },
  { date: 'Apr', patients: 820, doctors: 24 },
  { date: 'May', patients: 720, doctors: 20 },
  { date: 'Jun', patients: 950, doctors: 28 }
];

// --- STAT CARD COMPONENT ---
const StatCard = ({
  title,
  value,
  change,
  trend,
  icon,
  color = 'blue'
}: {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color?: string;
}) => {
  return (
    <Card className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(`w-14 h-14 rounded-2xl flex items-center justify-center bg-${color}-50 text-${color}-600`)}>
          {icon}
        </div>
        <Badge className={cn(
          "text-xs font-bold px-3 py-1 rounded-xl flex items-center gap-1 border",
          trend === 'up' 
            ? "bg-emerald-50 text-emerald-600 border-emerald-200" 
            : "bg-rose-50 text-rose-600 border-rose-200"
        )}>
          {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </Badge>
      </div>
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{title}</p>
      <p className="text-4xl font-black text-slate-900">{value}</p>
    </Card>
  );
};

// --- REVENUE ANALYTICS ---
export const RevenueAnalytics = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const totalRevenue = REVENUE_DATA.reduce((sum, item) => sum + item.total, 0);
  const avgMonthlyRevenue = totalRevenue / REVENUE_DATA.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Revenue Analytics</h2>
          <p className="text-slate-600 font-medium">Platform-wide financial performance</p>
        </div>
        <div className="flex gap-3">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
            {['week', 'month', 'year'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  timeRange === range
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                {range}
              </button>
            ))}
          </div>
          <Button variant="outline" className="h-11 rounded-xl font-bold">
            <Download size={16} className="mr-2" /> Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`₹${(totalRevenue / 100000).toFixed(1)}L`}
          change="+18.2%"
          trend="up"
          icon={<DollarSign size={24} />}
          color="blue"
        />
        <StatCard
          title="Consultations Revenue"
          value={`₹${(REVENUE_DATA.reduce((sum, item) => sum + item.consultations, 0) / 100000).toFixed(1)}L`}
          change="+12.5%"
          trend="up"
          icon={<Activity size={24} />}
          color="emerald"
        />
        <StatCard
          title="Financing Revenue"
          value={`₹${(REVENUE_DATA.reduce((sum, item) => sum + item.financing, 0) / 100000).toFixed(1)}L`}
          change="+24.8%"
          trend="up"
          icon={<CreditCard size={24} />}
          color="purple"
        />
        <StatCard
          title="Avg Monthly"
          value={`₹${(avgMonthlyRevenue / 100000).toFixed(1)}L`}
          change="+8.4%"
          trend="up"
          icon={<TrendingUp size={24} />}
          color="amber"
        />
      </div>

      {/* Revenue Trend Chart */}
      <Card className="p-8 rounded-3xl border-2 border-slate-100">
        <h3 className="text-xl font-black text-slate-900 mb-6">Revenue Breakdown (6 Months)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={REVENUE_DATA}>
            <defs>
              <linearGradient id="consultations" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="financing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
            <YAxis stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF', 
                border: '2px solid #E5E7EB', 
                borderRadius: '16px',
                padding: '12px',
                fontWeight: 600
              }}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="consultations" 
              stroke="#3B82F6" 
              strokeWidth={3}
              fill="url(#consultations)" 
              name="Consultations"
            />
            <Area 
              type="monotone" 
              dataKey="financing" 
              stroke="#8B5CF6" 
              strokeWidth={3}
              fill="url(#financing)" 
              name="Financing"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

// --- CONSULTATION ANALYTICS ---
export const ConsultationAnalytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black text-slate-900 mb-2">Consultation Analytics</h2>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Consultation Types Chart */}
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-6">Consultation Types (Weekly)</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={CONSULTATION_TRENDS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
              <YAxis stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFF', 
                  border: '2px solid #E5E7EB', 
                  borderRadius: '16px',
                  padding: '12px',
                  fontWeight: 600
                }}
              />
              <Legend />
              <Bar dataKey="video" fill="#3B82F6" radius={[8, 8, 0, 0]} name="Video" />
              <Bar dataKey="audio" fill="#8B5CF6" radius={[8, 8, 0, 0]} name="Audio" />
              <Bar dataKey="chat" fill="#10B981" radius={[8, 8, 0, 0]} name="Chat" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Specialty Distribution */}
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-6">Specialty Demand</h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={SPECIALTY_DISTRIBUTION}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
                labelLine={false}
              >
                {SPECIALTY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {SPECIALTY_DISTRIBUTION.map(spec => (
              <div key={spec.name} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: spec.color }} />
                <span className="text-sm font-medium text-slate-700">{spec.name}</span>
                <span className="text-sm font-black text-slate-900 ml-auto">{spec.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- FINANCING ANALYTICS ---
export const FinancingAnalytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black text-slate-900 mb-2">Microfinancing Analytics</h2>

      <div className="grid grid-cols-3 gap-6">
        <StatCard
          title="Total Applications"
          value="122"
          change="+32.4%"
          trend="up"
          icon={<FileText size={24} />}
          color="blue"
        />
        <StatCard
          title="Approval Rate"
          value="87.2%"
          change="+5.1%"
          trend="up"
          icon={<CheckCircle2 size={24} />}
          color="emerald"
        />
        <StatCard
          title="Avg Loan Amount"
          value="₹1.8L"
          change="+12.8%"
          trend="up"
          icon={<CreditCard size={24} />}
          color="purple"
        />
      </div>

      <Card className="p-8 rounded-3xl border-2 border-slate-100">
        <h3 className="text-xl font-black text-slate-900 mb-6">Financing by Treatment Category</h3>
        <div className="space-y-4">
          {FINANCING_METRICS.map(category => (
            <div key={category.category} className="p-6 bg-slate-50 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-black text-slate-900">{category.category}</h4>
                <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                  {((category.approved / category.applications) * 100).toFixed(0)}% Approved
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Applications</p>
                  <p className="text-2xl font-black text-slate-900">{category.applications}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Approved</p>
                  <p className="text-2xl font-black text-emerald-600">{category.approved}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Avg Amount</p>
                  <p className="text-2xl font-black text-slate-900">₹{(category.avgAmount / 1000).toFixed(0)}K</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// --- DOCTOR PERFORMANCE ---
export const DoctorPerformanceAnalytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black text-slate-900 mb-2">Doctor Performance</h2>

      <Card className="p-8 rounded-3xl border-2 border-slate-100">
        <h3 className="text-xl font-black text-slate-900 mb-6">Top Performing Doctors</h3>
        <div className="space-y-4">
          {DOCTOR_PERFORMANCE.map((doctor, index) => (
            <div key={doctor.name} className="p-6 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-all border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-black text-xl">
                  #{index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-black text-slate-900 mb-2">{doctor.name}</h4>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Consultations</p>
                      <p className="text-xl font-black text-slate-900">{doctor.consultations}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Rating</p>
                      <p className="text-xl font-black text-amber-600">{doctor.rating} ⭐</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Revenue</p>
                      <p className="text-xl font-black text-emerald-600">₹{(doctor.revenue / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Success Rate</p>
                      <p className="text-xl font-black text-blue-600">{doctor.successRate}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// --- USER ACQUISITION ---
export const UserAcquisitionAnalytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black text-slate-900 mb-2">User Acquisition & Retention</h2>

      <div className="grid grid-cols-2 gap-6">
        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-6">New User Registrations</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={USER_ACQUISITION}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
              <YAxis stroke="#64748B" style={{ fontSize: 12, fontWeight: 600 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFF', 
                  border: '2px solid #E5E7EB', 
                  borderRadius: '16px',
                  padding: '12px',
                  fontWeight: 600
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="patients" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', r: 6 }}
                name="Patients"
              />
              <Line 
                type="monotone" 
                dataKey="doctors" 
                stroke="#8B5CF6" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', r: 6 }}
                name="Doctors"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-8 rounded-3xl border-2 border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-6">Platform Metrics</h3>
          <div className="space-y-6">
            <div className="p-6 bg-blue-50 rounded-2xl border-2 border-blue-200">
              <div className="flex items-center gap-4 mb-3">
                <Users size={24} className="text-blue-600" />
                <h4 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Total Patients</h4>
              </div>
              <p className="text-5xl font-black text-slate-900 mb-2">4,160</p>
              <p className="text-sm text-slate-600 font-medium">+28% from last month</p>
            </div>

            <div className="p-6 bg-purple-50 rounded-2xl border-2 border-purple-200">
              <div className="flex items-center gap-4 mb-3">
                <Activity size={24} className="text-purple-600" />
                <h4 className="text-sm font-bold text-purple-600 uppercase tracking-widest">Active Doctors</h4>
              </div>
              <p className="text-5xl font-black text-slate-900 mb-2">117</p>
              <p className="text-sm text-slate-600 font-medium">+18% from last month</p>
            </div>

            <div className="p-6 bg-emerald-50 rounded-2xl border-2 border-emerald-200">
              <div className="flex items-center gap-4 mb-3">
                <CheckCircle2 size={24} className="text-emerald-600" />
                <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Retention Rate</h4>
              </div>
              <p className="text-5xl font-black text-slate-900 mb-2">84.5%</p>
              <p className="text-sm text-slate-600 font-medium">Industry leading</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- MAIN ANALYTICS DASHBOARD ---
export const AnalyticsDashboard = () => {
  const [activeView, setActiveView] = useState<'revenue' | 'consultations' | 'financing' | 'doctors' | 'users'>('revenue');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b-2 border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Analytics & Reports</h1>
              <p className="text-slate-600 font-medium">Platform performance insights</p>
            </div>
            <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
              <Download size={16} className="mr-2" /> Download Full Report
            </Button>
          </div>

          <div className="flex gap-3">
            {[
              { id: 'revenue', label: 'Revenue', icon: <DollarSign size={16} /> },
              { id: 'consultations', label: 'Consultations', icon: <Activity size={16} /> },
              { id: 'financing', label: 'Financing', icon: <CreditCard size={16} /> },
              { id: 'doctors', label: 'Doctors', icon: <Users size={16} /> },
              { id: 'users', label: 'User Growth', icon: <TrendingUp size={16} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as any)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all border-2",
                  activeView === tab.id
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

      <div className="max-w-7xl mx-auto px-8 py-8">
        {activeView === 'revenue' && <RevenueAnalytics />}
        {activeView === 'consultations' && <ConsultationAnalytics />}
        {activeView === 'financing' && <FinancingAnalytics />}
        {activeView === 'doctors' && <DoctorPerformanceAnalytics />}
        {activeView === 'users' && <UserAcquisitionAnalytics />}
      </div>
    </div>
  );
};
