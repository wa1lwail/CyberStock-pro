import { Search, Bell, User, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);

  return (
    <header className="h-16 bg-cyber-darker/50 backdrop-blur-md border-b border-white/10 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="relative w-96 hidden lg:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="Search inventory..." 
          className="cyber-input w-full pl-10 h-10"
        />
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-cyber-pink rounded-full shadow-[0_0_5px_theme('colors.cyber.pink')]"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white">Admin User</p>
            <p className="text-xs text-cyber-blue">Super Admin</p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-cyber-blue p-0.5 shadow-neon-blue">
            <div className="w-full h-full rounded-full bg-cyber-dark flex items-center justify-center overflow-hidden">
              <User size={20} className="text-cyber-blue" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
