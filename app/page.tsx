'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Level1Dashboard from '@/components/Level1Dashboard';
import Level2Report from '@/components/Level2Report';
import { 
  mockTargets, 
  getTargetById, 
  getAssessmentByTargetId, 
  getChangeLogsByEntityId, 
  getSourceLinksByTargetId,
  getCommercialAttributesByTargetId,
  getOperationalAttributesByTargetId,
  getFinancialAttributesByTargetId
} from '@/lib/mockData';
import { Target } from '@/types';

export default function Home() {
  const [currentView, setCurrentView] = useState<'level1' | 'level2'>('level1');
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [targets, setTargets] = useState(mockTargets);
  const [userRole] = useState<'client' | 'cxo' | 'analyst' | 'admin'>('cxo'); // For demo

  const handleTargetClick = (targetId: string) => {
    setSelectedTargetId(targetId);
    setCurrentView('level2');
  };

  const handleBackToLevel1 = () => {
    setCurrentView('level1');
    setSelectedTargetId(null);
  };

  const handleAddTarget = () => {
    // TODO: Implement add target flow
    alert('Add Target flow - to be implemented');
  };

  const handleExport = (targetIds: string[]) => {
    // TODO: Implement export functionality
    alert(`Export ${targetIds.length} targets - to be implemented`);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'add-target':
        handleAddTarget();
        break;
      case 'export':
        alert('Export all targets - to be implemented');
        break;
      default:
        console.log('Quick action:', action);
    }
  };

  const handleSaveTarget = (updates: Partial<Target>) => {
    setTargets(prevTargets => 
      prevTargets.map(target => 
        target.id === selectedTargetId 
          ? { ...target, ...updates, updated_at: new Date().toISOString() }
          : target
      )
    );
  };

  const handleRecompute = () => {
    // TODO: Implement recompute logic using ScoringEngine
    alert('Recompute functionality - to be implemented');
  };

  const selectedTarget = selectedTargetId ? getTargetById(selectedTargetId) : null;

  return (
    <AppLayout 
      currentView={currentView}
      targetCount={targets.length}
      onQuickAction={handleQuickAction}
    >
      {currentView === 'level1' ? (
        <Level1Dashboard
          targets={targets}
          onTargetClick={handleTargetClick}
          onAddTarget={handleAddTarget}
          onExport={handleExport}
        />
      ) : (
        selectedTarget && (
          <Level2Report
            target={selectedTarget}
            assessment={getAssessmentByTargetId(selectedTarget.id)}
            commercialAttributes={getCommercialAttributesByTargetId(selectedTarget.id)}
            operationalAttributes={getOperationalAttributesByTargetId(selectedTarget.id)}
            financialAttributes={getFinancialAttributesByTargetId(selectedTarget.id)}
            changeLogs={getChangeLogsByEntityId(selectedTarget.id)}
            sourceLinks={getSourceLinksByTargetId(selectedTarget.id)}
            onBack={handleBackToLevel1}
            onSave={handleSaveTarget}
            onRecompute={handleRecompute}
            userRole={userRole}
          />
        )
      )}
    </AppLayout>
  );
}
