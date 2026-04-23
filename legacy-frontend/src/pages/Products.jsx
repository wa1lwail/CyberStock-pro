import { useState } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';
import Modal from '../components/Modal';
import ProductForm from '../components/ProductForm';

export default function Products() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useInventoryStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setIsModalOpen(false);
  };

  const getCategoryName = (id) => {
    return categories.find(c => c.id === id)?.name || 'Uncategorized';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-['Orbitron'] text-white">Stock Assets</h2>
          <p className="text-gray-400">Manage and track your inventory units.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="cyber-button-primary flex items-center gap-2 w-fit"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="glass-card border-white/10 p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="cyber-input w-full pl-10 h-11"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative w-full md:w-64">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <select 
            className="cyber-input w-full pl-10 h-11 appearance-none"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="glass-card border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400">Product</th>
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400">Category</th>
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400">Price</th>
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400">Stock</th>
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400">Status</th>
              <th className="px-6 py-4 font-['Orbitron'] text-xs uppercase tracking-wider text-gray-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-bold text-white">{product.name}</div>
                  <div className="text-xs text-gray-500 font-mono">ID: {product.id.slice(0, 8)}</div>
                </td>
                <td className="px-6 py-4 text-gray-300">{getCategoryName(product.categoryId)}</td>
                <td className="px-6 py-4 text-cyber-blue font-bold">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-300">{product.quantity}</td>
                <td className="px-6 py-4">
                  {product.quantity < 10 ? (
                    <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/30 shadow-[0_0_10px_rgba(255,0,255,0.1)]">
                      LOW STOCK
                    </span>
                  ) : (
                    <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                      OPTIMAL
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEdit(product)}
                      className="p-2 rounded-lg hover:bg-cyber-blue/20 text-cyber-blue transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 rounded-lg hover:bg-cyber-pink/20 text-cyber-pink transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500 italic">
                  No products found in the database.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Update Product' : 'Add New Product'}
      >
        <ProductForm 
          onSubmit={handleSubmit}
          initialData={editingProduct}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
