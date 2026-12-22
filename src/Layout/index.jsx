

import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <Header
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="flex">

        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="min-h-[calc(100vh-64px)] w-full overflow-x-hidden">

          <div className="p-3 sm:p-4 md:p-5 lg:p-6">
            <Outlet />
          </div>

        </main>
      </div>
    </div>
  );
};

export default Layout;