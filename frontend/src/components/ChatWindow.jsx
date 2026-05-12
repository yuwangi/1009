import React, { useEffect, useRef } from 'react';
import { Bot, User, Sparkles } from 'lucide-react';
import clsx from 'clsx';

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (messages.length === 0) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in-up">
            <div className="w-24 h-24 bg-gradient-to-tr from-primary-100 to-indigo-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <Sparkles className="w-12 h-12 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">欢迎使用 AI 助手</h2>
            <p className="text-gray-500 max-w-md">
                我可以协助您完成各种任务。请在下方输入框告诉我您需要什么帮助。
            </p>
        </div>
      )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
      {messages.map((msg, idx) => {
        const isUser = msg.role === 'user';
        return (
          <div 
            key={idx} 
            className={clsx(
              "flex gap-4 w-full max-w-3xl group animate-fade-in-up", 
              isUser ? "ml-auto flex-row-reverse" : ""
            )}
          >
            {/* Avatar */}
            <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg ring-2 ring-white",
                isUser ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white" : "bg-gradient-to-br from-emerald-400 to-teal-500 text-white"
            )}>
                {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            {/* Bubble */}
            <div className={clsx(
                "px-6 py-3.5 rounded-2xl shadow-sm text-[15px] leading-relaxed break-words max-w-[85%] transition-all duration-300",
                isUser 
                    ? "bg-gradient-to-br from-indigo-600 to-primary-600 text-white rounded-tr-none shadow-primary-500/20" 
                    : "bg-white text-gray-700 border border-gray-100 rounded-tl-none shadow-gray-200/50"
            )}>
                {msg.content}
            </div>
          </div>
        );
      })}

      {loading && (
        <div className="flex gap-4 w-full max-w-3xl animate-pulse">
           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-lg ring-2 ring-white">
                <Bot className="w-5 h-5" />
            </div>
            <div className="px-6 py-4 bg-white rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5 border border-gray-100">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-150"></span>
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-300"></span>
            </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;
