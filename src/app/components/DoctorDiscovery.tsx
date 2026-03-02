import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search, Filter, MapPin, Star, Video, MessageSquare,
  Phone, Calendar, Award, GraduationCap, Clock,
  ChevronRight, Heart, X, CheckCircle2, Users,
  Stethoscope, Brain, Bone, Eye, Ear, Activity,
  TrendingUp, BadgeCheck, Sparkles, DollarSign, Languages
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  subSpecialty?: string;
  experience: number;
  rating: number;
  reviews: number;
  consultationFee: {
    video: number;
    audio: number;
    chat: number;
  };
  languages: string[];
  availability: string;
  location: string;
  verified: boolean;
  image: string;
  about: string;
  qualifications: string[];
  nextSlot: string;
}

const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'D001',
    name: 'Dr. Sarah Wilson',
    specialty: 'Cardiology',
    subSpecialty: 'Interventional Cardiology',
    experience: 12,
    rating: 4.9,
    reviews: 328,
    consultationFee: { video: 800, audio: 600, chat: 400 },
    languages: ['English', 'Hindi', 'Spanish'],
    availability: 'Available Today',
    location: 'Apollo Hospital, Mumbai',
    verified: true,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    about: 'Board-certified cardiologist specializing in minimally invasive procedures.',
    qualifications: ['MD - Cardiology', 'MBBS', 'Fellow of American College of Cardiology'],
    nextSlot: 'Today at 2:30 PM'
  },
  {
    id: 'D002',
    name: 'Dr. Rajesh Kumar',
    specialty: 'Orthopedics',
    subSpecialty: 'Sports Medicine',
    experience: 15,
    rating: 4.8,
    reviews: 512,
    consultationFee: { video: 1000, audio: 750, chat: 500 },
    languages: ['English', 'Hindi', 'Tamil'],
    availability: 'Next Available: Tomorrow',
    location: 'Fortis Hospital, Bangalore',
    verified: true,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    about: 'Expert in joint replacement and sports injury rehabilitation.',
    qualifications: ['MS - Orthopedics', 'MBBS', 'FICS'],
    nextSlot: 'Tomorrow at 10:00 AM'
  },
  {
    id: 'D003',
    name: 'Dr. Priya Sharma',
    specialty: 'Dermatology',
    subSpecialty: 'Cosmetic Dermatology',
    experience: 8,
    rating: 4.9,
    reviews: 256,
    consultationFee: { video: 700, audio: 500, chat: 350 },
    languages: ['English', 'Hindi'],
    availability: 'Available Today',
    location: 'Max Healthcare, Delhi',
    verified: true,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    about: 'Specialist in acne treatment and anti-aging procedures.',
    qualifications: ['MD - Dermatology', 'MBBS', 'DDV'],
    nextSlot: 'Today at 4:00 PM'
  },
  {
    id: 'D004',
    name: 'Dr. Amit Patel',
    specialty: 'Dentistry',
    subSpecialty: 'Orthodontics',
    experience: 10,
    rating: 4.7,
    reviews: 189,
    consultationFee: { video: 600, audio: 450, chat: 300 },
    languages: ['English', 'Hindi', 'Gujarati'],
    availability: 'Available Today',
    location: 'Manipal Hospital, Pune',
    verified: true,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    about: 'Experienced orthodontist with expertise in invisible aligners.',
    qualifications: ['MDS - Orthodontics', 'BDS'],
    nextSlot: 'Today at 3:15 PM'
  },
  {
    id: 'D005',
    name: 'Dr. Meera Reddy',
    specialty: 'Neurology',
    subSpecialty: 'Stroke & Headache',
    experience: 18,
    rating: 5.0,
    reviews: 445,
    consultationFee: { video: 1200, audio: 900, chat: 600 },
    languages: ['English', 'Hindi', 'Telugu'],
    availability: 'Next Available: 2 days',
    location: 'AIIMS, New Delhi',
    verified: true,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400',
    about: 'Leading neurologist specializing in migraine and stroke prevention.',
    qualifications: ['DM - Neurology', 'MD - General Medicine', 'MBBS'],
    nextSlot: 'Feb 24 at 11:00 AM'
  },
  {
    id: 'D006',
    name: 'Dr. Vikram Singh',
    specialty: 'General Medicine',
    subSpecialty: 'Diabetes & Thyroid',
    experience: 14,
    rating: 4.6,
    reviews: 378,
    consultationFee: { video: 500, audio: 400, chat: 250 },
    languages: ['English', 'Hindi', 'Punjabi'],
    availability: 'Available Today',
    location: 'Columbia Asia, Gurgaon',
    verified: true,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    about: 'General physician with focus on lifestyle diseases and preventive care.',
    qualifications: ['MD - General Medicine', 'MBBS'],
    nextSlot: 'Today at 5:30 PM'
  }
];

const SPECIALTIES = [
  { id: 'all', name: 'All Specialties', icon: <Stethoscope size={18} /> },
  { id: 'cardiology', name: 'Cardiology', icon: <Heart size={18} /> },
  { id: 'orthopedics', name: 'Orthopedics', icon: <Bone size={18} /> },
  { id: 'dermatology', name: 'Dermatology', icon: <Sparkles size={18} /> },
  { id: 'dentistry', name: 'Dentistry', icon: <Activity size={18} /> },
  { id: 'neurology', name: 'Neurology', icon: <Brain size={18} /> },
  { id: 'general', name: 'General Medicine', icon: <Stethoscope size={18} /> },
];

export const DoctorDiscovery = ({ onSelectDoctor }: { onSelectDoctor: (doctor: Doctor) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'fee'>('rating');
  const [filters, setFilters] = useState({
    availability: false,
    verified: false,
    languages: [] as string[],
    maxFee: 2000
  });

  const filteredDoctors = MOCK_DOCTORS
    .filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'all' || 
                              doc.specialty.toLowerCase().includes(selectedSpecialty);
      const matchesAvailability = !filters.availability || doc.availability.includes('Today');
      const matchesVerified = !filters.verified || doc.verified;
      const matchesFee = doc.consultationFee.video <= filters.maxFee;
      
      return matchesSearch && matchesSpecialty && matchesAvailability && matchesVerified && matchesFee;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experience - a.experience;
      return a.consultationFee.video - b.consultationFee.video;
    });

  const DoctorCard = ({ doctor }: { doctor: Doctor }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Card className="overflow-hidden border-2 border-slate-100 hover:border-blue-200 hover:shadow-2xl transition-all cursor-pointer rounded-3xl"
            onClick={() => setSelectedDoctor(doctor)}>
        <div className="p-6">
          <div className="flex gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-slate-100 group-hover:ring-blue-200 transition-all">
                <ImageWithFallback 
                  src={doctor.image} 
                  className="w-full h-full object-cover"
                />
              </div>
              {doctor.verified && (
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <BadgeCheck size={16} className="text-white" />
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <h3 className="font-black text-lg text-slate-900 mb-1">{doctor.name}</h3>
              <p className="text-sm font-bold text-slate-500 mb-2">{doctor.specialty}</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-black text-slate-900">{doctor.rating}</span>
                  <span className="text-xs text-slate-400">({doctor.reviews})</span>
                </div>
                <div className="h-3 w-px bg-slate-200" />
                <div className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                  <Award size={12} />
                  {doctor.experience} yrs
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-2 text-xs">
              <MapPin size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
              <span className="text-slate-600 font-bold">{doctor.location}</span>
            </div>
            <div className="flex items-start gap-2 text-xs">
              <Clock size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
              <span className="text-emerald-600 font-bold">{doctor.availability}</span>
            </div>
            <div className="flex items-start gap-2 text-xs">
              <Languages size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
              <span className="text-slate-600 font-bold">{doctor.languages.join(', ')}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            {[
              { type: 'Video', price: doctor.consultationFee.video, icon: <Video size={14} /> },
              { type: 'Audio', price: doctor.consultationFee.audio, icon: <Phone size={14} /> },
              { type: 'Chat', price: doctor.consultationFee.chat, icon: <MessageSquare size={14} /> }
            ].map(item => (
              <div key={item.type} className="bg-slate-50 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1 mb-1 text-slate-600">
                  {item.icon}
                  <span className="text-[9px] font-black uppercase">{item.type}</span>
                </div>
                <p className="text-sm font-black text-slate-900">₹{item.price}</p>
              </div>
            ))}
          </div>

          <Button className="w-full rounded-2xl h-12 bg-blue-600 hover:bg-blue-700 font-black">
            Book Consultation
            <ChevronRight size={18} className="ml-2" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-slate-100">
        <div className="container mx-auto px-8 py-8">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Find Your Doctor</h1>
          <p className="text-slate-600 font-bold">Connect with India's top verified specialists</p>
        </div>
      </div>

      <div className="container mx-auto px-8 py-12">
        {/* Search & Filters */}
        <div className="mb-12">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by doctor name or specialty..."
                className="w-full h-16 pl-14 pr-6 rounded-2xl border-2 border-slate-200 focus:border-blue-500 text-base font-bold"
              />
            </div>
            <Button 
              variant="outline" 
              className="h-16 px-8 rounded-2xl border-2 font-black"
            >
              <Filter size={20} className="mr-2" />
              Filters
            </Button>
          </div>

          {/* Specialty Pills */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {SPECIALTIES.map(spec => (
              <button
                key={spec.id}
                onClick={() => setSelectedSpecialty(spec.id)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all",
                  selectedSpecialty === spec.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-100"
                )}
              >
                {spec.icon}
                {spec.name}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 p-4 bg-white rounded-2xl border-2 border-slate-100">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.availability}
                onChange={(e) => setFilters({ ...filters, availability: e.target.checked })}
                className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-bold text-slate-700">Available Today</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.verified}
                onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-bold text-slate-700">Verified Only</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="rating">Highest Rating</option>
              <option value="experience">Most Experience</option>
              <option value="fee">Lowest Fee</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-600 font-bold">
            Showing <span className="text-slate-900 font-black">{filteredDoctors.length}</span> doctors
          </p>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">No doctors found</h3>
            <p className="text-slate-600 font-bold">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Doctor Detail Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-8"
             onClick={() => setSelectedDoctor(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b-2 border-slate-100 p-8 flex justify-between items-start z-10">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden ring-4 ring-blue-100">
                  <ImageWithFallback src={selectedDoctor.image} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-2xl font-black text-slate-900">{selectedDoctor.name}</h2>
                    {selectedDoctor.verified && (
                      <BadgeCheck size={24} className="text-blue-600" />
                    )}
                  </div>
                  <p className="text-slate-600 font-bold mb-2">{selectedDoctor.specialty}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="fill-amber-400 text-amber-400" />
                      <span className="font-black text-slate-900">{selectedDoctor.rating}</span>
                      <span className="text-sm text-slate-400">({selectedDoctor.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedDoctor(null)}
                className="text-slate-400 hover:text-slate-900"
              >
                <X size={24} />
              </Button>
            </div>

            <div className="p-8 space-y-8">
              {/* About */}
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-3">About</h3>
                <p className="text-slate-700 font-medium leading-relaxed">{selectedDoctor.about}</p>
              </div>

              {/* Qualifications */}
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-3">Qualifications</h3>
                <div className="space-y-2">
                  {selectedDoctor.qualifications.map((qual, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-blue-600 flex-shrink-0" />
                      <span className="text-slate-700 font-bold">{qual}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Options */}
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Consultation Options</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { type: 'Video Call', price: selectedDoctor.consultationFee.video, icon: <Video size={20} />, desc: 'HD video consultation' },
                    { type: 'Audio Call', price: selectedDoctor.consultationFee.audio, icon: <Phone size={20} />, desc: 'Voice consultation' },
                    { type: 'Chat', price: selectedDoctor.consultationFee.chat, icon: <MessageSquare size={20} />, desc: 'Text consultation' }
                  ].map(item => (
                    <Card key={item.type} className="p-4 border-2 border-slate-100 hover:border-blue-200 transition-all cursor-pointer">
                      <div className="text-blue-600 mb-2">{item.icon}</div>
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">{item.type}</p>
                      <p className="text-xl font-black text-slate-900 mb-1">₹{item.price}</p>
                      <p className="text-[10px] text-slate-500 font-bold">{item.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Next Available */}
              <Card className="bg-emerald-50 border-emerald-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                      <Clock size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Next Available Slot</p>
                      <p className="text-lg font-black text-emerald-900">{selectedDoctor.nextSlot}</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* CTA */}
              <div className="flex gap-4">
                <Button
                  onClick={() => onSelectDoctor(selectedDoctor)}
                  className="flex-1 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 font-black text-base"
                >
                  Book Consultation
                  <Calendar size={20} className="ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
