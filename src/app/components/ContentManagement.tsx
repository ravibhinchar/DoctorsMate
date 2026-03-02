import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText, Edit, Save, X, Plus, Trash2, Eye, Search,
  Image, Video, Upload, Link, Tag, Calendar, Globe,
  Settings, CheckCircle2, AlertCircle, Clock, ChevronRight,
  Layout, Type, Code, Sparkles, Target, MessageSquare
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
interface ContentPage {
  id: string;
  title: string;
  slug: string;
  type: 'landing' | 'specialty' | 'blog' | 'faq' | 'policy';
  status: 'published' | 'draft' | 'scheduled';
  lastModified: string;
  author: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
}

interface Banner {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  active: boolean;
  startDate: string;
  endDate: string;
}

// --- MOCK DATA ---
const CONTENT_PAGES: ContentPage[] = [
  {
    id: 'P-001',
    title: 'Landing Page Hero Section',
    slug: 'landing-hero',
    type: 'landing',
    status: 'published',
    lastModified: 'Feb 22, 2026',
    author: 'Admin'
  },
  {
    id: 'P-002',
    title: 'Dentistry Specialty Page',
    slug: 'specialty/dentistry',
    type: 'specialty',
    status: 'published',
    lastModified: 'Feb 20, 2026',
    author: 'Admin'
  },
  {
    id: 'P-003',
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    type: 'policy',
    status: 'published',
    lastModified: 'Jan 15, 2026',
    author: 'Legal Team'
  },
  {
    id: 'P-004',
    title: 'Healthcare Financing Guide',
    slug: 'blog/financing-guide',
    type: 'blog',
    status: 'draft',
    lastModified: 'Feb 21, 2026',
    author: 'Content Team'
  }
];

const FAQS: FAQ[] = [
  {
    id: 'F-001',
    question: 'How do I book a teleconsultation?',
    answer: 'You can book a teleconsultation by browsing available doctors, selecting a specialist, choosing a time slot, and confirming your appointment. Payment can be made via UPI, card, or net banking.',
    category: 'Appointments',
    order: 1,
    published: true
  },
  {
    id: 'F-002',
    question: 'What is the Dentifrice AI Report?',
    answer: 'Dentifrice AI is our dental analysis system that uses artificial intelligence to analyze dental X-rays and photos to detect cavities, gum disease, and other oral health issues.',
    category: 'AI Services',
    order: 2,
    published: true
  },
  {
    id: 'F-003',
    question: 'How does medical financing work?',
    answer: 'We offer 0% interest EMI plans for medical procedures. After your consultation, if treatment is recommended, you can apply for financing through our partner NBFCs with instant approval.',
    category: 'Financing',
    order: 3,
    published: true
  }
];

const BANNERS: Banner[] = [
  {
    id: 'B-001',
    title: '0% Interest Medical Financing',
    description: 'Get treatment now, pay later with our flexible EMI plans',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    link: '/financing',
    active: true,
    startDate: 'Feb 1, 2026',
    endDate: 'Mar 31, 2026'
  },
  {
    id: 'B-002',
    title: 'Free AI Dental Screening',
    description: 'Upload your dental X-ray and get instant AI analysis',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800',
    link: '/dentifrice',
    active: true,
    startDate: 'Feb 15, 2026',
    endDate: 'Apr 30, 2026'
  }
];

// --- PAGE EDITOR ---
const PageEditor = ({ 
  page, 
  onClose, 
  onSave 
}: { 
  page: ContentPage; 
  onClose: () => void;
  onSave: (page: ContentPage) => void;
}) => {
  const [title, setTitle] = useState(page.title);
  const [content, setContent] = useState('');

  const handleSave = () => {
    onSave({ ...page, title, lastModified: new Date().toLocaleDateString() });
    toast.success('Page saved successfully');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[3rem] w-full max-w-5xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-slate-100 p-8 rounded-t-[3rem] z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Edit Page</h2>
              <div className="flex items-center gap-3">
                <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                  {page.type}
                </Badge>
                <span className="text-sm text-slate-500 font-medium">/{page.slug}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-14 h-14 rounded-2xl hover:bg-slate-100 flex items-center justify-center transition-all"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Editor Content */}
        <div className="p-8 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">Page Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter page title..."
              className="h-14 px-6 rounded-2xl border-2 border-slate-200 focus:border-blue-600 text-lg font-medium"
            />
          </div>

          {/* Content Editor */}
          <div>
            <label className="block text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">Content</label>
            <div className="border-2 border-slate-200 rounded-3xl overflow-hidden">
              {/* Toolbar */}
              <div className="bg-slate-50 border-b-2 border-slate-200 p-4 flex items-center gap-2">
                <button className="w-10 h-10 rounded-xl hover:bg-slate-200 flex items-center justify-center transition-all">
                  <Type size={18} className="text-slate-600" />
                </button>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-200 flex items-center justify-center transition-all">
                  <Image size={18} className="text-slate-600" />
                </button>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-200 flex items-center justify-center transition-all">
                  <Link size={18} className="text-slate-600" />
                </button>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-200 flex items-center justify-center transition-all">
                  <Code size={18} className="text-slate-600" />
                </button>
                <div className="h-8 w-px bg-slate-200 mx-2" />
                <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-white border border-slate-200">
                  Visual Editor
                </Badge>
              </div>
              
              {/* Editor Area */}
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your content here..."
                className="w-full h-96 p-6 outline-none resize-none font-medium text-slate-700 leading-relaxed"
              />
            </div>
          </div>

          {/* SEO Settings */}
          <Card className="p-6 rounded-3xl border-2 border-slate-100">
            <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-blue-600" />
              SEO Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Meta Title</label>
                <Input placeholder="SEO optimized title..." className="h-11 rounded-xl" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Meta Description</label>
                <textarea 
                  placeholder="Brief description for search engines..."
                  className="w-full h-20 p-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 outline-none resize-none text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Keywords</label>
                <Input placeholder="healthcare, telemedicine, financing..." className="h-11 rounded-xl" />
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-4 pt-6 border-t-2 border-slate-100">
            <Button
              onClick={handleSave}
              className="flex-1 h-14 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700"
            >
              <Save size={18} className="mr-2" /> Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success('Page published')}
              className="flex-1 h-14 rounded-2xl font-bold"
            >
              <CheckCircle2 size={18} className="mr-2" /> Publish
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="h-14 rounded-2xl font-bold px-8"
            >
              Cancel
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- FAQ MANAGER ---
export const FAQManager = () => {
  const [faqs, setFaqs] = useState(FAQS);
  const [isAdding, setIsAdding] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">FAQ Management</h2>
          <p className="text-slate-600 font-medium">Manage frequently asked questions</p>
        </div>
        <Button
          onClick={() => setIsAdding(true)}
          className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700"
        >
          <Plus size={16} className="mr-2" /> Add FAQ
        </Button>
      </div>

      {/* Categories */}
      <div className="flex gap-3">
        {['All', 'Appointments', 'AI Services', 'Financing', 'Payments'].map(cat => (
          <button
            key={cat}
            className="px-6 py-3 rounded-2xl font-bold text-sm border-2 border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-all"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        {faqs.map(faq => (
          <Card key={faq.id} className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                    {faq.category}
                  </Badge>
                  <Badge className={cn(
                    "text-xs font-bold px-3 py-1 rounded-xl border",
                    faq.published 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  )}>
                    {faq.published ? 'Published' : 'Draft'}
                  </Badge>
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">{faq.answer}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditingFAQ(faq)}
                  className="w-10 h-10 rounded-xl hover:bg-blue-50 flex items-center justify-center transition-all text-blue-600"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => {
                    setFaqs(prev => prev.filter(f => f.id !== faq.id));
                    toast.success('FAQ deleted');
                  }}
                  className="w-10 h-10 rounded-xl hover:bg-rose-50 flex items-center justify-center transition-all text-rose-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- BANNER MANAGER ---
export const BannerManager = () => {
  const [banners, setBanners] = useState(BANNERS);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Promotional Banners</h2>
          <p className="text-slate-600 font-medium">Manage homepage banners and offers</p>
        </div>
        <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
          <Plus size={16} className="mr-2" /> Add Banner
        </Button>
      </div>

      <div className="grid gap-6">
        {banners.map(banner => (
          <Card key={banner.id} className="p-6 rounded-3xl border-2 border-slate-100">
            <div className="flex gap-6">
              <img 
                src={banner.image} 
                alt={banner.title}
                className="w-48 h-32 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 mb-2">{banner.title}</h3>
                    <p className="text-sm text-slate-600 font-medium mb-3">{banner.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-slate-500 font-medium">
                        📅 {banner.startDate} - {banner.endDate}
                      </span>
                      <span className="text-slate-500 font-medium">
                        🔗 {banner.link}
                      </span>
                    </div>
                  </div>
                  <Badge className={cn(
                    "text-xs font-bold px-3 py-1 rounded-xl border",
                    banner.active 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  )}>
                    {banner.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="h-10 rounded-xl font-bold text-sm">
                    <Edit size={14} className="mr-2" /> Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setBanners(prev => prev.map(b => 
                        b.id === banner.id ? { ...b, active: !b.active } : b
                      ));
                      toast.success(`Banner ${banner.active ? 'deactivated' : 'activated'}`);
                    }}
                    className="h-10 rounded-xl font-bold text-sm"
                  >
                    {banner.active ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setBanners(prev => prev.filter(b => b.id !== banner.id));
                      toast.success('Banner deleted');
                    }}
                    className="h-10 rounded-xl font-bold text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14} className="mr-2" /> Delete
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- MAIN CMS COMPONENT ---
export const ContentManagementSystem = () => {
  const [activeView, setActiveView] = useState<'pages' | 'faqs' | 'banners' | 'specialties'>('pages');
  const [pages, setPages] = useState(CONTENT_PAGES);
  const [editingPage, setEditingPage] = useState<ContentPage | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPages = pages.filter(page => 
    page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b-2 border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Content Management</h1>
              <p className="text-slate-600 font-medium">Manage website content, FAQs, and promotions</p>
            </div>
          </div>

          <div className="flex gap-3">
            {[
              { id: 'pages', label: 'Pages', icon: <Layout size={16} /> },
              { id: 'faqs', label: 'FAQs', icon: <MessageSquare size={16} /> },
              { id: 'banners', label: 'Banners', icon: <Image size={16} /> },
              { id: 'specialties', label: 'Specialties', icon: <Target size={16} /> }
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
        {activeView === 'pages' && (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages..."
                  className="h-12 pl-12 rounded-2xl border-2"
                />
              </div>
              <Button className="h-12 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                <Plus size={16} className="mr-2" /> New Page
              </Button>
            </div>

            {/* Pages List */}
            <div className="grid gap-4">
              {filteredPages.map(page => (
                <Card key={page.id} className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-black text-slate-900">{page.title}</h3>
                        <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                          {page.type}
                        </Badge>
                        <Badge className={cn(
                          "text-xs font-bold px-3 py-1 rounded-xl border",
                          page.status === 'published' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          page.status === 'draft' ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-blue-50 text-blue-600 border-blue-200"
                        )}>
                          {page.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-600 font-medium">
                        <span>/{page.slug}</span>
                        <span>•</span>
                        <span>Modified: {page.lastModified}</span>
                        <span>•</span>
                        <span>By {page.author}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="w-10 h-10 rounded-xl hover:bg-blue-50 flex items-center justify-center transition-all text-blue-600">
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => setEditingPage(page)}
                        className="w-10 h-10 rounded-xl hover:bg-blue-50 flex items-center justify-center transition-all text-blue-600"
                      >
                        <Edit size={16} />
                      </button>
                      <button className="w-10 h-10 rounded-xl hover:bg-rose-50 flex items-center justify-center transition-all text-rose-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeView === 'faqs' && <FAQManager />}
        {activeView === 'banners' && <BannerManager />}
        {activeView === 'specialties' && (
          <div className="text-center py-20">
            <Target size={48} className="mx-auto mb-4 text-slate-300" />
            <p className="text-slate-500 font-medium">Specialty management coming soon</p>
          </div>
        )}
      </div>

      {/* Page Editor Modal */}
      <AnimatePresence>
        {editingPage && (
          <PageEditor
            page={editingPage}
            onClose={() => setEditingPage(null)}
            onSave={(updated) => {
              setPages(prev => prev.map(p => p.id === updated.id ? updated : p));
              setEditingPage(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
