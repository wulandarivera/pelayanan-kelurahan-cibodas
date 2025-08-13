import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useNeutralino } from '../context/NeutralinoContext';

const DataTable = ({ onEdit }) => {
  const { entries, loading, deleteEntry } = useData();
  const { os } = useNeutralino();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'descending' });

  const filteredEntries = useMemo(() => {
    return entries.filter(entry =>
      Object.values(entry).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [entries, searchTerm]);

  const sortedEntries = useMemo(() => {
    let sortableItems = [...filteredEntries];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredEntries, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = async (id, description) => {
    try {
        const confirm = await os.showMessageBox(
            'Confirm Delete',
            `Are you sure you want to delete the entry: "${description}"?`,
            'YES_NO',
            'QUESTION'
        );

        if(confirm === 'YES') {
            await deleteEntry(id);
        }
    } catch (err) {
        // Handle error if Neutralino API fails
        console.error("Could not show confirmation dialog", err);
        // Fallback for web environment or if API fails
        if(window.confirm(`Are you sure you want to delete the entry: "${description}"?`)) {
            await deleteEntry(id);
        }
    }
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return '↕';
    return sortConfig.direction === 'ascending' ? '↑' : '↓';
  };

  if (loading) {
    return <div className="text-center p-6">Loading data...</div>;
  }

  return (
    <div className="p-6 border rounded-lg bg-white shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Entries</h3>
        <input
          type="text"
          placeholder="Search..."
          className="p-2 border rounded w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th onClick={() => requestSort('date')} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">Date {getSortIndicator('date')}</th>
              <th onClick={() => requestSort('description')} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">Description {getSortIndicator('description')}</th>
              <th onClick={() => requestSort('category')} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">Category {getSortIndicator('category')}</th>
              <th onClick={() => requestSort('amount')} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">Amount {getSortIndicator('amount')}</th>
              <th onClick={() => requestSort('type')} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">Type {getSortIndicator('type')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedEntries.length > 0 ? (
              sortedEntries.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{entry.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{entry.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{entry.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">{entry.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${entry.type === 'Income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => onEdit(entry)} className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                    <button onClick={() => handleDelete(entry.id, entry.description)} className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No entries found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
