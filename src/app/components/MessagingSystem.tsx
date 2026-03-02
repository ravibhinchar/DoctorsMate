import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Send, Paperclip, Image, File, Mic, MoreVertical,
  Phone, Video, Info, ArrowLeft, Check, CheckCheck,
  Download, Star, Archive, Trash2, X, Plus, Circle,
  User, Clock, Pin
} from 'lucide-react';
import { Button, Card, Badge, Input, cn } from './UI';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface Message {
  id: string;
  sender: 'user' | 'other';
  text: string;
  time: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'file';
  fileUrl?: string;
  fileName?: string;
  fileSize?: string;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  lastSeen?: string;
}

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    role: 'Cardiologist',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100',
    lastMessage: 'Your test results are ready. Please check.',
    time: '2 min',
    unread: 2,
    online: true
  },
  {
    id: '2',
    name: 'Patient: John Doe',
    role: 'Knee Surgery Patient',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
    lastMessage: 'Thank you doctor. When should I come for follow-up?',
    time: '15 min',
    unread: 0,
    online: false,
    lastSeen: '10 min ago'
  },
  {
    id: '3',
    name: 'Dr. Amit Patel',
    role: 'Dentist',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=100',
    lastMessage: 'I\'ve referred your case to an orthodontist',
    time: '1 hr',
    unread: 0,
    online: true
  },
  {
    id: '4',
    name: 'Patient: Priya Sharma',
    role: 'Dental Implant Patient',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100',
    lastMessage: 'Is it normal to have slight pain after the procedure?',
    time: '3 hrs',
    unread: 1,
    online: false,
    lastSeen: '1 hr ago'
  },
  {
    id: '5',
    name: 'DoctorsMate Support',
    role: 'Platform Support',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100',
    lastMessage: 'Your loan application has been approved',
    time: '1 day',
    unread: 0,
    online: true
  }
];

const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'other',
    text: 'Hello! How can I help you today?',
    time: '10:30 AM',
    status: 'read',
    type: 'text'
  },
  {
    id: '2',
    sender: 'user',
    text: 'I have been experiencing chest pain for the past few days.',
    time: '10:32 AM',
    status: 'read',
    type: 'text'
  },
  {
    id: '3',
    sender: 'other',
    text: 'I understand. Can you describe the pain? Is it sharp or dull?',
    time: '10:33 AM',
    status: 'read',
    type: 'text'
  },
  {
    id: '4',
    sender: 'user',
    text: 'It\'s a dull, persistent pain on the left side.',
    time: '10:34 AM',
    status: 'read',
    type: 'text'
  },
  {
    id: '5',
    sender: 'user',
    text: '',
    time: '10:35 AM',
    status: 'read',
    type: 'file',
    fileName: 'ECG_Report_Feb22.pdf',
    fileSize: '2.4 MB'
  },
  {
    id: '6',
    sender: 'other',
    text: 'Thank you for sharing the report. Let me review it.',
    time: '10:37 AM',
    status: 'read',
    type: 'text'
  },
  {
    id: '7',
    sender: 'other',
    text: 'Your ECG looks normal, but I recommend a stress test to be sure. I\'ll schedule one for you.',
    time: '10:40 AM',
    status: 'delivered',
    type: 'text'
  },
  {
    id: '8',
    sender: 'user',
    text: 'Thank you doctor. When should I come for the test?',
    time: '10:42 AM',
    status: 'sent',
    type: 'text'
  }
];

export const MessagingSystem = ({ userRole = 'patient' }: { userRole?: 'patient' | 'doctor' }) => {
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'text'
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    // Simulate typing indicator
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Simulate auto-reply
        const reply: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'other',
          text: 'Thank you for your message. I\'ll get back to you shortly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
          type: 'text'
        };
        setMessages(prev => [...prev, reply]);
      }, 2000);
    }, 500);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'file',
      fileName: file.name,
      fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
    };

    setMessages([...messages, newMessage]);
    toast.success('File uploaded successfully');
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const MessageBubble = ({ message }: { message: Message }) => {
    const isUser = message.sender === 'user';

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "flex gap-3 mb-4",
          isUser ? "flex-row-reverse" : ""
        )}
      >
        {!isUser && (
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-slate-100">
            <ImageWithFallback
              src={selectedConversation?.avatar || ''}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className={cn(
          "max-w-[70%] flex flex-col",
          isUser ? "items-end" : "items-start"
        )}>
          {message.type === 'text' && (
            <div className={cn(
              "px-6 py-3 rounded-3xl",
              isUser
                ? "bg-blue-600 text-white rounded-br-md"
                : "bg-slate-100 text-slate-900 rounded-bl-md"
            )}>
              <p className="text-sm font-medium leading-relaxed">{message.text}</p>
            </div>
          )}

          {message.type === 'file' && (
            <div className={cn(
              "px-6 py-4 rounded-3xl border-2 flex items-center gap-4 min-w-[300px]",
              isUser
                ? "bg-blue-50 border-blue-200"
                : "bg-slate-50 border-slate-200"
            )}>
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                isUser ? "bg-blue-600" : "bg-slate-300"
              )}>
                <File size={24} className={isUser ? "text-white" : "text-slate-600"} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-slate-900 truncate">{message.fileName}</p>
                <p className="text-xs text-slate-500 font-medium">{message.fileSize}</p>
              </div>
              <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                <Download size={18} />
              </Button>
            </div>
          )}

          <div className="flex items-center gap-2 mt-1 px-2">
            <span className="text-[10px] text-slate-400 font-bold">{message.time}</span>
            {isUser && (
              <div>
                {message.status === 'sent' && <Check size={14} className="text-slate-400" />}
                {message.status === 'delivered' && <CheckCheck size={14} className="text-slate-400" />}
                {message.status === 'read' && <CheckCheck size={14} className="text-blue-600" />}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Conversations List */}
      <div className="w-96 border-r-2 border-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b-2 border-slate-100">
          <h2 className="text-2xl font-black text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="pl-12 h-12 rounded-2xl border-2 font-medium"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map(conv => (
            <motion.button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              whileHover={{ backgroundColor: 'rgba(241, 245, 249, 0.5)' }}
              className={cn(
                "w-full p-6 border-b border-slate-100 transition-all text-left relative",
                selectedConversation?.id === conv.id && "bg-blue-50 border-l-4 border-l-blue-600"
              )}
            >
              <div className="flex gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-slate-100">
                    <ImageWithFallback
                      src={conv.avatar}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-black text-slate-900 truncate">{conv.name}</h3>
                    <span className="text-[10px] text-slate-400 font-bold ml-2">{conv.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-bold mb-1">{conv.role}</p>
                  <p className="text-sm text-slate-600 font-medium truncate">{conv.lastMessage}</p>
                </div>

                {conv.unread > 0 && (
                  <div className="absolute top-6 right-6 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-black text-white">{conv.unread}</span>
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="h-20 px-8 border-b-2 border-slate-100 flex justify-between items-center bg-white">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-slate-100">
                  <ImageWithFallback
                    src={selectedConversation.avatar}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedConversation.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                )}
              </div>
              <div>
                <h3 className="font-black text-slate-900">{selectedConversation.name}</h3>
                <p className="text-xs text-slate-500 font-bold">
                  {selectedConversation.online ? (
                    <span className="text-emerald-600">Online</span>
                  ) : (
                    `Last seen ${selectedConversation.lastSeen}`
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600">
                <Phone size={20} />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600">
                <Video size={20} />
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600">
                <Info size={20} />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
            {messages.map(message => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {isTyping && (
              <div className="flex gap-3 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={selectedConversation.avatar}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 rounded-3xl rounded-bl-md bg-slate-200">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                      className="w-2 h-2 bg-slate-500 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-2 h-2 bg-slate-500 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-2 h-2 bg-slate-500 rounded-full"
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 bg-white border-t-2 border-slate-100">
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="text-slate-600 hover:text-blue-600"
              >
                <Paperclip size={20} />
              </Button>

              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 h-14 rounded-2xl border-2 font-medium"
              />

              <Button
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
                className="h-14 px-8 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black"
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={32} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">No conversation selected</h3>
            <p className="text-slate-600 font-bold">Choose a conversation to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
};
