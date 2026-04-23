import { useState, useEffect } from 'react';

export default function CategoryForm({ onSubmit, initialData, onCancel }) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">Category Name</label>
        <input
          type="text"
          required
          className="cyber-input w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Fresh Produce"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg border border-white/10 text-gray-400 hover:bg-white/5 transition-all"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 cyber-button-secondary"
        >
          {initialData ? 'Update Category' : 'Add Category'}
        </button>
      </div>
    </form>
  );
}
