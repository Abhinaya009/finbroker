/**
 * DashboardLayout Component
 * Main layout wrapper for authenticated dashboard pages
 */

import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import PageTransition from '../animations/PageTransition';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header toggleSidebar={toggleSidebar} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <PageTransition>
            <div className="container mx-auto px-4 lg:px-8 py-6">{children}</div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
