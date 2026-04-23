import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-cyber-black/80 backdrop-blur-sm" 
        onClick={onClose}
      ></div>
      <div className="glass-card relative w-full max-w-md border-cyber-blue/30 shadow-[0_0_30px_rgba(0,242,255,0.1)]">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="text-xl font-bold font-['Orbitron'] text-cyber-blue">{title}</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
