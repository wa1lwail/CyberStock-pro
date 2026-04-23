import { User, Bell } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Navbar() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-16 border-b border-white/10 px-8 flex items-center justify-between bg-cyber-darker/50 backdrop-blur-md">
      <div className="text-gray-400 text-sm italic">System status: <span className="text-green-400">Operational</span></div>
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-pink rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-bold text-white">{user?.name || 'Operative'}</p>
            <p className="text-xs text-cyber-blue">Level 1 Access</p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-cyber-blue p-0.5 shadow-neon-blue bg-cyber-dark flex items-center justify-center">
            <User size={20} className="text-cyber-blue" />
          </div>
        </div>
      </div>
    </header>
  );
}
