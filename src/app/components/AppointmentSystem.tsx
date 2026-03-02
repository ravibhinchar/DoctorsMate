import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, Video, Phone, MessageSquare, X, Check, 
  ChevronLeft, ChevronRight, AlertCircle, CheckCircle2, User,
  MapPin, Star, FileText, Plus, Search, Filter, CreditCard,
  Trash2, Edit, MoreVertical, CalendarClock, Bell
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: 'video' | 'audio' | 'chat';
  status: 'upcoming' | 'completed' | 'cancelled' | 'rescheduled';
  reason?: string;
  avatar?: string;
  fee: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  type: 'video' | 'audio' | 'chat';
}

// --- MOCK DATA ---
const SAMPLE_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-001',
    doctorName: 'Dr. Sarah Wilson',
    specialty: 'Cardiology',
    date: 'Feb 25, 2026',
    time: '10:00 AM',
    type: 'video',
    status: 'upcoming',
    reason: 'Heart palpitations and chest discomfort',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100',
    fee: 1500
  },
  {
    id: 'APT-002',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Dentistry',
    date: 'Feb 20, 2026',
    time: '2:30 PM',
    type: 'audio',
    status: 'completed',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100',
    fee: 1200
  },
  {
    id: 'APT-003',
    doctorName: 'Dr. Emily Brooks',
    specialty: 'Neurology',
    date: 'Feb 18, 2026',
    time: '11:00 AM',
    type: 'video',
    status: 'cancelled',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100',
    fee: 2000
  }
];

const TIME_SLOTS: TimeSlot[] = [
  { time: '09:00 AM', available: true, type: 'video' },
  { time: '09:30 AM', available: false, type: 'video' },
  { time: '10:00 AM', available: true, type: 'video' },
  { time: '10:30 AM', available: true, type: 'audio' },
  { time: '11:00 AM', available: true, type: 'video' },
  { time: '11:30 AM', available: false, type: 'chat' },
  { time: '02:00 PM', available: true, type: 'video' },
  { time: '02:30 PM', available: true, type: 'audio' },
  { time: '03:00 PM', available: true, type: 'video' },
  { time: '03:30 PM', available: false, type: 'video' },
  { time: '04:00 PM', available: true, type: 'chat' },
  { time: '04:30 PM', available: true, type: 'video' }
];

// --- APPOINTMENT BOOKING MODAL ---
export const AppointmentBooking = ({ 
  doctor, 
  onClose, 
  onBook 
}: { 
  doctor: any; 
  onClose: () => void; 
  onBook: (appointment: any) => void;
}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [consultType, setConsultType] = useState<'video' | 'audio' | 'chat'>('video');
  const [symptoms, setSymptoms] = useState('');
  const [step, setStep] = useState<'date' | 'slot' | 'details' | 'confirm'>('date');

  const handleBook = () => {
    const appointment: Appointment = {
      id: `APT-${Math.floor(100 + Math.random() * 900)}`,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: selectedSlot?.time || '10:00 AM',
      type: consultType,
      status: 'upcoming',
      reason: symptoms,
      avatar: doctor.avatar,
      fee: doctor.fee
    };
    onBook(appointment);
    toast.success('Appointment booked successfully!');
    onClose();
  };

  const getConsultTypeIcon = (type: 'video' | 'audio' | 'chat') => {
    switch(type) {
      case 'video': return <Video size={20} />;
      case 'audio': return <Phone size={20} />;
      case 'chat': return <MessageSquare size={20} />;
    }
  };

  const getConsultTypeFee = (type: 'video' | 'audio' | 'chat') => {
    switch(type) {
      case 'video': return doctor.fee || 1500;
      case 'audio': return (doctor.fee || 1500) * 0.8;
      case 'chat': return (doctor.fee || 1500) * 0.6;
    }
  };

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
        className="bg-white rounded-[2.5rem] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-10 py-8 flex justify-between items-center rounded-t-[2.5rem] z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Calendar className="text-blue-600" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Book Appointment</h2>
              <p className="text-sm text-slate-500 font-medium">with {doctor.name}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl hover:bg-slate-50 flex items-center justify-center transition-colors text-slate-400 hover:text-slate-900"
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Stepper */}
        <div className="px-10 py-6 border-b border-slate-50">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {['date', 'slot', 'details', 'confirm'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all",
                  step === s ? "bg-blue-600 text-white scale-110" : 
                  ['date', 'slot', 'details', 'confirm'].indexOf(step) > i ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
                )}>
                  {['date', 'slot', 'details', 'confirm'].indexOf(step) > i ? <Check size={18} /> : i + 1}
                </div>
                {i < 3 && (
                  <div className={cn(
                    "w-16 h-1 mx-2 rounded-full transition-all",
                    ['date', 'slot', 'details', 'confirm'].indexOf(step) > i ? "bg-emerald-500" : "bg-slate-100"
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-10 py-8">
          {step === 'date' && (
            <div>
              <h3 className="text-xl font-black mb-6 text-slate-900">Select Consultation Type</h3>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {(['video', 'audio', 'chat'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setConsultType(type)}
                    className={cn(
                      "p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 hover:border-blue-200",
                      consultType === type ? "border-blue-600 bg-blue-50" : "border-slate-100 bg-white"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                      consultType === type ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-600"
                    )}>
                      {getConsultTypeIcon(type)}
                    </div>
                    <span className="font-bold capitalize text-sm">{type}</span>
                    <span className="text-xs text-slate-500 font-bold">₹{getConsultTypeFee(type)}</span>
                  </button>
                ))}
              </div>

              <h3 className="text-xl font-black mb-6 text-slate-900">Choose Date</h3>
              <div className="bg-slate-50 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <button className="p-2 hover:bg-white rounded-xl transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <span className="font-bold text-lg">
                    {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                  <button className="p-2 hover:bg-white rounded-xl transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
                
                {/* Simple Date Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 28 }, (_, i) => {
                    const date = new Date(2026, 1, i + 1);
                    const isSelected = date.getDate() === selectedDate.getDate();
                    const isPast = date < new Date();
                    return (
                      <button
                        key={i}
                        onClick={() => !isPast && setSelectedDate(date)}
                        disabled={isPast}
                        className={cn(
                          "aspect-square rounded-2xl font-bold text-sm transition-all",
                          isSelected ? "bg-blue-600 text-white scale-110 shadow-lg shadow-blue-200" :
                          isPast ? "bg-slate-100 text-slate-300 cursor-not-allowed" :
                          "bg-white hover:bg-blue-50 hover:border-blue-200 border border-slate-100"
                        )}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 'slot' && (
            <div>
              <h3 className="text-xl font-black mb-6 text-slate-900">Available Time Slots</h3>
              <div className="grid grid-cols-3 gap-3">
                {TIME_SLOTS.map((slot, i) => (
                  <button
                    key={i}
                    onClick={() => slot.available && setSelectedSlot(slot)}
                    disabled={!slot.available}
                    className={cn(
                      "p-4 rounded-2xl border-2 transition-all font-bold text-sm",
                      !slot.available ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed" :
                      selectedSlot?.time === slot.time ? "bg-blue-600 text-white border-blue-600 scale-105" :
                      "bg-white border-slate-100 hover:border-blue-200 hover:bg-blue-50"
                    )}
                  >
                    <div className="flex items-center gap-2 justify-center">
                      <Clock size={16} />
                      {slot.time}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'details' && (
            <div>
              <h3 className="text-xl font-black mb-6 text-slate-900">Pre-Consultation Form</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">Chief Complaint / Reason for Visit</label>
                  <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe your symptoms or reason for consultation..."
                    className="w-full p-5 rounded-2xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none resize-none h-32 font-medium"
                  />
                </div>

                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Important Note</h4>
                      <p className="text-sm text-blue-700 leading-relaxed">
                        This information helps your doctor prepare for your consultation. Please be as detailed as possible about your symptoms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div>
              <h3 className="text-xl font-black mb-6 text-slate-900">Confirm Appointment</h3>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-100 mb-6">
                <div className="flex items-start gap-6 mb-6">
                  <img 
                    src={doctor.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100'} 
                    alt={doctor.name}
                    className="w-20 h-20 rounded-2xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="text-xl font-black text-slate-900 mb-1">{doctor.name}</h4>
                    <p className="text-sm text-slate-600 font-medium mb-3">{doctor.specialty}</p>
                    <div className="flex items-center gap-2">
                      <Star className="text-amber-400 fill-amber-400" size={16} />
                      <span className="text-sm font-bold">{doctor.rating || '4.8'} rating</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Calendar size={16} />
                      <span className="text-xs font-bold uppercase tracking-wider">Date</span>
                    </div>
                    <p className="font-bold text-slate-900">{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Clock size={16} />
                      <span className="text-xs font-bold uppercase tracking-wider">Time</span>
                    </div>
                    <p className="font-bold text-slate-900">{selectedSlot?.time || '10:00 AM'}</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    {getConsultTypeIcon(consultType)}
                    <span className="text-xs font-bold uppercase tracking-wider">Type</span>
                  </div>
                  <p className="font-bold text-slate-900 capitalize">{consultType} Consultation</p>
                </div>
              </div>

              {symptoms && (
                <div className="bg-slate-50 rounded-2xl p-6 mb-6">
                  <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Your Symptoms</h4>
                  <p className="text-slate-600 leading-relaxed">{symptoms}</p>
                </div>
              )}

              <div className="flex items-center justify-between p-6 bg-slate-900 text-white rounded-3xl">
                <span className="font-bold">Total Consultation Fee</span>
                <span className="text-3xl font-black">₹{getConsultTypeFee(consultType)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t border-slate-100 px-10 py-6 flex justify-between gap-4 rounded-b-[2.5rem]">
          {step !== 'date' && (
            <Button
              variant="outline"
              onClick={() => {
                const steps = ['date', 'slot', 'details', 'confirm'] as const;
                const currentIndex = steps.indexOf(step);
                if (currentIndex > 0) setStep(steps[currentIndex - 1]);
              }}
              className="rounded-full px-8"
            >
              <ChevronLeft size={20} className="mr-2" /> Back
            </Button>
          )}
          
          <Button
            onClick={() => {
              if (step === 'confirm') {
                handleBook();
              } else {
                const steps = ['date', 'slot', 'details', 'confirm'] as const;
                const currentIndex = steps.indexOf(step);
                if (currentIndex < steps.length - 1) {
                  if (step === 'slot' && !selectedSlot) {
                    toast.error('Please select a time slot');
                    return;
                  }
                  setStep(steps[currentIndex + 1]);
                }
              }
            }}
            className="ml-auto rounded-full px-8 bg-blue-600 hover:bg-blue-700"
          >
            {step === 'confirm' ? 'Confirm & Pay' : 'Continue'} 
            <ChevronRight size={20} className="ml-2" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- APPOINTMENT LIST VIEW ---
export const AppointmentListView = ({ 
  initialAppointments 
}: { 
  initialAppointments?: Appointment[] 
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments || SAMPLE_APPOINTMENTS);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAppointments = appointments.filter(apt => {
    const matchesFilter = filter === 'all' || apt.status === filter;
    const matchesSearch = apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          apt.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: Appointment['status']) => {
    switch(status) {
      case 'upcoming': return <Badge className="bg-blue-50 text-blue-600 border-blue-100">Upcoming</Badge>;
      case 'completed': return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100">Completed</Badge>;
      case 'cancelled': return <Badge className="bg-red-50 text-red-600 border-red-100">Cancelled</Badge>;
      case 'rescheduled': return <Badge className="bg-amber-50 text-amber-600 border-amber-100">Rescheduled</Badge>;
    }
  };

  const getConsultTypeIcon = (type: 'video' | 'audio' | 'chat') => {
    switch(type) {
      case 'video': return <Video size={16} className="text-blue-600" />;
      case 'audio': return <Phone size={16} className="text-emerald-600" />;
      case 'chat': return <MessageSquare size={16} className="text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor or specialty..."
            className="pl-12 h-14 rounded-2xl border-2 border-slate-100 focus:border-blue-500"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto">
          {(['all', 'upcoming', 'completed', 'cancelled'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all",
                filter === f 
                  ? "bg-blue-600 text-white" 
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((apt) => (
          <Card key={apt.id} className="p-6 hover:shadow-xl transition-all border-2 border-slate-50 hover:border-blue-100 rounded-3xl">
            <div className="flex items-start gap-6">
              <img 
                src={apt.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100'} 
                alt={apt.doctorName}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-black text-lg text-slate-900 mb-1">{apt.doctorName}</h3>
                    <p className="text-sm text-slate-500 font-medium">{apt.specialty}</p>
                  </div>
                  {getStatusBadge(apt.status)}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar size={16} />
                    <span className="font-bold">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock size={16} />
                    <span className="font-bold">{apt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getConsultTypeIcon(apt.type)}
                    <span className="font-bold capitalize text-slate-600">{apt.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <CreditCard size={16} />
                    <span className="font-bold">₹{apt.fee}</span>
                  </div>
                </div>

                {apt.reason && (
                  <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                    <p className="text-sm text-slate-600 leading-relaxed"><span className="font-bold text-slate-700">Reason:</span> {apt.reason}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  {apt.status === 'upcoming' && (
                    <>
                      <Button size="sm" className="rounded-full bg-blue-600 hover:bg-blue-700">
                        <Video size={16} className="mr-2" /> Join Consult
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full">
                        <Edit size={16} className="mr-2" /> Reschedule
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-50">
                        <Trash2 size={16} className="mr-2" /> Cancel
                      </Button>
                    </>
                  )}
                  {apt.status === 'completed' && (
                    <>
                      <Button size="sm" variant="outline" className="rounded-full">
                        <FileText size={16} className="mr-2" /> View Prescription
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full">
                        <Star size={16} className="mr-2" /> Rate Doctor
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto mb-6">
            <CalendarClock size={40} className="text-slate-400" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">No Appointments Found</h3>
          <p className="text-slate-500 font-medium">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  );
};
