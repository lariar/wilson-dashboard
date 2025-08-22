'use client';

import React from 'react';
import { BarChart3, Target, FileText, Settings, Plus, TrendingUp, Clock, AlertCircle } from 'lucide-react';

interface AppSidebarProps {
  currentView: 'level1' | 'level2';
  targetCount: number;
  onQuickAction: (action: string) => void;
}

export default function AppSidebar({ currentView, targetCount, onQuickAction }: AppSidebarProps) {
  const quickStats = [
    {
      label: 'Active Targets',
      value: targetCount,
      icon: Target,
      color: 'text-blue-600'
    },
    {
      label: 'Avg WI Score',
      value: '67',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      label: 'This Month',
      value: '12',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      label: 'Needs Review',
      value: '3',
      icon: AlertCircle,
      color: 'text-red-600'
    }
  ];

  const recentActivity = [
    {
      action: 'Score Updated',
      target: 'TechFlow Solutions',
      time: '2h ago',
      type: 'success'
    },
    {
      action: 'CxO Adjustment',
      target: 'DataVision Analytics',
      time: '4h ago',
      type: 'warning'
    },
    {
      action: 'New Target Added',
      target: 'CloudSecure Inc',
      time: '1d ago',
      type: 'info'
    }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4">
        {/* Current View Indicator */}
        <div className="mb-6">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${currentView === 'level1' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
              <span className="text-sm font-medium text-gray-900">
                {currentView === 'level1' ? 'Level 1 Dashboard' : 'Level 2 Report'}
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {currentView === 'level1' 
                ? 'Target Priority Overview' 
                : 'Detailed Assessment View'
              }
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <button
              onClick={() => onQuickAction('add-target')}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-gray-100"
            >
              <Plus size={16} />
              <span>Add New Target</span>
            </button>
            <button
              onClick={() => onQuickAction('export')}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-gray-100"
            >
              <FileText size={16} />
              <span>Export Report</span>
            </button>
            <button
              onClick={() => onQuickAction('analytics')}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-gray-100"
            >
              <BarChart3 size={16} />
              <span>View Analytics</span>
            </button>
            <button
              onClick={() => onQuickAction('settings')}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-gray-100"
            >
              <Settings size={16} />
              <span>Configuration</span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <IconComponent size={16} className={stat.color} />
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-600">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'warning' ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-600 truncate">{activity.target}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-teal-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-teal-900 mb-2">Need Help?</h3>
          <p className="text-xs text-teal-700 mb-3">
            Learn about the Wilson Innovation scoring methodology and assessment process.
          </p>
          <button className="text-xs text-teal-600 hover:text-teal-700 font-medium">
            View Documentation →
          </button>
        </div>
      </div>
    </aside>
  );
}