import React, { useState, useEffect } from 'react';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import Modal from './components/ui/Modal'; // Import custom Modal
import { getHistory, sendMessage, clearHistory } from './api/client';
import { MessageSquare, Trash2, Cpu } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const history = await getHistory();
      setMessages(history);
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const handleSend = async (text) => {
    if (!text.trim()) return;

    const tempMessage = {
      id: Date.now(),
      role: 'user',
      content: text,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempMessage]);
    setLoading(true);

    try {
      const data = await sendMessage(text);
      setMessages(data.history || [...messages, tempMessage, { 
          role: 'assistant', 
          content: data.response,
          created_at: new Date().toISOString() 
      }]); 
    } catch (error) {
      console.error('Failed to send message:', error);
       setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: "抱歉，由于网络或API问题，我无法回复。请重试。",
          created_at: new Date().toISOString() 
      }]);
    } finally {
      setLoading(false);
    }
  };

  // Replace native confirm with Modal logic
  const confirmClear = () => {
      setIsModalOpen(true);
  }

  const handleClearConfirm = async () => {
      try {
          await clearHistory();
          setMessages([]);
      } catch (error) {
          console.error("Failed to clear", error);
      }
  }

  return (
    <div className="flex flex-col h-screen bg-[#f8fafc] overflow-hidden font-sans text-gray-900">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary-50 to-transparent pointer-events-none z-0" />
      
      {/* Header */}
      <header className="relative z-10 glass mx-4 mt-4 rounded-2xl flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
                <Cpu className="w-6 h-6" />
            </div>
            <div>
                <h1 className="text-lg font-bold text-gray-800 tracking-tight">AI 智能助手</h1>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    Deepseek 模型运行中
                </p>
            </div>
        </div>
        
        <button 
            onClick={confirmClear}
            className="group p-2.5 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all duration-300"
            title="清空会话"
        >
            <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>
      </header>

      {/* Main Chat Area */}
      <main className="relative z-0 flex-1 flex flex-col max-w-5xl mx-auto w-full overflow-hidden">
        <ChatWindow messages={messages} loading={loading} />
        <MessageInput onSend={handleSend} disabled={loading} />
      </main>

      {/* Custom Modal */}
      <Modal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="清空聊天记录"
          message="确定要删除所有对话历史吗？此操作无法撤销。"
          type="danger"
          confirmText="确认清空"
          onConfirm={handleClearConfirm}
      />

    </div>
  );
}

export default App;
