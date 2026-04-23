import { useEffect } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import StatCard from '../components/StatCard';
import { Package, Tags, AlertTriangle, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
  const { products, categories, fetchProducts, fetchCategories } = useInventoryStore();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const totalValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
  const lowStock = products.filter(p => p.quantity < 10).length;

  const pieData = categories.map(cat => ({
    name: cat.name,
    value: products.filter(p => p.category_id === cat.id).length
  })).filter(d => d.value > 0);

  const COLORS = ['#00f2ff', '#bc13fe', '#ff00ff', '#f3ec1a'];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">SYSTEM DASHBOARD</h2>
        <p className="text-gray-400">Inventory metrics and status reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Products" value={products.length} icon={Package} color="blue" />
        <StatCard title="Categories" value={categories.length} icon={Tags} color="purple" />
        <StatCard title="Low Stock" value={lowStock} icon={AlertTriangle} color="pink" />
        <StatCard title="Total Value" value={`$${totalValue.toLocaleString()}`} icon={DollarSign} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 h-[400px] flex flex-col">
          <h3 className="text-xl font-bold mb-6">CATEGORY DISTRIBUTION</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1a1a24', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-6 h-[400px] flex flex-col">
          <h3 className="text-xl font-bold mb-6">STOCK TRENDS</h3>
          <div className="flex-1 flex items-center justify-center text-gray-500 italic">
            Telemetry data syncing...
          </div>
        </div>
      </div>
    </div>
  );
}
