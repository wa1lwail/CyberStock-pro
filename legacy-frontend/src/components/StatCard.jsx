import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function StatCard({ title, value, icon: Icon, trend, color = 'blue' }) {
  const colorClasses = {
    blue: 'text-cyber-blue border-cyber-blue/30 shadow-[0_0_15px_rgba(0,242,255,0.1)]',
    purple: 'text-cyber-purple border-cyber-purple/30 shadow-[0_0_15px_rgba(188,19,254,0.1)]',
    pink: 'text-cyber-pink border-cyber-pink/30 shadow-[0_0_15px_rgba(255,0,255,0.1)]',
    yellow: 'text-cyber-yellow border-cyber-yellow/30 shadow-[0_0_15px_rgba(243,236,26,0.1)]',
  };

  const bgClasses = {
    blue: 'bg-cyber-blue/10',
    purple: 'bg-cyber-purple/10',
    pink: 'bg-cyber-pink/10',
    yellow: 'bg-cyber-yellow/10',
  };

  return (
    <div className={twMerge(
      clsx(
        "glass-card p-6 border transition-all duration-300 hover:scale-[1.02]",
        colorClasses[color]
      )
    )}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-widest">{title}</p>
          <h3 className="text-3xl font-bold font-['Orbitron']">{value}</h3>
          {trend && (
            <p className={clsx(
              "text-xs mt-2 font-medium",
              trend > 0 ? "text-green-400" : "text-cyber-pink"
            )}>
              {trend > 0 ? '+' : ''}{trend}% from last month
            </p>
          )}
        </div>
        <div className={clsx("p-3 rounded-lg", bgClasses[color])}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
