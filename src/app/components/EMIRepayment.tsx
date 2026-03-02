import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet, Calendar, TrendingUp, DollarSign, CreditCard,
  CheckCircle2, Clock, AlertCircle, Download, FileText,
  ArrowRight, ArrowDown, ArrowUp, Info, Award,
  Percent, BarChart3, PieChart, Activity, Shield,
  Bell, Settings, ChevronRight, Check, X, Star,
  Zap, Target, Trophy, Gift, ExternalLink
} from 'lucide-react';
import { Button, Card, Badge, cn } from './UI';
import { toast } from 'sonner';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell,
  AreaChart, Area, LineChart, Line
} from 'recharts';

// --- TYPES ---
export interface EMISchedule {
  month: string;
  dueDate: string;
  emiAmount: number;
  principal: number;
  interest: number;
  status: 'paid' | 'upcoming' | 'overdue';
  paymentDate?: string;
  transactionId?: string;
}

export interface LoanDetails {
  id: string;
  loanAmount: number;
  disbursedAmount: number;
  interestRate: number;
  tenure: number; // months
  monthlyEMI: number;
  startDate: string;
  endDate: string;
  paidEMIs: number;
  remainingEMIs: number;
  totalInterest: number;
  processingFee: number;
  status: 'active' | 'completed' | 'defaulted';
}

// --- MOCK DATA ---
const SAMPLE_LOAN: LoanDetails = {
  id: 'L-9021',
  loanAmount: 120000,
  disbursedAmount: 115000,
  interestRate: 0,
  tenure: 12,
  monthlyEMI: 10000,
  startDate: 'Feb 16, 2026',
  endDate: 'Feb 16, 2027',
  paidEMIs: 3,
  remainingEMIs: 9,
  totalInterest: 0,
  processingFee: 5000,
  status: 'active'
};

const SAMPLE_EMI_SCHEDULE: EMISchedule[] = [
  { month: 'Mar 2026', dueDate: 'Mar 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'paid', paymentDate: 'Mar 15, 2026', transactionId: 'TXN-001' },
  { month: 'Apr 2026', dueDate: 'Apr 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'paid', paymentDate: 'Apr 14, 2026', transactionId: 'TXN-002' },
  { month: 'May 2026', dueDate: 'May 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'paid', paymentDate: 'May 15, 2026', transactionId: 'TXN-003' },
  { month: 'Jun 2026', dueDate: 'Jun 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Jul 2026', dueDate: 'Jul 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Aug 2026', dueDate: 'Aug 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Sep 2026', dueDate: 'Sep 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Oct 2026', dueDate: 'Oct 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Nov 2026', dueDate: 'Nov 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Dec 2026', dueDate: 'Dec 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Jan 2027', dueDate: 'Jan 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' },
  { month: 'Feb 2027', dueDate: 'Feb 16', emiAmount: 10000, principal: 10000, interest: 0, status: 'upcoming' }
];

const PAYMENT_TREND_DATA = [
  { month: 'Mar', amount: 10000 },
  { month: 'Apr', amount: 10000 },
  { month: 'May', amount: 10000 }
];

const REPAYMENT_BREAKDOWN = [
  { name: 'Paid', value: 30000, color: '#10b981' },
  { name: 'Remaining', value: 90000, color: '#e5e7eb' }
];

// --- PAYMENT SUCCESS MODAL ---
export const PaymentSuccessModal = ({
  amount,
  onClose
}: {
  amount: number;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-md z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        className="bg-white rounded-[3rem] max-w-lg w-full p-12 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
          className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-200"
        >
          <CheckCircle2 className="text-white" size={48} />
        </motion.div>

        <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Payment Successful!</h2>
        <p className="text-slate-500 font-medium mb-8 text-lg">
          Your EMI of <span className="font-black text-slate-900">₹{amount.toLocaleString()}</span> has been paid successfully
        </p>

        <div className="bg-slate-50 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Transaction ID</p>
              <p className="font-black text-slate-900">TXN-{Math.floor(1000 + Math.random() * 9000)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Date</p>
              <p className="font-black text-slate-900">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1 rounded-full h-14"
            onClick={() => {
              toast.success('Receipt downloaded');
            }}
          >
            <Download size={20} className="mr-2" /> Download Receipt
          </Button>
          <Button 
            className="flex-1 rounded-full h-14 bg-blue-600 hover:bg-blue-700"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- PAYMENT CONFIRMATION MODAL ---
export const PaymentConfirmationModal = ({
  emiAmount,
  dueDate,
  onConfirm,
  onClose
}: {
  emiAmount: number;
  dueDate: string;
  onConfirm: () => void;
  onClose: () => void;
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-md z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-slate-100 px-10 py-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <CreditCard className="text-blue-600" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Pay EMI</h2>
              <p className="text-sm text-slate-500 font-medium">Due on {dueDate}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl hover:bg-slate-50 flex items-center justify-center transition-colors text-slate-400 hover:text-slate-900"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="px-10 py-8 space-y-6">
          {/* Amount */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white text-center">
            <p className="text-sm font-bold uppercase tracking-wider opacity-80 mb-2">EMI Amount</p>
            <h3 className="text-5xl font-black mb-4">₹{emiAmount.toLocaleString()}</h3>
            <div className="flex items-center justify-center gap-2 text-sm">
              <Calendar size={16} />
              <span className="font-bold">Due Date: {dueDate}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wider">Select Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['upi', 'card', 'netbanking', 'wallet'] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setSelectedMethod(method)}
                  className={cn(
                    "p-5 rounded-2xl border-2 transition-all text-left font-bold capitalize",
                    selectedMethod === method 
                      ? "border-blue-600 bg-blue-50" 
                      : "border-slate-100 hover:border-blue-200"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span>{method === 'upi' ? 'UPI' : method === 'netbanking' ? 'Net Banking' : method.charAt(0).toUpperCase() + method.slice(1)}</span>
                    {selectedMethod === method && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <Check className="text-white" size={14} />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Payment Details Based on Method */}
          {selectedMethod === 'upi' && (
            <div className="bg-slate-50 rounded-2xl p-6">
              <label className="block text-sm font-bold text-slate-700 mb-3">UPI ID</label>
              <input 
                type="text" 
                placeholder="yourname@upi" 
                className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-medium"
              />
              <p className="text-xs text-slate-500 mt-3 font-medium">Popular: Google Pay, PhonePe, Paytm</p>
            </div>
          )}

          {selectedMethod === 'card' && (
            <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Card Number</label>
                <input 
                  type="text" 
                  placeholder="1234 5678 9012 3456" 
                  maxLength={19}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">Expiry</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    maxLength={5}
                    className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">CVV</label>
                  <input 
                    type="password" 
                    placeholder="123" 
                    maxLength={3}
                    className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-medium"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Security Notice */}
          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center flex-shrink-0">
                <Shield className="text-white" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 mb-1">Secure Payment</h4>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  Your payment information is encrypted and secure. Powered by industry-leading payment gateways.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-10 py-6 flex justify-end gap-4">
          <Button variant="outline" onClick={onClose} className="rounded-full px-8 h-14">
            Cancel
          </Button>
          <Button onClick={onConfirm} className="rounded-full px-12 h-14 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
            Pay ₹{emiAmount.toLocaleString()} <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN EMI REPAYMENT DASHBOARD ---
export const EMIRepaymentDashboard = ({
  loanDetails = SAMPLE_LOAN,
  emiSchedule = SAMPLE_EMI_SCHEDULE
}: {
  loanDetails?: LoanDetails;
  emiSchedule?: EMISchedule[];
}) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedEMI, setSelectedEMI] = useState<EMISchedule | null>(null);
  const [schedule, setSchedule] = useState(emiSchedule);

  const totalPaid = loanDetails.paidEMIs * loanDetails.monthlyEMI;
  const totalRemaining = loanDetails.remainingEMIs * loanDetails.monthlyEMI;
  const progressPercentage = (loanDetails.paidEMIs / loanDetails.tenure) * 100;

  const nextDueEMI = schedule.find(emi => emi.status === 'upcoming');

  const handlePayEMI = (emi: EMISchedule) => {
    setSelectedEMI(emi);
    setShowPaymentModal(true);
  };

  const handleConfirmPayment = () => {
    if (selectedEMI) {
      // Update the schedule
      const updatedSchedule = schedule.map(emi => 
        emi.month === selectedEMI.month 
          ? { 
              ...emi, 
              status: 'paid' as const, 
              paymentDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              transactionId: `TXN-${Math.floor(1000 + Math.random() * 9000)}`
            }
          : emi
      );
      setSchedule(updatedSchedule);
      setShowPaymentModal(false);
      setShowSuccessModal(true);
      toast.success('EMI payment successful!');
    }
  };

  const getStatusBadge = (status: EMISchedule['status']) => {
    switch(status) {
      case 'paid':
        return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100"><CheckCircle2 size={14} className="mr-1" /> Paid</Badge>;
      case 'upcoming':
        return <Badge className="bg-blue-50 text-blue-600 border-blue-100"><Clock size={14} className="mr-1" /> Upcoming</Badge>;
      case 'overdue':
        return <Badge className="bg-red-50 text-red-600 border-red-100"><AlertCircle size={14} className="mr-1" /> Overdue</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Loan Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 rounded-3xl border-2 border-slate-50 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center">
              <DollarSign className="text-white" size={24} />
            </div>
            <Badge className="bg-blue-600 text-white">Active</Badge>
          </div>
          <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Loan Amount</h3>
          <p className="text-3xl font-black text-slate-900">₹{loanDetails.loanAmount.toLocaleString()}</p>
        </Card>

        <Card className="p-6 rounded-3xl border-2 border-slate-50 bg-gradient-to-br from-emerald-50 to-white">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="text-white" size={24} />
            </div>
            <ArrowUp className="text-emerald-600" size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Paid So Far</h3>
          <p className="text-3xl font-black text-slate-900">₹{totalPaid.toLocaleString()}</p>
          <p className="text-sm font-bold text-emerald-600 mt-2">{loanDetails.paidEMIs} / {loanDetails.tenure} EMIs</p>
        </Card>

        <Card className="p-6 rounded-3xl border-2 border-slate-50 bg-gradient-to-br from-amber-50 to-white">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center">
              <Clock className="text-white" size={24} />
            </div>
            <ArrowDown className="text-amber-600" size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Remaining</h3>
          <p className="text-3xl font-black text-slate-900">₹{totalRemaining.toLocaleString()}</p>
          <p className="text-sm font-bold text-amber-600 mt-2">{loanDetails.remainingEMIs} EMIs left</p>
        </Card>

        <Card className="p-6 rounded-3xl border-2 border-slate-50 bg-gradient-to-br from-purple-50 to-white">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center">
              <Calendar className="text-white" size={24} />
            </div>
            <Percent className="text-purple-600" size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Monthly EMI</h3>
          <p className="text-3xl font-black text-slate-900">₹{loanDetails.monthlyEMI.toLocaleString()}</p>
          <p className="text-sm font-bold text-purple-600 mt-2">{loanDetails.interestRate}% Interest</p>
        </Card>
      </div>

      {/* Next Due EMI Highlight */}
      {nextDueEMI && (
        <Card className="p-8 rounded-[2.5rem] border-2 border-blue-100 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-200">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center">
                  <Bell className="text-white" size={28} />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider opacity-90">Next EMI Due</p>
                  <h3 className="text-3xl font-black">{nextDueEMI.month}</h3>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 bg-white/10 backdrop-blur-xl rounded-2xl p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Due Date</p>
                  <p className="text-xl font-black">{nextDueEMI.dueDate}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Amount</p>
                  <p className="text-xl font-black">₹{nextDueEMI.emiAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Days Left</p>
                  <p className="text-xl font-black">5 days</p>
                </div>
              </div>
            </div>
            <Button 
              onClick={() => handlePayEMI(nextDueEMI)}
              size="lg"
              className="rounded-full px-12 h-16 bg-white text-blue-600 hover:bg-slate-50 font-black text-base shadow-2xl whitespace-nowrap"
            >
              Pay Now <ArrowRight size={20} className="ml-3" />
            </Button>
          </div>
        </Card>
      )}

      {/* Progress Bar */}
      <Card className="p-8 rounded-[2.5rem] border-2 border-slate-50">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-black text-slate-900 mb-1">Repayment Progress</h3>
            <p className="text-slate-500 font-medium">{progressPercentage.toFixed(0)}% Complete</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-1">Completion Date</p>
            <p className="text-xl font-black text-slate-900">{loanDetails.endDate}</p>
          </div>
        </div>
        
        <div className="relative h-8 bg-slate-100 rounded-full overflow-hidden mb-6">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-black text-slate-700">{loanDetails.paidEMIs} of {loanDetails.tenure} EMIs Paid</span>
          </div>
        </div>

        {/* Repayment Breakdown Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Payment Trend</h4>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={PAYMENT_TREND_DATA}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <YAxis tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Repayment Status</h4>
            <div className="flex items-center justify-center h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={REPAYMENT_BREAKDOWN}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {REPAYMENT_BREAKDOWN.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-8 mt-4">
              {REPAYMENT_BREAKDOWN.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-bold text-slate-600">{item.name}: ₹{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* EMI Schedule Table */}
      <Card className="rounded-[2.5rem] border-2 border-slate-50 overflow-hidden">
        <div className="px-10 py-8 border-b border-slate-100 bg-slate-50">
          <h3 className="text-2xl font-black text-slate-900 mb-2">EMI Schedule</h3>
          <p className="text-slate-500 font-medium">Complete repayment timeline for your loan</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b-2 border-slate-100">
              <tr>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Month</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Due Date</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">EMI Amount</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Principal</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Interest</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Status</th>
                <th className="px-8 py-5 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((emi, index) => (
                <tr key={index} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-slate-900">{emi.month}</td>
                  <td className="px-8 py-6 font-medium text-slate-600">{emi.dueDate}</td>
                  <td className="px-8 py-6 font-black text-slate-900">₹{emi.emiAmount.toLocaleString()}</td>
                  <td className="px-8 py-6 font-medium text-slate-600">₹{emi.principal.toLocaleString()}</td>
                  <td className="px-8 py-6 font-medium text-slate-600">₹{emi.interest.toLocaleString()}</td>
                  <td className="px-8 py-6">{getStatusBadge(emi.status)}</td>
                  <td className="px-8 py-6">
                    {emi.status === 'upcoming' && (
                      <Button 
                        size="sm" 
                        onClick={() => handlePayEMI(emi)}
                        className="rounded-full bg-blue-600 hover:bg-blue-700"
                      >
                        Pay Now
                      </Button>
                    )}
                    {emi.status === 'paid' && emi.transactionId && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="rounded-full"
                        onClick={() => toast.success('Receipt downloaded')}
                      >
                        <Download size={14} className="mr-2" /> Receipt
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Loan Completion Certificate (if completed) */}
      {loanDetails.status === 'completed' && (
        <Card className="p-10 rounded-[2.5rem] border-2 border-emerald-100 bg-gradient-to-br from-emerald-50 to-white text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-200">
            <Trophy className="text-white" size={48} />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-3">Congratulations!</h2>
          <p className="text-xl text-slate-600 font-bold mb-8">You've successfully completed your loan repayment</p>
          <Button size="lg" className="rounded-full px-12 h-16 bg-emerald-600 hover:bg-emerald-700 text-white font-black">
            <Download size={20} className="mr-3" /> Download Completion Certificate
          </Button>
        </Card>
      )}

      {/* Modals */}
      <AnimatePresence>
        {showPaymentModal && selectedEMI && (
          <PaymentConfirmationModal
            emiAmount={selectedEMI.emiAmount}
            dueDate={selectedEMI.dueDate}
            onConfirm={handleConfirmPayment}
            onClose={() => setShowPaymentModal(false)}
          />
        )}
        {showSuccessModal && selectedEMI && (
          <PaymentSuccessModal
            amount={selectedEMI.emiAmount}
            onClose={() => setShowSuccessModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
