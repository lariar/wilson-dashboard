'use client';

import React from 'react';
import { Wifi, Database, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

export default function StatusBar() {
  const systemStatus = {
    api: 'healthy',
    database: 'healthy', 
    lastUpdate: '2 minutes ago',
    dataFreshness: 'current'
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle size={14} className="text-green-500" />;
      case 'warning':
        return <AlertTriangle size={14} className="text-yellow-500" />;
      case 'error':
        return <AlertTriangle size={14} className="text-red-500" />;
      default:
        return <CheckCircle size={14} className="text-gray-500" />;
    }
  };

  return (
    <div className="bg-gray-50 border-t border-gray-200 px-4 py-2">
      <div className="flex items-center justify-between text-xs text-gray-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Wifi size={12} />
            <span>API</span>
            {getStatusIcon(systemStatus.api)}
          </div>
          <div className="flex items-center space-x-1">
            <Database size={12} />
            <span>Database</span>
            {getStatusIcon(systemStatus.database)}
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>Last updated {systemStatus.lastUpdate}</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span>Wilson Advisors M&A Intelligence Platform v2.1.0</span>
          <span>•</span>
          <span>© 2024 Wilson Advisors</span>
        </div>
      </div>
    </div>
  );
}