import React, { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { NeutralinoProvider } from './context/NeutralinoContext';
import Layout from './components/Layout';
import DataEntryForm from './components/DataEntryForm';
import DataTable from './components/DataTable';

function AppContent() {
  const [entryToEdit, setEntryToEdit] = useState(null);

  return (
    <Layout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Manage your income and expenses.</p>
      </header>
      <main>
        <DataEntryForm entryToEdit={entryToEdit} setEntryToEdit={setEntryToEdit} />
        <DataTable onEdit={setEntryToEdit} />
      </main>
    </Layout>
  );
}

function App() {
  return (
    <NeutralinoProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </NeutralinoProvider>
  );
}

export default App;
