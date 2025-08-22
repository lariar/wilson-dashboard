'use client';

import React, { useState } from 'react';
import { X, TrendingUp, Target, Users } from 'lucide-react';

interface WelcomeBannerProps {
  userName: string;
  targetCount: number;
}

export default function WelcomeBanner({ userName, targetCount }: WelcomeBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-lg p-4 mb-6">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
              <Users size={16} className="text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              {greeting}, {userName}!
            </h3>
          </div>
          <p className="text-gray-700 mb-3">
            Welcome to the Wilson Innovators Deal Assessment Tool. You have {targetCount} active targets in your pipeline.
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Target size={14} className="text-teal-600" />
              <span>{targetCount} Active Targets</span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp size={14} className="text-green-600" />
              <span>3 High Priority</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>All systems operational</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-gray-400 hover:text-gray-600 p-1"
          title="Dismiss"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}