import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderOpen, Upload, Download, Share2, Trash2, Eye, FileText,
  Image as ImageIcon, File, X, Check, Shield, Lock, Search,
  Filter, MoreVertical, Star, Calendar, User, AlertCircle,
  CheckCircle2, Clock, Microscope, Activity, Heart, Pill,
  Stethoscope, FileCheck, FileX, FileWarning, Plus, ChevronDown
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
export interface MedicalDocument {
  id: string;
  name: string;
  type: 'xray' | 'opg' | 'lab_report' | 'prescription' | 'invoice' | 'medical_history' | 'scan' | 'other';
  category: string;
  uploadDate: string;
  size: string;
  uploadedBy: 'patient' | 'doctor' | 'system';
  doctorName?: string;
  verified: boolean;
  shared: boolean;
  thumbnail?: string;
  url?: string;
}

// --- MOCK DATA ---
const SAMPLE_DOCUMENTS: MedicalDocument[] = [
  {
    id: 'DOC-001',
    name: 'Dental_X-Ray_Full_Mouth.jpg',
    type: 'xray',
    category: 'Radiology',
    uploadDate: 'Feb 20, 2026',
    size: '2.4 MB',
    uploadedBy: 'doctor',
    doctorName: 'Dr. Michael Chen',
    verified: true,
    shared: true,
    thumbnail: 'https://images.unsplash.com/photo-1598889464804-24f9c605c9bc?w=200'
  },
  {
    id: 'DOC-002',
    name: 'Blood_Test_CBC_Report.pdf',
    type: 'lab_report',
    category: 'Laboratory',
    uploadDate: 'Feb 18, 2026',
    size: '1.1 MB',
    uploadedBy: 'patient',
    verified: true,
    shared: false,
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200'
  },
  {
    id: 'DOC-003',
    name: 'Cardiac_Treatment_Prescription.pdf',
    type: 'prescription',
    category: 'Prescription',
    uploadDate: 'Feb 15, 2026',
    size: '0.5 MB',
    uploadedBy: 'doctor',
    doctorName: 'Dr. Sarah Wilson',
    verified: true,
    shared: true,
    thumbnail: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200'
  },
  {
    id: 'DOC-004',
    name: 'MRI_Brain_Scan_Report.zip',
    type: 'scan',
    category: 'Radiology',
    uploadDate: 'Feb 12, 2026',
    size: '15.8 MB',
    uploadedBy: 'doctor',
    doctorName: 'Dr. Emily Brooks',
    verified: true,
    shared: true,
    thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=200'
  },
  {
    id: 'DOC-005',
    name: 'Consultation_Invoice_Feb2026.pdf',
    type: 'invoice',
    category: 'Finance',
    uploadDate: 'Feb 20, 2026',
    size: '0.3 MB',
    uploadedBy: 'system',
    verified: true,
    shared: false
  },
  {
    id: 'DOC-006',
    name: 'Previous_Medical_History.pdf',
    type: 'medical_history',
    category: 'Medical Records',
    uploadDate: 'Jan 15, 2026',
    size: '2.2 MB',
    uploadedBy: 'patient',
    verified: false,
    shared: false
  }
];

// --- DOCUMENT TYPE ICON ---
const getDocumentIcon = (type: MedicalDocument['type']) => {
  switch(type) {
    case 'xray':
    case 'opg':
    case 'scan':
      return <ImageIcon size={20} />;
    case 'lab_report':
      return <Microscope size={20} />;
    case 'prescription':
      return <Pill size={20} />;
    case 'invoice':
      return <FileText size={20} />;
    case 'medical_history':
      return <Heart size={20} />;
    default:
      return <File size={20} />;
  }
};

// --- DOCUMENT TYPE COLOR ---
const getDocumentColor = (type: MedicalDocument['type']) => {
  switch(type) {
    case 'xray':
    case 'opg':
    case 'scan':
      return 'bg-purple-50 text-purple-600 border-purple-100';
    case 'lab_report':
      return 'bg-blue-50 text-blue-600 border-blue-100';
    case 'prescription':
      return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'invoice':
      return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'medical_history':
      return 'bg-rose-50 text-rose-600 border-rose-100';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-100';
  }
};

// --- UPLOAD MODAL ---
export const DocumentUploadModal = ({ 
  onClose, 
  onUpload 
}: { 
  onClose: () => void; 
  onUpload: (doc: MedicalDocument) => void;
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [docType, setDocType] = useState<MedicalDocument['type']>('other');
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }

    const newDoc: MedicalDocument = {
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      name: selectedFile.name,
      type: docType,
      category: docType === 'xray' ? 'Radiology' : docType === 'prescription' ? 'Prescription' : 'Other',
      uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      size: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedBy: 'patient',
      verified: false,
      shared: false
    };

    onUpload(newDoc);
    toast.success('Document uploaded successfully!');
    onClose();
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
        className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-slate-100 px-10 py-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Upload className="text-blue-600" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Upload Document</h2>
              <p className="text-sm text-slate-500 font-medium">Add medical records to your vault</p>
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
          {/* Document Type Selection */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Document Type</label>
            <div className="grid grid-cols-3 gap-3">
              {(['xray', 'lab_report', 'prescription', 'scan', 'invoice', 'other'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setDocType(type)}
                  className={cn(
                    "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                    docType === type ? "border-blue-600 bg-blue-50" : "border-slate-100 hover:border-blue-200"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    docType === type ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-600"
                  )}>
                    {getDocumentIcon(type)}
                  </div>
                  <span className="text-xs font-bold capitalize">{type.replace('_', ' ')}</span>
                </button>
              ))}
            </div>
          </div>

          {/* File Upload Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files.length > 0) {
                handleFileSelect(e.dataTransfer.files[0]);
              }
            }}
            className={cn(
              "border-4 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer",
              isDragging ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
            )}
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleFileSelect(e.target.files[0]);
                }
              }}
              accept=".pdf,.jpg,.jpeg,.png,.zip,.dcm"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto mb-6">
                <Upload size={40} className="text-slate-400" />
              </div>
              {selectedFile ? (
                <>
                  <h3 className="text-xl font-black text-slate-900 mb-2">{selectedFile.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-black text-slate-900 mb-2">Drop your file here</h3>
                  <p className="text-sm text-slate-500 font-medium">or click to browse</p>
                  <p className="text-xs text-slate-400 font-medium mt-4">Supported: PDF, JPG, PNG, ZIP, DICOM (Max 50MB)</p>
                </>
              )}
            </label>
          </div>

          {/* Security Notice */}
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center flex-shrink-0">
                <Shield className="text-white" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 mb-1">Secure & Encrypted</h4>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  All your medical documents are encrypted and stored securely. Only you and authorized doctors can access them.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-10 py-6 flex justify-end gap-4">
          <Button variant="outline" onClick={onClose} className="rounded-full px-8">
            Cancel
          </Button>
          <Button onClick={handleUpload} className="rounded-full px-8 bg-blue-600 hover:bg-blue-700">
            <Upload size={20} className="mr-2" /> Upload Document
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- DOCUMENT VIEWER MODAL ---
export const DocumentViewerModal = ({ 
  document, 
  onClose 
}: { 
  document: MedicalDocument; 
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-slate-100 px-8 py-6 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", getDocumentColor(document.type))}>
              {getDocumentIcon(document.type)}
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">{document.name}</h2>
              <p className="text-sm text-slate-500 font-medium">{document.category} • {document.size}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="rounded-full">
              <Download size={16} className="mr-2" /> Download
            </Button>
            <Button size="sm" variant="outline" className="rounded-full">
              <Share2 size={16} className="mr-2" /> Share
            </Button>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="p-8 bg-slate-50 h-[70vh] flex items-center justify-center">
          {document.thumbnail ? (
            <img src={document.thumbnail} alt={document.name} className="max-h-full rounded-2xl shadow-2xl" />
          ) : (
            <div className="text-center">
              <div className="w-32 h-32 rounded-3xl bg-slate-200 flex items-center justify-center mx-auto mb-6">
                <File size={64} className="text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Preview Not Available</h3>
              <p className="text-slate-500 font-medium mb-6">Download the file to view its contents</p>
              <Button className="rounded-full px-8 bg-blue-600 hover:bg-blue-700">
                <Download size={20} className="mr-2" /> Download File
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN MEDICAL RECORDS VAULT ---
export const MedicalRecordsVault = ({
  initialDocuments
}: {
  initialDocuments?: MedicalDocument[]
}) => {
  const [documents, setDocuments] = useState<MedicalDocument[]>(initialDocuments || SAMPLE_DOCUMENTS);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | MedicalDocument['type']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [viewingDocument, setViewingDocument] = useState<MedicalDocument | null>(null);

  const filteredDocuments = documents.filter(doc => {
    const matchesFilter = filter === 'all' || doc.type === filter;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleUpload = (newDoc: MedicalDocument) => {
    setDocuments(prev => [newDoc, ...prev]);
  };

  const handleDelete = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    toast.success('Document deleted successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="pl-12 h-14 rounded-2xl border-2 border-slate-100 focus:border-blue-500"
          />
        </div>

        <Button 
          onClick={() => setShowUploadModal(true)}
          className="rounded-full px-8 h-14 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
        >
          <Plus size={20} className="mr-2" /> Upload Document
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'xray', 'lab_report', 'prescription', 'scan', 'invoice', 'medical_history'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all flex items-center gap-2",
              filter === f 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
            )}
          >
            {f !== 'all' && getDocumentIcon(f as MedicalDocument['type'])}
            {f === 'all' ? 'All' : f.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </button>
        ))}
      </div>

      {/* Documents Grid/List */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDocuments.map((doc) => (
            <Card 
              key={doc.id} 
              className="group relative overflow-hidden rounded-3xl border-2 border-slate-50 hover:border-blue-100 transition-all hover:shadow-2xl cursor-pointer"
              onClick={() => setViewingDocument(doc)}
            >
              {/* Thumbnail */}
              <div className="aspect-square bg-slate-100 relative overflow-hidden">
                {doc.thumbnail ? (
                  <img src={doc.thumbnail} alt={doc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className={cn("w-20 h-20 rounded-2xl flex items-center justify-center", getDocumentColor(doc.type))}>
                      {getDocumentIcon(doc.type)}
                    </div>
                  </div>
                )}
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingDocument(doc);
                    }}
                    className="w-12 h-12 rounded-full bg-white hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Eye size={20} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success('Download started');
                    }}
                    className="w-12 h-12 rounded-full bg-white hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Download size={20} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(doc.id);
                    }}
                    className="w-12 h-12 rounded-full bg-white hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                {/* Verified Badge */}
                {doc.verified && (
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
                    <Check className="text-white" size={16} />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-bold text-sm text-slate-900 mb-2 truncate">{doc.name}</h3>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="text-slate-500 font-medium">{doc.size}</span>
                  <Badge className={cn("text-[10px]", getDocumentColor(doc.type))}>
                    {doc.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar size={12} />
                  <span className="font-medium">{doc.uploadDate}</span>
                </div>
                {doc.doctorName && (
                  <div className="flex items-center gap-2 text-xs text-blue-600 mt-2">
                    <User size={12} />
                    <span className="font-bold">{doc.doctorName}</span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDocuments.map((doc) => (
            <Card 
              key={doc.id} 
              className="p-6 hover:shadow-xl transition-all border-2 border-slate-50 hover:border-blue-100 rounded-3xl cursor-pointer"
              onClick={() => setViewingDocument(doc)}
            >
              <div className="flex items-center gap-6">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0", getDocumentColor(doc.type))}>
                  {getDocumentIcon(doc.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-black text-lg text-slate-900 mb-1 truncate">{doc.name}</h3>
                      <p className="text-sm text-slate-500 font-medium">{doc.category}</p>
                    </div>
                    {doc.verified && (
                      <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 ml-4">
                        <CheckCircle2 size={14} className="mr-1" /> Verified
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span className="font-bold">{doc.uploadDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <File size={16} />
                      <span className="font-bold">{doc.size}</span>
                    </div>
                    {doc.doctorName && (
                      <div className="flex items-center gap-2">
                        <User size={16} />
                        <span className="font-bold">{doc.doctorName}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingDocument(doc);
                    }}
                  >
                    <Eye size={16} className="mr-2" /> View
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success('Download started');
                    }}
                  >
                    <Download size={16} />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="rounded-full text-red-600 hover:bg-red-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(doc.id);
                    }}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredDocuments.length === 0 && (
        <div className="text-center py-20">
          <div className="w-32 h-32 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto mb-6">
            <FolderOpen size={64} className="text-slate-400" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-2">No Documents Found</h3>
          <p className="text-slate-500 font-medium mb-8">Upload your first medical document to get started</p>
          <Button 
            onClick={() => setShowUploadModal(true)}
            className="rounded-full px-8 h-14 bg-blue-600 hover:bg-blue-700"
          >
            <Plus size={20} className="mr-2" /> Upload Document
          </Button>
        </div>
      )}

      {/* Modals */}
      <AnimatePresence>
        {showUploadModal && (
          <DocumentUploadModal 
            onClose={() => setShowUploadModal(false)} 
            onUpload={handleUpload}
          />
        )}
        {viewingDocument && (
          <DocumentViewerModal 
            document={viewingDocument} 
            onClose={() => setViewingDocument(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
