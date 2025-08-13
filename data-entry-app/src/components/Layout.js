import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6 bg-gray-100 h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
