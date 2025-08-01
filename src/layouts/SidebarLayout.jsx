import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import './SidebarLayout.css'; // Create this for styling

const SidebarLayout = () => {
  return (
    <div className="layout-container">
      <aside className="sidebar">
        <Navbar />
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default SidebarLayout;
