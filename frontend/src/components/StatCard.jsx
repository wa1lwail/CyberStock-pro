export default function StatCard({ title, value, icon: Icon, color = 'blue' }) {
  const colors = {
    blue: 'text-cyber-blue border-cyber-blue/30 shadow-[0_0_15px_rgba(0,242,255,0.1)]',
    purple: 'text-cyber-purple border-cyber-purple/30 shadow-[0_0_15px_rgba(188,19,254,0.1)]',
    pink: 'text-cyber-pink border-cyber-pink/30 shadow-[0_0_15px_rgba(255,0,255,0.1)]',
  };

  return (
    <div className={`glass-card p-6 border transition-all hover:scale-105 ${colors[color]}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">{title}</p>
          <h3 className="text-3xl font-bold font-['Orbitron']">{value}</h3>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
