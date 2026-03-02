import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle, Send, CheckCheck, Clock, Download,
  FileText, Calendar, Video, Phone, Bot, User,
  CheckCircle2, AlertCircle, Info, Sparkles, X
} from 'lucide-react';
import { Button, Card, Badge, cn } from './UI';
import { toast } from 'sonner';

// --- TYPES ---
interface WhatsAppMessage {
  id: string;
  type: 'sent' | 'received' | 'bot';
  content: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  attachments?: {
    type: 'pdf' | 'image' | 'prescription';
    name: string;
    url?: string;
  }[];
  quickReplies?: string[];
}

// --- MOCK CONVERSATIONS ---
const MOCK_MESSAGES: WhatsAppMessage[] = [
  {
    id: '1',
    type: 'bot',
    content: '👋 Welcome to DoctorsMate! I\'m your healthcare assistant. How can I help you today?',
    timestamp: '10:00 AM',
    quickReplies: ['Book Appointment', 'View Reports', 'Track EMI', 'Talk to Support']
  },
  {
    id: '2',
    type: 'sent',
    content: 'Book Appointment',
    timestamp: '10:01 AM',
    status: 'read'
  },
  {
    id: '3',
    type: 'bot',
    content: 'Great! Let me help you book an appointment. Which specialty are you looking for?',
    timestamp: '10:01 AM',
    quickReplies: ['Dentistry', 'Cardiology', 'General Medicine', 'Neurology']
  },
  {
    id: '4',
    type: 'sent',
    content: 'Dentistry',
    timestamp: '10:02 AM',
    status: 'read'
  },
  {
    id: '5',
    type: 'bot',
    content: '🦷 Found 3 dentists available today!\n\n1. Dr. Sarah Wilson - 4.9⭐\n   Available: Today 4:30 PM\n   Fee: ₹800\n\n2. Dr. Emily Brooks - 4.7⭐\n   Available: Today 6:00 PM\n   Fee: ₹700\n\nReply with the number to book or "more" to see more doctors.',
    timestamp: '10:02 AM',
    quickReplies: ['1', '2', 'More Doctors']
  }
];

const NOTIFICATION_TEMPLATES = [
  {
    id: 'appointment_confirmation',
    name: 'Appointment Confirmation',
    content: '✅ *Appointment Confirmed*\n\n📅 Date: {date}\n⏰ Time: {time}\n👨‍⚕️ Doctor: {doctor_name}\n💰 Consultation Fee: ₹{fee}\n\n📍 Join teleconsultation 5 minutes before your appointment.\n\n🔗 Join Link: {consultation_link}',
    variables: ['date', 'time', 'doctor_name', 'fee', 'consultation_link']
  },
  {
    id: 'appointment_reminder',
    name: 'Appointment Reminder',
    content: '⏰ *Appointment Reminder*\n\nYour consultation with Dr. {doctor_name} is scheduled for {time} today.\n\n🎥 Please join 5 minutes early.\n🔗 Join now: {consultation_link}\n\nNeed to reschedule? Reply "RESCHEDULE"',
    variables: ['doctor_name', 'time', 'consultation_link']
  },
  {
    id: 'report_ready',
    name: 'AI Report Ready',
    content: '📊 *Your Dental AI Report is Ready!*\n\n✅ Analysis Complete\n🧠 Processed by Dentifrice AI\n\nYour detailed dental report has been generated and reviewed by Dr. {doctor_name}.\n\n📥 Download Report: {report_link}\n\nNeed clarification? Reply "CONSULT" to book a follow-up.',
    variables: ['doctor_name', 'report_link']
  },
  {
    id: 'invoice_generated',
    name: 'Invoice Generated',
    content: '💳 *Invoice Generated*\n\nConsultation with Dr. {doctor_name}\nInvoice #: {invoice_id}\n\n💰 Amount: ₹{amount}\n\n📥 Download Invoice: {invoice_link}\n\nPay now to complete your booking.',
    variables: ['doctor_name', 'invoice_id', 'amount', 'invoice_link']
  },
  {
    id: 'prescription_sent',
    name: 'Prescription Sent',
    content: '💊 *E-Prescription Ready*\n\nDr. {doctor_name} has sent your prescription.\n\n📋 Prescription ID: {prescription_id}\n📅 Valid till: {expiry_date}\n\n📥 Download: {prescription_link}\n\n💊 Order medicines online or visit any pharmacy with this prescription.',
    variables: ['doctor_name', 'prescription_id', 'expiry_date', 'prescription_link']
  },
  {
    id: 'emi_due',
    name: 'EMI Payment Due',
    content: '💰 *EMI Payment Reminder*\n\nYour EMI payment is due on {due_date}\n\n📋 Loan ID: {loan_id}\n💵 Amount Due: ₹{emi_amount}\n📊 Outstanding: ₹{outstanding_amount}\n\n💳 Pay now to avoid late fees:\n{payment_link}\n\nQuestions? Reply "EMI HELP"',
    variables: ['due_date', 'loan_id', 'emi_amount', 'outstanding_amount', 'payment_link']
  },
  {
    id: 'loan_approved',
    name: 'Loan Approval',
    content: '🎉 *Loan Approved!*\n\nCongratulations! Your medical loan has been approved.\n\n✅ Approved Amount: ₹{amount}\n📅 EMI Start Date: {start_date}\n💳 Monthly EMI: ₹{emi_amount}\n⏱️ Tenure: {tenure} months\n\n📄 View loan details: {loan_details_link}\n\nProceeed with your treatment stress-free! 💙',
    variables: ['amount', 'start_date', 'emi_amount', 'tenure', 'loan_details_link']
  },
  {
    id: 'otp_verification',
    name: 'OTP Verification',
    content: '🔐 *DoctorsMate Verification Code*\n\nYour OTP is: *{otp}*\n\n⏱️ Valid for 10 minutes.\n\n⚠️ Do not share this code with anyone.\n\nIf you didn\'t request this, please ignore.',
    variables: ['otp']
  }
];

// --- WHATSAPP CHAT INTERFACE ---
export const WhatsAppChatInterface = ({ 
  onClose 
}: { 
  onClose?: () => void 
}) => {
  const [messages, setMessages] = useState<WhatsAppMessage[]>(MOCK_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: WhatsAppMessage = {
      id: `msg-${Date.now()}`,
      type: 'sent',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: WhatsAppMessage = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: 'Got it! Let me process that for you... 🔄',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
    handleSendMessage();
  };

  return (
    <div className="flex flex-col h-[700px] bg-[#E5DDD5] rounded-3xl overflow-hidden border-2 border-slate-200">
      {/* WhatsApp Header */}
      <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
            <Bot size={24} className="text-[#075E54]" />
          </div>
          <div>
            <h3 className="font-bold text-base">DoctorsMate Bot</h3>
            <p className="text-xs text-emerald-100">Always available • AI-powered</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-emerald-700 flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.type === 'sent' ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[75%] rounded-2xl p-3 shadow-sm",
                message.type === 'sent'
                  ? "bg-[#DCF8C6]"
                  : "bg-white"
              )}
            >
              {message.type === 'bot' && (
                <div className="flex items-center gap-2 mb-2">
                  <Bot size={14} className="text-[#075E54]" />
                  <span className="text-[10px] font-bold text-[#075E54] uppercase tracking-widest">Bot</span>
                </div>
              )}
              <p className="text-sm text-slate-900 whitespace-pre-wrap font-medium">{message.content}</p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <span className="text-[10px] text-slate-500">{message.timestamp}</span>
                {message.status && message.type === 'sent' && (
                  <CheckCheck 
                    size={14} 
                    className={cn(
                      message.status === 'read' ? "text-blue-500" : "text-slate-400"
                    )}
                  />
                )}
              </div>

              {/* Attachments */}
              {message.attachments && message.attachments.length > 0 && (
                <div className="mt-3 space-y-2">
                  {message.attachments.map((att, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <FileText size={16} className="text-blue-600" />
                      <span className="text-xs font-medium text-slate-700 flex-1">{att.name}</span>
                      <Download size={14} className="text-slate-400 cursor-pointer hover:text-blue-600" />
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Replies */}
              {message.quickReplies && message.quickReplies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.quickReplies.map((reply, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickReply(reply)}
                      className="px-4 py-2 bg-white border-2 border-[#075E54] text-[#075E54] rounded-full text-xs font-bold hover:bg-[#075E54] hover:text-white transition-all"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-[#F0F0F0] p-3 border-t border-slate-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 h-12 px-4 rounded-full border-2 border-slate-200 focus:border-[#075E54] outline-none text-sm font-medium"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="w-12 h-12 rounded-full bg-[#075E54] text-white flex items-center justify-center hover:bg-[#064d44] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- WHATSAPP NOTIFICATION TEMPLATES MANAGER ---
export const WhatsAppNotificationTemplates = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<typeof NOTIFICATION_TEMPLATES[0] | null>(null);
  const [previewVariables, setPreviewVariables] = useState<Record<string, string>>({});

  const getPreviewContent = () => {
    if (!selectedTemplate) return '';
    let content = selectedTemplate.content;
    Object.entries(previewVariables).forEach(([key, value]) => {
      content = content.replace(`{${key}}`, value || `{${key}}`);
    });
    return content;
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-slate-900 mb-3">WhatsApp Message Templates</h1>
        <p className="text-slate-600 font-medium">Manage automated WhatsApp notifications for patients and doctors</p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Templates List */}
        <div className="col-span-1 space-y-3">
          <h2 className="text-lg font-black text-slate-900 mb-4">Message Types</h2>
          {NOTIFICATION_TEMPLATES.map(template => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={cn(
                "w-full text-left p-4 rounded-2xl border-2 transition-all font-medium",
                selectedTemplate?.id === template.id
                  ? "border-blue-600 bg-blue-50 text-blue-600"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              )}
            >
              <div className="flex items-center gap-3">
                <MessageCircle size={18} />
                <span className="text-sm font-bold">{template.name}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Template Preview */}
        <div className="col-span-2">
          {selectedTemplate ? (
            <div className="space-y-6">
              <Card className="p-8 rounded-3xl border-2 border-slate-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-black text-slate-900">{selectedTemplate.name}</h2>
                  <Badge className="text-xs font-bold px-3 py-1 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    Active
                  </Badge>
                </div>

                {/* Variables */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Template Variables</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedTemplate.variables.map(variable => (
                      <div key={variable}>
                        <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                          {variable.replace(/_/g, ' ')}
                        </label>
                        <input
                          type="text"
                          value={previewVariables[variable] || ''}
                          onChange={(e) => setPreviewVariables(prev => ({ ...prev, [variable]: e.target.value }))}
                          placeholder={`Enter ${variable}`}
                          className="w-full h-10 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 outline-none text-sm font-medium"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Message Preview</h3>
                  <div className="bg-[#E5DDD5] p-6 rounded-2xl">
                    <div className="bg-white rounded-2xl p-4 shadow-sm max-w-md">
                      <div className="flex items-center gap-2 mb-3">
                        <Bot size={14} className="text-[#075E54]" />
                        <span className="text-[10px] font-bold text-[#075E54] uppercase tracking-widest">DoctorsMate Bot</span>
                      </div>
                      <p className="text-sm text-slate-900 whitespace-pre-wrap font-medium">{getPreviewContent()}</p>
                      <div className="flex items-center justify-end gap-1 mt-2">
                        <span className="text-[10px] text-slate-500">
                          {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    onClick={() => toast.success('Test message sent via WhatsApp')}
                    className="flex-1 h-14 rounded-2xl font-bold bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Send size={18} className="mr-2" /> Send Test Message
                  </Button>
                  <Button
                    variant="outline"
                    className="h-14 rounded-2xl font-bold"
                  >
                    Edit Template
                  </Button>
                </div>
              </Card>

              {/* Template Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-6 rounded-2xl border-2 border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <Send size={20} className="text-blue-600" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Sent</h4>
                  </div>
                  <p className="text-3xl font-black text-slate-900">1,247</p>
                </Card>
                <Card className="p-6 rounded-2xl border-2 border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCheck size={20} className="text-emerald-600" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Delivered</h4>
                  </div>
                  <p className="text-3xl font-black text-slate-900">1,189</p>
                </Card>
                <Card className="p-6 rounded-2xl border-2 border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 size={20} className="text-blue-600" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Read Rate</h4>
                  </div>
                  <p className="text-3xl font-black text-slate-900">94%</p>
                </Card>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <MessageCircle size={48} className="mx-auto mb-4 text-slate-300" />
                <p className="text-slate-500 font-medium">Select a template to preview</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- WHATSAPP BOT FLOW BUILDER ---
export const WhatsAppBotFlowBuilder = () => {
  const BOT_FLOWS = [
    {
      id: 'appointment_booking',
      name: 'Appointment Booking',
      trigger: 'Keywords: book, appointment, doctor',
      steps: 5,
      active: true
    },
    {
      id: 'report_query',
      name: 'Report Query',
      trigger: 'Keywords: report, result, AI',
      steps: 3,
      active: true
    },
    {
      id: 'emi_tracking',
      name: 'EMI Tracking',
      trigger: 'Keywords: EMI, payment, loan',
      steps: 4,
      active: true
    },
    {
      id: 'prescription_request',
      name: 'Prescription Request',
      trigger: 'Keywords: prescription, medicine',
      steps: 2,
      active: false
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-slate-900 mb-3">WhatsApp Bot Flows</h1>
        <p className="text-slate-600 font-medium">Configure automated conversation flows for common patient queries</p>
      </div>

      <div className="grid gap-6">
        {BOT_FLOWS.map(flow => (
          <Card key={flow.id} className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-xl font-black text-slate-900">{flow.name}</h3>
                  <Badge className={cn(
                    "text-xs font-bold px-3 py-1 rounded-xl border",
                    flow.active 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  )}>
                    {flow.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600 font-medium mb-2">{flow.trigger}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-slate-500 font-medium">{flow.steps} steps configured</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="h-11 rounded-xl font-bold">
                  Edit Flow
                </Button>
                <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                  Test Flow
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- MAIN WHATSAPP INTEGRATION COMPONENT ---
export const WhatsAppIntegration = () => {
  const [activeView, setActiveView] = useState<'chat' | 'templates' | 'flows'>('chat');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b-2 border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">WhatsApp Integration</h1>
              <p className="text-slate-600 font-medium">Automated notifications and bot conversations</p>
            </div>
            <Badge className="text-sm font-bold px-4 py-2 rounded-xl bg-emerald-50 text-emerald-600 border-2 border-emerald-200">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse inline-block" />
              Connected
            </Badge>
          </div>

          <div className="flex gap-3">
            {[
              { id: 'chat', label: 'Live Chat' },
              { id: 'templates', label: 'Message Templates' },
              { id: 'flows', label: 'Bot Flows' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as any)}
                className={cn(
                  "px-6 py-3 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all border-2",
                  activeView === tab.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {activeView === 'chat' && (
          <div className="max-w-2xl mx-auto">
            <WhatsAppChatInterface />
          </div>
        )}
        {activeView === 'templates' && <WhatsAppNotificationTemplates />}
        {activeView === 'flows' && <WhatsAppBotFlowBuilder />}
      </div>
    </div>
  );
};
