'use client';

import React, { useState } from 'react';
import AppHeader from './AppHeader';
import AppSidebar from './AppSidebar';
import StatusBar from './StatusBar';

interface AppLayoutProps {
  children: React.ReactNode;
  currentView: 'level1' | 'level2';
  targetCount: number;
  onQuickAction: (action: string) => void;
}

export default function AppLayout({ children, currentView, targetCount, onQuickAction }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const currentUser = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@wilsonadvisors.com',
    role: 'cxo',
    avatar: undefined
  };

  const handleLogout = () => {
    // Handle logout logic
    alert('Logout functionality - to be implemented');
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'add-target':
        onQuickAction('add-target');
        break;
      case 'export':
        onQuickAction('export');
        break;
      case 'analytics':
        alert('Analytics view - to be implemented');
        break;
      case 'settings':
        alert('Settings - to be implemented');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <AppHeader currentUser={currentUser} onLogout={handleLogout} />
      
      {/* Main Content Area */}
      <div className="flex flex-1 h-[calc(100vh-8rem)]">
        {/* Sidebar */}
        {!sidebarCollapsed && (
          <AppSidebar 
            currentView={currentView}
            targetCount={targetCount}
            onQuickAction={handleQuickAction}
          />
        )}
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Breadcrumb */}
            <nav className="mb-6">
              <ol className="flex items-center space-x-2 text-sm text-gray-500">
                <li>
                  <a href="#" className="hover:text-gray-700">Dashboard</a>
                </li>
                <li>/</li>
                <li>
                  <a href="#" className="hover:text-gray-700">M&A Assessment</a>
                </li>
                <li>/</li>
                <li className="text-gray-900 font-medium">
                  {currentView === 'level1' ? 'Target Priority List' : 'Target Assessment Report'}
                </li>
              </ol>
            </nav>

            {/* Page Content */}
            <div className="bg-white rounded-lg shadow-sm">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Sidebar Toggle Button */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="fixed left-4 bottom-16 w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-teal-700 transition-colors z-50"
        title={sidebarCollapsed ? 'Show Sidebar' : 'Hide Sidebar'}
      >
        <svg
          className={`w-5 h-5 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>
    </div>
  );
}