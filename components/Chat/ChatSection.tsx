
import React, { useState, useRef, useEffect } from 'react';
import { User, Message, ChatRoom } from '../../types';
import { 
  Search, 
  MoreVertical, 
  Mic, 
  Camera, 
  Video, 
  Phone, 
  Send, 
  Paperclip, 
  Smile, 
  Check, 
  CheckCheck,
  ArrowLeft,
  X,
  // Added missing MessageCircle icon import
  MessageCircle
} from 'lucide-react';

interface ChatSectionProps {
  user: User;
}

const INITIAL_CHATS: ChatRoom[] = [
  { id: '1', name: 'Adamawa State Forum', lastMessage: 'The governor will visit Demsa tomorrow.', avatar: 'https://picsum.photos/seed/ad/100', isGroup: true },
  { id: '2', name: `${'YOLA NORTH'} Youth League`, lastMessage: 'Meeting at 4pm today.', avatar: 'https://picsum.photos/seed/yola/100', isGroup: true },
  { id: '3', name: 'Alhaji Musa Bello', lastMessage: 'Thank you for your support!', avatar: 'https://picsum.photos/seed/musa/100', isGroup: false },
  { id: '4', name: 'Foundation Support', lastMessage: 'Your inquiry has been logged.', avatar: 'https://picsum.photos/seed/support/100', isGroup: false },
];

const ChatSection: React.FC<ChatSectionProps> = ({ user }) => {
  const [selectedChat, setSelectedChat] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      text: inputText,
      timestamp: new Date(),
      type: 'text'
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const startVideoCall = async () => {
    setShowVideoCall(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera", err);
    }
  };

  const endVideoCall = () => {
    setShowVideoCall(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  return (
    <div className="flex h-full bg-white overflow-hidden">
      {/* Sidebar - Chat List */}
      <div className={`${selectedChat ? 'hidden md:flex' : 'flex'} w-full md:w-80 lg:w-96 flex-col border-r border-slate-200 h-full`}>
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800">Messages</h2>
            <MoreVertical className="w-5 h-5 text-slate-500 cursor-pointer" />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {INITIAL_CHATS.map((chat) => (
            <div 
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`flex items-center gap-3 p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${selectedChat?.id === chat.id ? 'bg-blue-50' : ''}`}
            >
              <img src={chat.avatar} className="w-12 h-12 rounded-full object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 truncate">{chat.name}</h4>
                  <span className="text-[10px] text-slate-400">12:45 PM</span>
                </div>
                <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`${selectedChat ? 'flex' : 'hidden md:flex'} flex-1 flex-col h-full relative`}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <header className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedChat(null)} className="md:hidden p-1 text-slate-500 hover:text-blue-600 transition-colors">
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <img src={selectedChat.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{selectedChat.name}</h3>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-500">
                <Video className="w-5 h-5 cursor-pointer hover:text-blue-600" onClick={startVideoCall} />
                <Phone className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                <MoreVertical className="w-5 h-5 cursor-pointer" />
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat">
              <div className="space-y-4">
                <div className="flex justify-center">
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Today</span>
                </div>
                
                {/* Simulated Incoming Message */}
                <div className="flex items-start gap-2 max-w-[85%]">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-800">
                    <p className="text-sm">Assalamu Alaikum! Welcome to the {selectedChat.name}. We are discussing the upcoming development goals for {user.lga}.</p>
                    <div className="flex justify-end gap-1 mt-1">
                      <span className="text-[9px] text-slate-400">10:30 AM</span>
                    </div>
                  </div>
                </div>

                {/* User Messages */}
                {messages.map((msg) => (
                  <div key={msg.id} className="flex justify-end">
                    <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none shadow-sm text-white max-w-[85%]">
                      <p className="text-sm">{msg.text}</p>
                      <div className="flex justify-end items-center gap-1 mt-1">
                        <span className="text-[9px] text-blue-200">
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <CheckCheck className="w-3 h-3 text-blue-200" />
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            </div>

            {/* Input Area */}
            <footer className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
              <Smile className="w-6 h-6 text-slate-400 cursor-pointer hover:text-yellow-500" />
              <Paperclip className="w-6 h-6 text-slate-400 cursor-pointer hover:text-blue-500" />
              <div className="flex-1 bg-white rounded-full px-4 py-2 border border-slate-200 flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="flex-1 text-sm bg-transparent outline-none text-slate-800"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Camera className="w-5 h-5 text-slate-400 cursor-pointer hover:text-blue-500" />
              </div>
              {inputText.trim() ? (
                <button 
                  onClick={handleSendMessage}
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              ) : (
                <button 
                  onMouseDown={() => setIsRecording(true)}
                  onMouseUp={() => setIsRecording(false)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${isRecording ? 'bg-red-500 scale-125' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                  <Mic className="w-5 h-5" />
                </button>
              )}
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Active Supporters Community</h3>
            <p className="max-w-xs text-sm">Select a chat to start connecting with your fellow supporters across Adamawa State.</p>
          </div>
        )}

        {/* Video Call Overlay */}
        {showVideoCall && (
          <div className="absolute inset-0 bg-slate-900 z-50 flex flex-col">
            <div className="flex-1 relative">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 text-white bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="font-bold">{selectedChat?.name}</p>
                <p className="text-xs text-emerald-400">Calling...</p>
              </div>
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6">
                <button className="w-14 h-14 bg-slate-700/80 rounded-full flex items-center justify-center text-white backdrop-blur-md hover:bg-slate-600">
                  <Mic className="w-6 h-6" />
                </button>
                <button 
                  onClick={endVideoCall}
                  className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-red-600 transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
                <button className="w-14 h-14 bg-slate-700/80 rounded-full flex items-center justify-center text-white backdrop-blur-md hover:bg-slate-600">
                  <Camera className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSection;
