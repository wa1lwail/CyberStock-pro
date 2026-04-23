import { useState } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import { Plus, Edit2, Trash2, Tags } from 'lucide-react';
import Modal from '../components/Modal';
import CategoryForm from '../components/CategoryForm';

export default function Categories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useInventoryStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const handleAdd = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingCategory) {
      updateCategory(editingCategory.id, data);
    } else {
      addCategory(data);
    }
    setIsModalOpen(false);
  };

  const getProductCount = (categoryId) => {
    return products.filter(p => p.categoryId === categoryId).length;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-['Orbitron'] text-white">Categories</h2>
          <p className="text-gray-400">Organize your inventory by types.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="cyber-button-secondary flex items-center gap-2 w-fit"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="glass-card p-6 border-white/10 hover:border-cyber-purple/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-lg bg-cyber-purple/10 text-cyber-purple">
                <Tags size={24} />
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => handleEdit(category)}
                  className="p-2 rounded-lg hover:bg-cyber-blue/20 text-cyber-blue transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => deleteCategory(category.id)}
                  className="p-2 rounded-lg hover:bg-cyber-pink/20 text-cyber-pink transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <h3 className="text-xl font-bold font-['Orbitron'] text-white mb-1">{category.name}</h3>
            <p className="text-cyber-purple font-medium">{getProductCount(category.id)} Products</p>
            
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <span className="text-xs text-gray-500 font-mono">ID: {category.id.slice(0, 8)}</span>
              <div className="w-24 h-1 bg-cyber-dark rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyber-purple shadow-[0_0_10px_rgba(188,19,254,0.5)]" 
                  style={{ width: `${Math.min((getProductCount(category.id) / 10) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
        {categories.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 italic">
            No categories found. Create one to get started.
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? 'Update Category' : 'Add New Category'}
      >
        <CategoryForm 
          onSubmit={handleSubmit}
          initialData={editingCategory}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
