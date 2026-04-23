import { useEffect, useState } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

export default function Categories() {
  const { categories, fetchCategories, addCategory, updateCategory, deleteCategory } = useInventoryStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [name, setName] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingCategory) {
      await updateCategory(editingCategory.id, name);
    } else {
      await addCategory(name);
    }
    setIsModalOpen(false);
    setEditingCategory(null);
    setName('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">CATEGORIES</h2>
        <button onClick={() => setIsModalOpen(true)} className="cyber-btn-purple flex items-center gap-2">
          <Plus size={18} /> New Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="glass-card p-6 border-cyber-purple/30 group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-white">{category.name}</h3>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => { setEditingCategory(category); setName(category.name); setIsModalOpen(true); }}
                  className="p-1 text-cyber-blue hover:bg-cyber-blue/10 rounded"
                >
                  <Edit2 size={16} />
                </button>
                <button onClick={() => deleteCategory(category.id)} className="p-1 text-cyber-pink hover:bg-cyber-pink/10 rounded">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="text-cyber-purple text-sm font-medium">{category.products_count || 0} Products registered</p>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingCategory ? 'Update Category' : 'New Category'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category Name</label>
            <input 
              required className="cyber-input w-full" value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Neural Components"
            />
          </div>
          <button type="submit" className="cyber-btn-purple w-full mt-4">
            {editingCategory ? 'UPDATE CLASSIFICATION' : 'REGISTER CATEGORY'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
