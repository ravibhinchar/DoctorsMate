import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video, VideoOff, Mic, MicOff, PhoneOff, Monitor, 
  MonitorOff, Camera, Volume2, VolumeX, Maximize, 
  Minimize, MessageSquare, FileText, Upload, Clock,
  User, Activity, AlertCircle, CheckCircle2, Settings,
  Grid, Users, X, Send, Paperclip, Download, Image,
  Stethoscope, Heart
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { toast } from 'sonner';

interface ConsultationRoomProps {
  patientName?: string;
  doctorName?: string;
  consultationType: 'video' | 'audio' | 'chat';
  onEnd: () => void;
  userRole: 'patient' | 'doctor';
}

export const ConsultationRoom: React.FC<ConsultationRoomProps> = ({
  patientName = 'John Doe',
  doctorName = 'Dr. Sarah Wilson',
  consultationType = 'video',
  onEnd,
  userRole = 'patient'
}) => {
  const [isVideoEnabled, setIsVideoEnabled] = useState(consultationType === 'video');
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'notes' | 'files'>('chat');
  const [messages, setMessages] = useState<any[]>([
    { sender: 'doctor', text: 'Hello! How can I help you today?', time: '10:30 AM' },
    { sender: 'patient', text: 'I\'ve been experiencing some knee pain.', time: '10:31 AM' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [consultationTime, setConsultationTime] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState<any[]>([
    { name: 'Previous_Xray.jpg', size: '2.4 MB', uploaded: 'Patient', time: '10:25 AM' }
  ]);
  const [vitals, setVitals] = useState({
    heartRate: '72 bpm',
    bloodPressure: '120/80',
    temperature: '98.6°F',
    oxygen: '98%'
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setConsultationTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    toast.info(isVideoEnabled ? 'Camera turned off' : 'Camera turned on');
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    toast.info(isAudioEnabled ? 'Microphone muted' : 'Microphone unmuted');
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    toast.info(isScreenSharing ? 'Screen sharing stopped' : 'Screen sharing started');
  };

  const handleEndCall = () => {
    toast.success('Consultation ended');
    onEnd();
  };

  const sendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([...messages, {
        sender: userRole,
        text: inputMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setInputMessage('');
    }
  };

  const handleFileUpload = () => {
    toast.success('File uploaded successfully');
    setFiles([...files, {
      name: 'New_Document.pdf',
      size: '1.2 MB',
      uploaded: userRole === 'patient' ? 'Patient' : 'Doctor',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 px-8 py-5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg">
            M
          </div>
          <div>
            <h1 className="font-black text-lg text-white">
              {userRole === 'patient' ? doctorName : patientName}
            </h1>
            <div className="flex items-center gap-3">
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-[9px] font-black">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse" />
                LIVE
              </Badge>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1">
                <Clock size={12} /> {formatTime(consultationTime)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-white hover:bg-slate-700 border border-slate-600"
          >
            <MessageSquare size={18} className="mr-2" />
            {isSidebarOpen ? 'Hide' : 'Show'} Sidebar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-400 hover:bg-slate-700 hover:text-white"
          >
            <Settings size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Video Area */}
        <div className="flex-1 relative bg-slate-950 p-6">
          {/* Remote Video (Large) */}
          <div className="h-full rounded-3xl overflow-hidden bg-slate-800 relative group">
            {consultationType === 'video' && isVideoEnabled ? (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="text-center">
                  <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white text-5xl font-black mb-4 mx-auto">
                    {(userRole === 'patient' ? doctorName : patientName).charAt(0)}
                  </div>
                  <p className="text-white font-bold text-xl">
                    {userRole === 'patient' ? doctorName : patientName}
                  </p>
                  <Badge className="mt-2 bg-emerald-500/20 text-emerald-400 border-none">
                    Video Connected
                  </Badge>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 text-5xl font-black mb-4 mx-auto">
                    {consultationType === 'audio' ? <Mic size={64} /> : <MessageSquare size={64} />}
                  </div>
                  <p className="text-slate-400 font-bold">
                    {consultationType === 'audio' ? 'Audio Only' : 'Chat Session'}
                  </p>
                </div>
              </div>
            )}

            {/* Local Video (Picture-in-Picture) */}
            {consultationType === 'video' && (
              <div className="absolute bottom-6 right-6 w-64 h-48 bg-slate-800 rounded-2xl overflow-hidden border-4 border-slate-700 shadow-2xl">
                {isVideoEnabled ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-700">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-black mb-2 mx-auto">
                        {(userRole === 'patient' ? patientName : doctorName).charAt(0)}
                      </div>
                      <p className="text-xs font-bold opacity-80">You</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900">
                    <VideoOff size={32} className="text-slate-600" />
                  </div>
                )}
              </div>
            )}

            {/* Screen Share Indicator */}
            {isScreenSharing && (
              <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg">
                <Monitor size={18} />
                <span className="text-sm font-bold">Screen Sharing Active</span>
              </div>
            )}

            {/* Vitals Overlay (Doctor view) */}
            {userRole === 'doctor' && consultationType === 'video' && (
              <div className="absolute top-6 right-6 bg-slate-800/90 backdrop-blur-xl border border-slate-700 rounded-2xl p-4 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">Live Vitals</p>
                <div className="space-y-2">
                  {Object.entries(vitals).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center gap-6">
                      <span className="text-xs text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-sm font-bold text-white">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Control Bar */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-800/90 backdrop-blur-xl px-8 py-5 rounded-3xl border border-slate-700/50 shadow-2xl">
            <Button
              onClick={toggleVideo}
              className={cn(
                "w-14 h-14 rounded-2xl transition-all",
                isVideoEnabled 
                  ? "bg-slate-700 hover:bg-slate-600 text-white" 
                  : "bg-red-600 hover:bg-red-700 text-white"
              )}
            >
              {isVideoEnabled ? <Video size={22} /> : <VideoOff size={22} />}
            </Button>

            <Button
              onClick={toggleAudio}
              className={cn(
                "w-14 h-14 rounded-2xl transition-all",
                isAudioEnabled 
                  ? "bg-slate-700 hover:bg-slate-600 text-white" 
                  : "bg-red-600 hover:bg-red-700 text-white"
              )}
            >
              {isAudioEnabled ? <Mic size={22} /> : <MicOff size={22} />}
            </Button>

            <Button
              onClick={toggleScreenShare}
              className={cn(
                "w-14 h-14 rounded-2xl transition-all",
                isScreenSharing 
                  ? "bg-blue-600 hover:bg-blue-700 text-white" 
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              )}
            >
              {isScreenSharing ? <MonitorOff size={22} /> : <Monitor size={22} />}
            </Button>

            <div className="w-px h-12 bg-slate-700 mx-2" />

            <Button
              onClick={handleEndCall}
              className="w-14 h-14 bg-red-600 hover:bg-red-700 text-white rounded-2xl shadow-lg shadow-red-900/50"
            >
              <PhoneOff size={22} />
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 420, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border-l border-slate-700 flex flex-col overflow-hidden"
            >
              {/* Tabs */}
              <div className="flex border-b border-slate-700 bg-slate-800/50">
                {[
                  { id: 'chat', label: 'Chat', icon: <MessageSquare size={16} /> },
                  { id: 'notes', label: 'Notes', icon: <FileText size={16} /> },
                  { id: 'files', label: 'Files', icon: <Upload size={16} /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={cn(
                      "flex-1 px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-all",
                      activeTab === tab.id
                        ? "bg-slate-700 text-white border-b-2 border-blue-500"
                        : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                    )}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'chat' && (
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={cn(
                          "flex gap-3",
                          msg.sender === userRole ? "flex-row-reverse" : ""
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                          msg.sender === 'doctor' ? "bg-blue-600 text-white" : "bg-slate-600 text-white"
                        )}>
                          {msg.sender === 'doctor' ? 'D' : 'P'}
                        </div>
                        <div className={cn(
                          "flex-1 max-w-[75%]",
                          msg.sender === userRole ? "text-right" : ""
                        )}>
                          <div className={cn(
                            "inline-block px-4 py-3 rounded-2xl",
                            msg.sender === userRole
                              ? "bg-blue-600 text-white rounded-br-sm"
                              : "bg-slate-700 text-white rounded-bl-sm"
                          )}>
                            <p className="text-sm font-medium">{msg.text}</p>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-1 font-bold">{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div>
                    {userRole === 'doctor' && (
                      <div className="mb-4">
                        <Badge className="bg-blue-600 text-white border-none mb-2">Doctor's Notes</Badge>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Enter consultation notes (SOAP format)..."
                          className="w-full h-96 bg-slate-700 border border-slate-600 rounded-2xl p-4 text-white font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                          Save Notes
                        </Button>
                      </div>
                    )}
                    {userRole === 'patient' && (
                      <div className="text-center text-slate-500 py-20">
                        <FileText size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="font-bold">Only doctors can add notes</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'files' && (
                  <div className="space-y-4">
                    <Button
                      onClick={handleFileUpload}
                      className="w-full bg-slate-700 hover:bg-slate-600 text-white border-2 border-dashed border-slate-600"
                    >
                      <Upload size={18} className="mr-2" />
                      Upload File
                    </Button>
                    {files.map((file, i) => (
                      <Card key={i} className="bg-slate-700 border-slate-600 p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center">
                            <Image size={18} className="text-slate-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-white text-sm truncate">{file.name}</p>
                            <p className="text-xs text-slate-400">{file.size} • {file.time}</p>
                            <Badge className="mt-1 bg-blue-600/20 text-blue-400 border-none text-[9px]">
                              {file.uploaded}
                            </Badge>
                          </div>
                          <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                            <Download size={16} />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Chat Input */}
              {activeTab === 'chat' && (
                <div className="p-4 bg-slate-800/50 border-t border-slate-700">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      className="text-slate-400 hover:text-white hover:bg-slate-700"
                    >
                      <Paperclip size={18} />
                    </Button>
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 bg-slate-700 border-slate-600 text-white"
                    />
                    <Button
                      onClick={sendMessage}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Send size={18} />
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
