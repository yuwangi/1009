import React, { useState } from 'react';
import { SendHorizontal } from 'lucide-react';

function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSend(text);
      setText('');
    }
  };

  const handleKeyDown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleSubmit(e);
      }
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-t from-white via-white to-transparent">
      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto flex items-end gap-2 p-2 bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 focus-within:ring-2 focus-within:ring-primary-100 transition-all duration-300">
        <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入您的问题..."
            className="w-full bg-transparent border-none px-6 py-3 focus:outline-none focus:ring-0 resize-none max-h-32 min-h-[52px] text-gray-700 placeholder-gray-400"
            rows={1}
            disabled={disabled}
        />
        <button
          type="submit"
          disabled={!text.trim() || disabled}
          className="mb-1 mr-1 p-3 rounded-full bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 active:scale-95 flex-shrink-0"
        >
          <SendHorizontal className="w-5 h-5" />
        </button>
      </form>
      <div className="text-center mt-2">
          <p className="text-xs text-gray-400">AI 可能会产生错误信息，请核对重要事实。</p>
      </div>
    </div>
  );
}

export default MessageInput;
