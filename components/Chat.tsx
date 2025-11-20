import React, { useState, useEffect, useRef } from 'react';
import { db, uploadFile, ref, onValue, push, update } from '../services/firebase';
import { Message, UserRole } from '../types';
import { Send, Mic, Paperclip, Lock, Unlock, Video, StopCircle } from 'lucide-react';

interface ChatProps {
  teacherId: string;
  currentUserId: string;
  currentUserName: string;
  role: UserRole;
}

const Chat: React.FC<ChatProps> = ({ teacherId, currentUserId, currentUserName, role }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Listen to Messages
  useEffect(() => {
    const messagesRef = ref(db, `chats/${teacherId}/messages`);
    const unsubscribe = onValue(messagesRef, (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        const parsedMessages = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => a.timestamp - b.timestamp);
        setMessages(parsedMessages);
      } else {
        setMessages([]);
      }
    });

    // Listen to Lock Status
    const lockRef = ref(db, `teachers/${teacherId}/chatLocked`);
    const lockUnsub = onValue(lockRef, (snapshot: any) => {
      setIsLocked(!!snapshot.val());
    });

    return () => {
      unsubscribe();
      lockUnsub();
    };
  }, [teacherId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (type: Message['type'] = 'text', content: string = '', file?: File) => {
    if (isLocked && role === UserRole.STUDENT) return;

    let mediaUrl = '';
    if (file) {
      setUploading(true);
      try {
        mediaUrl = await uploadFile(file, `chat/${teacherId}/${Date.now()}_${file.name}`);
      } catch (e) {
        console.error(e);
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    const newMessage: any = {
      senderId: currentUserId,
      senderName: currentUserName,
      type,
      timestamp: Date.now(),
      isAdmin: role === UserRole.TEACHER
    };

    if (type === 'text' && content) newMessage.text = content;
    if (mediaUrl) newMessage.mediaUrl = mediaUrl;

    try {
      await push(ref(db, `chats/${teacherId}/messages`), newMessage);
      setInputText('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const type = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'file';
      sendMessage(type, '', file);
    }
  };

  const startRecording = async () => {
    if (isLocked && role === UserRole.STUDENT) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const file = new File([audioBlob], "voice_message.webm", { type: 'audio/webm' });
        await sendMessage('audio', '', file);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("لا يمكن الوصول للميكروفون");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleLock = async () => {
    if (role !== UserRole.TEACHER) return;
    await update(ref(db, `teachers/${teacherId}`), { chatLocked: !isLocked });
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative">
      {/* Header */}
      <div className="bg-white p-4 border-b flex justify-between items-center shadow-sm z-10">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                {isLocked ? <Lock size={20}/> : <Unlock size={20}/>}
            </div>
            <div>
                <h2 className="font-bold text-gray-800">غرفة المناقشة</h2>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                    {isLocked ? <span className="text-red-500">المحادثة مغلقة مؤقتاً</span> : <span className="text-green-500">متاح للكتابة الآن</span>}
                </p>
            </div>
        </div>
        {role === UserRole.TEACHER && (
          <button 
            onClick={toggleLock}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${isLocked ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {isLocked ? 'فتح المحادثة' : 'إغلاق المحادثة'}
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f0f2f5]">
        {messages.map((msg) => {
          const isMe = msg.senderId === currentUserId;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[65%] relative group ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                 {!isMe && (
                     <span className="text-[10px] font-bold text-gray-500 mb-1 mr-2 flex items-center gap-1">
                        {msg.senderName} {msg.isAdmin && <span className="bg-indigo-100 text-indigo-700 px-1 rounded text-[9px]">معلم</span>}
                     </span>
                 )}
                 
                 <div className={`p-3 md:p-4 shadow-sm ${
                    isMe 
                    ? 'bg-indigo-600 text-white rounded-2xl rounded-tl-none' 
                    : 'bg-white text-gray-800 rounded-2xl rounded-tr-none'
                 }`}>
                    {msg.type === 'text' && <p className="text-sm md:text-base leading-relaxed break-words">{msg.text}</p>}
                    
                    {msg.type === 'image' && (
                        <div className="rounded-xl overflow-hidden mb-1">
                            <img src={msg.mediaUrl} alt="img" className="max-h-60 w-full object-cover cursor-pointer" onClick={() => window.open(msg.mediaUrl)} />
                        </div>
                    )}
                    
                    {msg.type === 'audio' && (
                        <div className="flex items-center gap-2 min-w-[200px]">
                             <div className={`p-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-gray-100'}`}>
                                <Mic size={16}/>
                             </div>
                             <audio controls src={msg.mediaUrl} className="h-8 w-full max-w-[200px]" />
                        </div>
                    )}

                    {msg.type === 'file' && (
                        <a href={msg.mediaUrl} target="_blank" className={`flex items-center gap-3 p-3 rounded-xl ${isMe ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-50 hover:bg-gray-100'} transition`}>
                            <Paperclip size={20}/>
                            <span className="underline decoration-dotted text-sm">تحميل المرفق</span>
                        </a>
                    )}

                    <span className={`text-[10px] block text-right mt-1 ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString('ar-EG', {hour: '2-digit', minute:'2-digit'})}
                    </span>
                 </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t">
         {isLocked && role === UserRole.STUDENT ? (
             <div className="flex flex-col items-center justify-center py-4 text-gray-400 gap-2 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                 <Lock size={24}/>
                 <span className="font-bold text-sm">قام المعلم بإيقاف المحادثة مؤقتاً</span>
             </div>
         ) : (
            <div className="flex items-end gap-2">
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                
                <div className="flex gap-1 bg-gray-50 p-1 rounded-full border border-gray-200">
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:bg-white hover:text-indigo-600 rounded-full transition hover:shadow-sm" disabled={uploading}>
                        <Paperclip size={20} />
                    </button>
                    <button 
                        onMouseDown={startRecording} onMouseUp={stopRecording}
                        onTouchStart={startRecording} onTouchEnd={stopRecording}
                        className={`p-2 rounded-full transition-all duration-300 ${isRecording ? 'bg-red-500 text-white scale-110 shadow-lg shadow-red-200' : 'text-gray-500 hover:bg-white hover:text-red-500 hover:shadow-sm'}`}
                        disabled={uploading}
                    >
                        {isRecording ? <StopCircle size={20} /> : <Mic size={20} />}
                    </button>
                </div>

                <div className="flex-1 relative">
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage('text', inputText); }}}
                        placeholder="اكتب رسالتك هنا..."
                        className="w-full bg-gray-50 border-gray-200 rounded-[1.5rem] px-5 py-3 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition resize-none max-h-32 min-h-[50px] outline-none"
                        rows={1}
                    />
                </div>

                <button 
                    onClick={() => inputText.trim() && sendMessage('text', inputText)}
                    className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none transform active:scale-90"
                    disabled={!inputText.trim() && !uploading}
                >
                    {uploading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Send size={20} className="ml-0.5 mt-0.5" />}
                </button>
            </div>
         )}
      </div>
    </div>
  );
};

export default Chat;