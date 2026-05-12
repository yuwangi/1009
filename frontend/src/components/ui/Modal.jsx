import React from 'react';
import { X, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import clsx from 'clsx';

function Modal({ isOpen, onClose, title, message, type = 'confirm', onConfirm, confirmText = '确定', cancelText = '取消' }) {
  if (!isOpen) return null;

  const icons = {
    confirm: <HelpCircle className="w-6 h-6 text-primary-600" />,
    danger: <AlertTriangle className="w-6 h-6 text-red-500" />,
    success: <CheckCircle2 className="w-6 h-6 text-emerald-500" />
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all scale-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-3">
             <div className={clsx("p-2 rounded-full bg-white shadow-sm", {
                 'text-primary-600': type === 'confirm',
                 'text-red-600': type === 'danger',
                 'text-emerald-600': type === 'success'
             })}>
                 {icons[type] || icons.confirm}
             </div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-gray-600 leading-relaxed">{message}</p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {cancelText}
          </button>
          
          <button 
            onClick={() => {
                if (onConfirm) onConfirm();
                onClose();
            }}
            className={clsx(
                "px-4 py-2 text-sm font-medium text-white rounded-lg shadow-md transition-all transform active:scale-95",
                type === 'danger' ? "bg-red-500 hover:bg-red-600 hover:shadow-red-500/30" : "bg-primary-600 hover:bg-primary-700 hover:shadow-primary-600/30"
            )}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
