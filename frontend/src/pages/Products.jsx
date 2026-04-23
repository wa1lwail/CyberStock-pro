import { useEffect, useState } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';
import Modal from '../components/Modal';

export default function Products() {
  const { products, categories, fetchProducts, fetchCategories, addProduct, updateProduct, deleteProduct } = useInventoryStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', quantity: '', category_id: '' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingProduct) {
      await updateProduct(editingProduct.id, formData);
    } else {
      await addProduct(formData);
    }
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', quantity: '', category_id: '' });
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">STOCK ASSETS</h2>
        <button onClick={() => setIsModalOpen(true)} className="cyber-btn-blue flex items-center gap-2">
          <Plus size={18} /> Add Asset
        </button>
      </div>

      <div className="glass-card p-4 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-500" size={18} />
          <input 
            type="text" placeholder="Scan assets..." className="cyber-input w-full pl-10" 
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Quantity</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-bold">{product.name}</td>
                <td className="px-6 py-4 text-cyber-purple">{product.category?.name}</td>
                <td className="px-6 py-4 text-cyber-blue">${product.price}</td>
                <td className="px-6 py-4">{product.quantity}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => { setEditingProduct(product); setFormData(product); setIsModalOpen(true); }}
                      className="p-2 text-cyber-blue hover:bg-cyber-blue/10 rounded"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => deleteProduct(product.id)} className="p-2 text-cyber-pink hover:bg-cyber-pink/10 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingProduct ? 'Update Asset' : 'New Asset'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Asset Name</label>
            <input 
              required className="cyber-input w-full" value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Price</label>
              <input 
                type="number" step="0.01" required className="cyber-input w-full" value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Quantity</label>
              <input 
                type="number" required className="cyber-input w-full" value={formData.quantity} 
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <select 
              required className="cyber-input w-full" value={formData.category_id} 
              onChange={(e) => setFormData({...formData, category_id: e.target.value})}
            >
              <option value="">Select Category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button type="submit" className="cyber-btn-blue w-full mt-4">
            {editingProduct ? 'SAVE CHANGES' : 'DEPLOY ASSET'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
