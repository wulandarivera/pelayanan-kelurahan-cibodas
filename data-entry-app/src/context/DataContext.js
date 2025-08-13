import React, { createContext, useState, useEffect, useContext } from 'react';
import { spreadsheetService } from '../services/spreadsheet';

const DataContext = createContext();

export const useData = () => {
  return useContext(DataContext);
};

export const DataProvider = ({ children }) => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        await spreadsheetService.initFile();
        const data = await spreadsheetService.readData();
        setEntries(data);
      } catch (error) {
        console.error("Failed to load data:", error);
        // Here you could use Neutralino's os.showMessageBox to alert the user
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const addEntry = async (newEntry) => {
    const entryWithId = { ...newEntry, id: new Date().getTime() };
    const updatedEntries = [...entries, entryWithId];
    setEntries(updatedEntries);
    await spreadsheetService.writeData(updatedEntries);
  };

  const updateEntry = async (updatedEntry) => {
    const updatedEntries = entries.map((entry) =>
      entry.id === updatedEntry.id ? updatedEntry : entry
    );
    setEntries(updatedEntries);
    await spreadsheetService.writeData(updatedEntries);
  };

  const deleteEntry = async (id) => {
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);
    await spreadsheetService.writeData(updatedEntries);
  };

  const value = {
    entries,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
