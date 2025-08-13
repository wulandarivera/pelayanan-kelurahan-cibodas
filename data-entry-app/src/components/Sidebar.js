import React from 'react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">Menu</h2>
      <nav>
        <ul>
          <li className="mb-2">
            <a href="#" className="block p-2 rounded bg-gray-700">Dashboard</a>
          </li>
          {/* Add more navigation items here if needed */}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
