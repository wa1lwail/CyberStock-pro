import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Sidebar() {
  const logout = useAuthStore((state) => state.logout);

  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/products', icon: Package, label: 'Products' },
    { to: '/categories', icon: Tags, label: 'Categories' },
  ];

  return (
    <aside className="w-64 bg-cyber-darker border-r border-white/10 flex flex-col hidden md:flex">
      <div className="p-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
          CYBERSTOCK
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-lg transition-all
              ${isActive ? 'bg-cyber-blue/10 text-cyber-blue shadow-neon-blue border border-cyber-blue/50' : 'text-gray-400 hover:text-white hover:bg-white/5'}
            `}
          >
            <link.icon size={20} />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-cyber-pink hover:bg-cyber-pink/5 rounded-lg transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
