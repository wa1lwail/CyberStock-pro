import { useInventoryStore } from '../store/useInventoryStore';
import StatCard from '../components/StatCard';
import { Package, Tags, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

export default function Dashboard() {
  const { products, categories } = useInventoryStore();

  const totalProducts = products.length;
  const totalCategories = categories.length;
  const lowStockProducts = products.filter(p => p.quantity < 10).length;
  const totalValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);

  // Mock data for stock evolution
  const chartData = [
    { name: 'Mon', stock: 400 },
    { name: 'Tue', stock: 300 },
    { name: 'Wed', stock: 600 },
    { name: 'Thu', stock: 800 },
    { name: 'Fri', stock: 500 },
    { name: 'Sat', stock: 900 },
    { name: 'Sun', stock: 1100 },
  ];

  // Pie chart data from real categories
  const pieData = categories.map(cat => ({
    name: cat.name,
    value: products.filter(p => p.categoryId === cat.id).length
  })).filter(d => d.value > 0);

  const COLORS = ['#00f2ff', '#bc13fe', '#ff00ff', '#00ffff', '#f3ec1a'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold font-['Orbitron'] text-white mb-2">System Overview</h2>
        <p className="text-gray-400">Welcome back, operative. Here's your inventory status.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Products" 
          value={totalProducts} 
          icon={Package} 
          trend={12}
          color="blue"
        />
        <StatCard 
          title="Categories" 
          value={totalCategories} 
          icon={Tags} 
          color="purple"
        />
        <StatCard 
          title="Low Stock" 
          value={lowStockProducts} 
          icon={AlertTriangle} 
          color="pink"
        />
        <StatCard 
          title="Inventory Value" 
          value={`$${totalValue.toLocaleString()}`} 
          icon={DollarSign} 
          trend={5}
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 border-white/10 h-[400px] flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} className="text-cyber-blue" />
            <h3 className="text-xl font-bold font-['Orbitron']">Stock Evolution</h3>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#00f2ff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="stock" 
                  stroke="#00f2ff" 
                  strokeWidth={3}
                  dot={{ r: 6, fill: '#00f2ff', strokeWidth: 2, stroke: '#0a0a0c' }}
                  activeDot={{ r: 8, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 border-white/10 h-[400px] flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Tags size={20} className="text-cyber-purple" />
            <h3 className="text-xl font-bold font-['Orbitron']">Category Distribution</h3>
          </div>
          <div className="flex-1 min-h-0">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 italic">
                No data available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
