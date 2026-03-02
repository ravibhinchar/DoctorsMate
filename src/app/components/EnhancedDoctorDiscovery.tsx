import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Search, Filter, Star, MapPin, Video, Phone, MessageSquare,
  Award, Clock, Languages, DollarSign, CheckCircle2, ChevronRight,
  TrendingUp, Users, Calendar, Heart, ThumbsUp, BookOpen,
  Stethoscope, Brain, Eye, Bone, Activity, HeartPulse,
  X, SlidersHorizontal, ArrowUpDown
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
interface DoctorProfile {
  id: string;
  name: string;
  designation: string;
  specialty: string;
  subSpecialties: string[];
  experience: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  fees: {
    video: number;
    audio: number;
    chat: number;
  };
  availability: string;
  location: string;
  qualifications: string[];
  about: string;
  verified: boolean;
  consultations: number;
  successRate: number;
  nextSlot: string;
  image: string;
  reviews: Review[];
}

interface Review {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  condition: string;
  comment: string;
  verified: boolean;
  doctorResponse?: string;
}

// --- MOCK DATA ---
const SPECIALTIES = [
  { id: 'dentistry', name: 'Dentistry', icon: <Activity />, color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: 'cardiology', name: 'Cardiology', icon: <HeartPulse />, color: 'bg-rose-50 text-rose-600 border-rose-200' },
  { id: 'neurology', name: 'Neurology', icon: <Brain />, color: 'bg-purple-50 text-purple-600 border-purple-200' },
  { id: 'orthopedics', name: 'Orthopedics', icon: <Bone />, color: 'bg-amber-50 text-amber-600 border-amber-200' },
  { id: 'ophthalmology', name: 'Ophthalmology', icon: <Eye />, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { id: 'general', name: 'General Medicine', icon: <Stethoscope />, color: 'bg-slate-50 text-slate-600 border-slate-200' }
];

const MOCK_DOCTORS: DoctorProfile[] = [
  {
    id: 'D-001',
    name: 'Dr. Sarah Wilson',
    designation: 'BDS, MDS (Orthodontics)',
    specialty: 'Dentistry',
    subSpecialties: ['Orthodontics', 'Cosmetic Dentistry', 'Implants'],
    experience: 12,
    rating: 4.9,
    reviewCount: 342,
    languages: ['English', 'Hindi', 'Tamil'],
    fees: { video: 800, audio: 600, chat: 400 },
    availability: 'Available Today',
    location: 'Apollo Dental, Bangalore',
    qualifications: ['BDS - RGUHS 2012', 'MDS Orthodontics - RGUHS 2015', 'Fellowship in Implantology'],
    about: 'Specialized in advanced orthodontic treatments with 12+ years of experience. Expert in clear aligners and cosmetic dentistry.',
    verified: true,
    consultations: 2840,
    successRate: 98,
    nextSlot: 'Today, 4:30 PM',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    reviews: [
      {
        id: 'R-001',
        patientName: 'Priya Sharma',
        rating: 5,
        date: 'Feb 20, 2026',
        condition: 'Orthodontic Treatment',
        comment: 'Dr. Sarah is extremely professional and caring. My braces treatment was smooth and the results are amazing!',
        verified: true,
        doctorResponse: 'Thank you so much for your kind words! It was a pleasure treating you.'
      },
      {
        id: 'R-002',
        patientName: 'Rahul Kumar',
        rating: 5,
        date: 'Feb 18, 2026',
        condition: 'Dental Implant',
        comment: 'Best dental implant experience. Very gentle and explains everything clearly.',
        verified: true
      }
    ]
  },
  {
    id: 'D-002',
    name: 'Dr. Michael Chen',
    designation: 'MD (Cardiology), FACC',
    specialty: 'Cardiology',
    subSpecialties: ['Interventional Cardiology', 'Heart Failure', 'Preventive Cardiology'],
    experience: 15,
    rating: 4.8,
    reviewCount: 528,
    languages: ['English', 'Hindi'],
    fees: { video: 1200, audio: 900, chat: 600 },
    availability: 'Available Tomorrow',
    location: 'Fortis Heart Institute, Delhi',
    qualifications: ['MBBS - AIIMS 2009', 'MD Cardiology - AIIMS 2013', 'FACC - USA 2016'],
    about: 'Leading cardiologist with expertise in interventional procedures and preventive cardiology.',
    verified: true,
    consultations: 4200,
    successRate: 96,
    nextSlot: 'Tomorrow, 10:00 AM',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    reviews: [
      {
        id: 'R-003',
        patientName: 'Anjali Patel',
        rating: 5,
        date: 'Feb 19, 2026',
        condition: 'Heart Checkup',
        comment: 'Very thorough examination and clear explanation of my condition.',
        verified: true
      }
    ]
  },
  {
    id: 'D-003',
    name: 'Dr. Emily Brooks',
    designation: 'BDS, MDS (Periodontics)',
    specialty: 'Dentistry',
    subSpecialties: ['Gum Disease', 'Dental Surgery', 'Laser Dentistry'],
    experience: 8,
    rating: 4.7,
    reviewCount: 215,
    languages: ['English', 'Hindi', 'Kannada'],
    fees: { video: 700, audio: 500, chat: 350 },
    availability: 'Available Today',
    location: 'Clove Dental, Mumbai',
    qualifications: ['BDS - Mumbai University 2016', 'MDS Periodontics - 2019'],
    about: 'Specialist in periodontics and laser-assisted dental procedures.',
    verified: true,
    consultations: 1650,
    successRate: 97,
    nextSlot: 'Today, 6:00 PM',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    reviews: []
  }
];

// --- DOCTOR CARD COMPONENT ---
const DoctorCard = ({ 
  doctor, 
  onViewProfile, 
  onBookNow 
}: { 
  doctor: DoctorProfile; 
  onViewProfile: () => void;
  onBookNow: () => void;
}) => {
  return (
    <Card className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
      <div className="flex gap-6">
        {/* Doctor Image */}
        <div className="relative">
          <img 
            src={doctor.image} 
            alt={doctor.name}
            className="w-28 h-28 rounded-2xl object-cover"
          />
          {doctor.verified && (
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle2 size={16} className="text-white" />
            </div>
          )}
          {doctor.availability.includes('Today') && (
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
              Available Now
            </div>
          )}
        </div>

        {/* Doctor Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-1">{doctor.name}</h3>
              <p className="text-sm text-slate-600 font-medium mb-2">{doctor.designation}</p>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                  {doctor.specialty}
                </Badge>
                <span className="text-xs text-slate-500 font-medium">{doctor.experience} years exp.</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                <span className="text-lg font-black text-slate-900">{doctor.rating}</span>
                <span className="text-sm text-slate-500">({doctor.reviewCount})</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">{doctor.consultations} consults</p>
            </div>
          </div>

          {/* Sub-specialties */}
          <div className="flex flex-wrap gap-2 mb-3">
            {doctor.subSpecialties.slice(0, 3).map(sub => (
              <span key={sub} className="text-xs font-medium text-slate-600 bg-slate-50 px-3 py-1 rounded-lg">
                {sub}
              </span>
            ))}
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={14} className="text-slate-400" />
              <span className="text-slate-700 font-medium truncate">{doctor.location.split(',')[0]}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Languages size={14} className="text-slate-400" />
              <span className="text-slate-700 font-medium">{doctor.languages.slice(0, 2).join(', ')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock size={14} className="text-slate-400" />
              <span className="text-slate-700 font-medium">{doctor.nextSlot.split(',')[0]}</span>
            </div>
          </div>

          {/* Fees & Actions */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-slate-50">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Video size={16} className="text-blue-600" />
                <span className="text-lg font-black text-slate-900">₹{doctor.fees.video}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone size={14} />
                <span className="text-sm font-bold">₹{doctor.fees.audio}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MessageSquare size={14} />
                <span className="text-sm font-bold">₹{doctor.fees.chat}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={onViewProfile}
                className="h-11 rounded-xl font-bold text-sm"
              >
                View Profile
              </Button>
              <Button
                onClick={onBookNow}
                className="h-11 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 px-6"
              >
                Book Now <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

// --- DOCTOR PROFILE DETAIL VIEW ---
const DoctorProfileDetail = ({ 
  doctor, 
  onClose, 
  onBookNow 
}: { 
  doctor: DoctorProfile;
  onClose: () => void;
  onBookNow: () => void;
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'availability'>('about');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-8 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[3rem] max-w-5xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-slate-100 p-8 rounded-t-[3rem] z-10">
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-6">
              <div className="relative">
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  className="w-32 h-32 rounded-3xl object-cover"
                />
                {doctor.verified && (
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-4xl font-black text-slate-900 mb-2">{doctor.name}</h1>
                <p className="text-lg text-slate-600 font-medium mb-3">{doctor.designation}</p>
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="text-sm font-bold px-4 py-1.5 rounded-xl bg-blue-50 text-blue-600 border-2 border-blue-200">
                    {doctor.specialty}
                  </Badge>
                  <span className="text-sm text-slate-500 font-bold">{doctor.experience} years experience</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Star size={20} className="fill-amber-400 text-amber-400" />
                    <span className="text-2xl font-black text-slate-900">{doctor.rating}</span>
                    <span className="text-slate-500 font-medium">({doctor.reviewCount} reviews)</span>
                  </div>
                  <div className="h-6 w-px bg-slate-200" />
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-blue-600" />
                    <span className="text-slate-700 font-bold">{doctor.consultations} consultations</span>
                  </div>
                  <div className="h-6 w-px bg-slate-200" />
                  <div className="flex items-center gap-2">
                    <TrendingUp size={18} className="text-emerald-600" />
                    <span className="text-slate-700 font-bold">{doctor.successRate}% success rate</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-14 h-14 rounded-2xl hover:bg-slate-100 flex items-center justify-center transition-all"
            >
              <X size={24} />
            </button>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-6 border-t-2 border-slate-100">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Next Available</p>
                <p className="text-lg font-black text-blue-600">{doctor.nextSlot}</p>
              </div>
              <div className="h-12 w-px bg-slate-200" />
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Consultation Fees</p>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-black text-slate-900">₹{doctor.fees.video}</span>
                  <span className="text-sm text-slate-500 font-medium">(Video)</span>
                </div>
              </div>
            </div>
            <Button
              onClick={onBookNow}
              className="h-14 rounded-2xl font-black text-base bg-blue-600 hover:bg-blue-700 px-10"
            >
              Book Appointment <ChevronRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b-2 border-slate-100 px-8">
          <div className="flex gap-8">
            {[
              { id: 'about', label: 'About' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'availability', label: 'Availability' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "py-5 font-bold text-sm uppercase tracking-widest border-b-4 transition-all",
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {activeTab === 'about' && (
            <div className="space-y-8">
              {/* About */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4">About Doctor</h3>
                <p className="text-slate-700 font-medium text-lg leading-relaxed">{doctor.about}</p>
              </div>

              {/* Qualifications */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Qualifications</h3>
                <div className="space-y-3">
                  {doctor.qualifications.map((qual, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                      <Award size={20} className="text-blue-600" />
                      <span className="text-slate-700 font-medium">{qual}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specializations */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Specializations</h3>
                <div className="flex flex-wrap gap-3">
                  {doctor.subSpecialties.map(spec => (
                    <Badge key={spec} className="text-sm font-bold px-4 py-2 rounded-xl bg-blue-50 text-blue-600 border-2 border-blue-200">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Languages Spoken</h3>
                <div className="flex gap-3">
                  {doctor.languages.map(lang => (
                    <Badge key={lang} className="text-sm font-medium px-4 py-2 rounded-xl bg-slate-100 text-slate-700">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Clinic Location</h3>
                <div className="flex items-center gap-3 p-6 bg-slate-50 rounded-2xl">
                  <MapPin size={24} className="text-blue-600" />
                  <span className="text-slate-700 font-medium text-lg">{doctor.location}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {doctor.reviews.length > 0 ? (
                doctor.reviews.map(review => (
                  <Card key={review.id} className="p-6 rounded-3xl border-2 border-slate-100">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-black">
                          {review.patientName.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-900">{review.patientName}</h4>
                            {review.verified && (
                              <CheckCircle2 size={14} className="text-blue-600" />
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  size={12} 
                                  className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-slate-500 font-medium">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="text-xs font-medium px-3 py-1 rounded-lg bg-blue-50 text-blue-600">
                        {review.condition}
                      </Badge>
                    </div>
                    <p className="text-slate-700 font-medium mb-4">{review.comment}</p>
                    {review.doctorResponse && (
                      <div className="pl-6 pt-4 border-l-4 border-blue-100">
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Doctor's Response</p>
                        <p className="text-slate-600 font-medium">{review.doctorResponse}</p>
                      </div>
                    )}
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-500 font-medium">No reviews yet</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'availability' && (
            <div className="space-y-6">
              <div className="grid grid-cols-7 gap-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                  <div key={day} className={cn(
                    "p-6 rounded-2xl border-2 text-center",
                    idx < 6 ? "border-blue-200 bg-blue-50" : "border-slate-200 bg-slate-50"
                  )}>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">{day}</p>
                    <p className="text-sm font-bold text-slate-900">{idx < 6 ? '9 AM - 6 PM' : 'Closed'}</p>
                  </div>
                ))}
              </div>
              <Card className="p-6 rounded-3xl border-2 border-blue-100 bg-blue-50">
                <h4 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Next Available Slot</h4>
                <p className="text-2xl font-black text-slate-900">{doctor.nextSlot}</p>
              </Card>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
export const EnhancedDoctorDiscovery = ({ onSelectDoctor }: { onSelectDoctor: (doctor: DoctorProfile) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'fees'>('rating');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);

  const [filters, setFilters] = useState({
    availability: 'all',
    minRating: 0,
    maxFees: 2000,
    consultationType: 'all'
  });

  const filteredDoctors = useMemo(() => {
    let filtered = MOCK_DOCTORS;

    // Search
    if (searchQuery) {
      filtered = filtered.filter(d => 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.subSpecialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Specialty
    if (selectedSpecialty) {
      filtered = filtered.filter(d => d.specialty === selectedSpecialty);
    }

    // Rating
    if (filters.minRating > 0) {
      filtered = filtered.filter(d => d.rating >= filters.minRating);
    }

    // Fees
    filtered = filtered.filter(d => d.fees.video <= filters.maxFees);

    // Availability
    if (filters.availability === 'today') {
      filtered = filtered.filter(d => d.availability.includes('Today'));
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'experience': return b.experience - a.experience;
        case 'fees': return a.fees.video - b.fees.video;
        default: return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedSpecialty, filters, sortBy]);

  const handleBookNow = (doctor: DoctorProfile) => {
    toast.success(`Booking appointment with ${doctor.name}`);
    onSelectDoctor(doctor);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 mb-4">Find Your Doctor</h1>
          <p className="text-xl text-slate-600 font-medium">Book appointments with verified specialists</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by doctor name, specialty, or condition..."
                className="h-16 pl-16 pr-6 rounded-2xl border-2 border-slate-200 focus:border-blue-600 text-base font-medium"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="h-16 rounded-2xl font-bold px-8 border-2"
            >
              <SlidersHorizontal size={20} className="mr-2" /> Filters
            </Button>
            <Button
              variant="outline"
              className="h-16 rounded-2xl font-bold px-8 border-2"
            >
              <ArrowUpDown size={20} className="mr-2" /> Sort: {sortBy}
            </Button>
          </div>

          {/* Specialty Chips */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedSpecialty(null)}
              className={cn(
                "px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all border-2",
                !selectedSpecialty 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
              )}
            >
              All Specialties
            </button>
            {SPECIALTIES.map(spec => (
              <button
                key={spec.id}
                onClick={() => setSelectedSpecialty(spec.name)}
                className={cn(
                  "px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all border-2 flex items-center gap-2",
                  selectedSpecialty === spec.name
                    ? "bg-blue-600 text-white border-blue-600"
                    : `${spec.color} border-2`
                )}
              >
                {spec.icon}
                {spec.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-slate-600 font-medium">
            Showing <span className="font-black text-slate-900">{filteredDoctors.length}</span> doctors
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="space-y-6">
          {filteredDoctors.map(doctor => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onViewProfile={() => setSelectedDoctor(doctor)}
              onBookNow={() => handleBookNow(doctor)}
            />
          ))}
        </div>
      </div>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <DoctorProfileDetail
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onBookNow={() => handleBookNow(selectedDoctor)}
        />
      )}
    </div>
  );
};
