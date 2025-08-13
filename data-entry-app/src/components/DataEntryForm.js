import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

const CATEGORIES = ["Food", "Transport", "Utilities", "Entertainment", "Other"];

const DataEntryForm = ({ entryToEdit, setEntryToEdit }) => {
  const { addEntry, updateEntry } = useData();
  const [formData, setFormData] = useState({
    date: '',
    description: '',
    category: CATEGORIES[0],
    amount: '',
    type: 'Expense',
  });
  const [error, setError] = useState('');

  const isEditMode = !!entryToEdit;

  useEffect(() => {
    if (entryToEdit) {
      setFormData({
        date: entryToEdit.date,
        description: entryToEdit.description,
        category: entryToEdit.category,
        amount: entryToEdit.amount,
        type: entryToEdit.type,
      });
    } else {
      // Reset form when not in edit mode
      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        category: CATEGORIES[0],
        amount: '',
        type: 'Expense',
      });
    }
  }, [entryToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.date || !formData.description || !formData.amount) {
      setError('Date, Description, and Amount are required.');
      return;
    }
    if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      setError('Amount must be a positive number.');
      return;
    }

    const entryData = { ...formData, amount: parseFloat(formData.amount) };

    if (isEditMode) {
      await updateEntry({ ...entryToEdit, ...entryData });
    } else {
      await addEntry(entryData);
    }

    handleCancelEdit();
  };

  const handleCancelEdit = () => {
    setEntryToEdit(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      description: '',
      category: CATEGORIES[0],
      amount: '',
      type: 'Expense',
    });
    setError('');
  };

  return (
    <div className="p-6 border rounded-lg bg-white shadow-md">
      <h3 className="text-xl font-semibold mb-4">{isEditMode ? 'Edit Entry' : 'Add New Entry'}</h3>
      <form onSubmit={handleSubmit}>
        {error && <div className="p-3 mb-4 bg-red-100 text-red-700 rounded">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>
          <div className="form-group">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input type="text" id="description" name="description" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded" placeholder="e.g., Coffee" />
          </div>
          <div className="form-group">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select id="category" name="category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded">
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
            <input type="number" id="amount" name="amount" value={formData.amount} onChange={handleChange} className="w-full p-2 border rounded" placeholder="e.g., 3.50" step="0.01" />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <div className="flex items-center gap-4">
            <label><input type="radio" name="type" value="Income" checked={formData.type === 'Income'} onChange={handleChange} className="mr-1" /> Income</label>
            <label><input type="radio" name="type" value="Expense" checked={formData.type === 'Expense'} onChange={handleChange} className="mr-1" /> Expense</label>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          {isEditMode && (
            <button type="button" onClick={handleCancelEdit} className="py-2 px-4 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">
              Cancel
            </button>
          )}
          <button type="submit" className="py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700">
            {isEditMode ? 'Update Entry' : 'Add Entry'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DataEntryForm;
