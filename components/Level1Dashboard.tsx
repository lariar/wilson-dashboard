'use client';

import React, { useState, useMemo } from 'react';
import { Target, FilterOptions, SortOptions } from '@/types';
import { Search, Filter, Download, Plus, AlertCircle, Info } from 'lucide-react';
import WelcomeBanner from './WelcomeBanner';

interface Level1DashboardProps {
  targets: Target[];
  onTargetClick: (targetId: string) => void;
  onAddTarget: () => void;
  onExport: (targetIds: string[]) => void;
}

export default function Level1Dashboard({
  targets,
  onTargetClick,
  onAddTarget,
  onExport
}: Level1DashboardProps) {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [sort, setSort] = useState<SortOptions>({ field: 'wi_target_score', direction: 'desc' });
  const [selectedTargets, setSelectedTargets] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort targets
  const filteredAndSortedTargets = useMemo(() => {
    const filtered = targets.filter(target => {
      if (filters.sector && target.sector !== filters.sector) return false;
      if (filters.stage && target.stage !== filters.stage) return false;
      if (filters.region && target.region !== filters.region) return false;
      if (filters.min_score && target.wi_target_score < filters.min_score) return false;
      if (filters.min_probability && target.probability_to_win < filters.min_probability) return false;
      if (filters.search && !target.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });

    filtered.sort((a, b) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      const multiplier = sort.direction === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return aValue.localeCompare(bValue) * multiplier;
      }
      return ((aValue as number) - (bValue as number)) * multiplier;
    });

    return filtered;
  }, [targets, filters, sort]);

  const handleSort = (field: keyof Target) => {
    setSort(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleSelectTarget = (targetId: string) => {
    setSelectedTargets(prev => 
      prev.includes(targetId) 
        ? prev.filter(id => id !== targetId)
        : [...prev, targetId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTargets.length === filteredAndSortedTargets.length) {
      setSelectedTargets([]);
    } else {
      setSelectedTargets(filteredAndSortedTargets.map(t => t.id));
    }
  };


  const isDataStale = (updatedAt: string) => {
    const updated = new Date(updatedAt);
    const now = new Date();
    const daysDiff = (now.getTime() - updated.getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff > 90;
  };

  return (
    <div className="w-full">
      <WelcomeBanner userName="Sarah" targetCount={targets.length} />
      <div className="border border-gray-400">
        {/* Header */}
        <div className="bg-teal-700 text-white p-2">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold">Level 1 Report: Target Priority List</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-3 py-1 bg-teal-600 hover:bg-teal-500 rounded text-sm"
              >
                <Filter size={16} />
                Filters
              </button>
              <button
                onClick={onAddTarget}
                className="flex items-center gap-2 px-3 py-1 bg-green-600 hover:bg-green-500 rounded text-sm"
              >
                <Plus size={16} />
                Add Target
              </button>
              <button
                onClick={() => onExport(selectedTargets)}
                disabled={selectedTargets.length === 0}
                className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-500 rounded text-sm"
              >
                <Download size={16} />
                Export ({selectedTargets.length})
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-gray-50 p-4 border-b border-gray-400">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search targets..."
                  className="pl-10 pr-3 py-2 border border-gray-300 rounded text-sm w-full"
                  value={filters.search || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                />
              </div>
              <select
                className="px-3 py-2 border border-gray-300 rounded text-sm"
                value={filters.sector || ''}
                onChange={(e) => setFilters(prev => ({ ...prev, sector: e.target.value || undefined }))}
              >
                <option value="">All Sectors</option>
                <option value="Technology">Technology</option>
                <option value="Financial Services">Financial Services</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Energy">Energy</option>
              </select>
              <select
                className="px-3 py-2 border border-gray-300 rounded text-sm"
                value={filters.stage || ''}
                onChange={(e) => setFilters(prev => ({ ...prev, stage: e.target.value || undefined }))}
              >
                <option value="">All Stages</option>
                <option value="Early">Early</option>
                <option value="Growth">Growth</option>
                <option value="Mature">Mature</option>
              </select>
              <select
                className="px-3 py-2 border border-gray-300 rounded text-sm"
                value={filters.region || ''}
                onChange={(e) => setFilters(prev => ({ ...prev, region: e.target.value || undefined }))}
              >
                <option value="">All Regions</option>
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Asia Pacific">Asia Pacific</option>
              </select>
              <input
                type="number"
                placeholder="Min Score"
                className="px-3 py-2 border border-gray-300 rounded text-sm"
                value={filters.min_score || ''}
                onChange={(e) => setFilters(prev => ({ ...prev, min_score: e.target.value ? Number(e.target.value) : undefined }))}
              />
              <input
                type="number"
                placeholder="Min Probability"
                className="px-3 py-2 border border-gray-300 rounded text-sm"
                value={filters.min_probability || ''}
                onChange={(e) => setFilters(prev => ({ ...prev, min_probability: e.target.value ? Number(e.target.value) : undefined }))}
              />
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead className="sticky top-0">
              <tr className="bg-teal-800 text-white">
                <th className="border border-gray-400 p-2 text-left">
                  <input
                    type="checkbox"
                    checked={selectedTargets.length === filteredAndSortedTargets.length && filteredAndSortedTargets.length > 0}
                    onChange={handleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="border border-gray-400 p-2 text-left">#</th>
                <th 
                  className="border border-gray-400 p-2 text-left cursor-pointer hover:bg-teal-700"
                  onClick={() => handleSort('name')}
                >
                  Target Name {sort.field === 'name' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="border border-gray-400 p-2 text-left cursor-pointer hover:bg-teal-700"
                  onClick={() => handleSort('value_envisioned')}
                >
                  Value Envisioned {sort.field === 'value_envisioned' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="border border-gray-400 p-2 text-left cursor-pointer hover:bg-teal-700"
                  onClick={() => handleSort('speed_to_value')}
                >
                  Speed to Value {sort.field === 'speed_to_value' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="border border-gray-400 p-2 text-left cursor-pointer hover:bg-teal-700"
                  onClick={() => handleSort('probability_to_win')}
                >
                  Probability to Win {sort.field === 'probability_to_win' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="border border-gray-400 p-2 text-left cursor-pointer hover:bg-teal-700"
                  onClick={() => handleSort('confidence_level')}
                >
                  Confidence Level {sort.field === 'confidence_level' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="border border-gray-400 p-2 text-left bg-lime-300 text-black">
                  CxO Adjustment
                </th>
                <th 
                  className="border border-gray-400 p-2 text-left bg-lime-300 text-black cursor-pointer hover:bg-lime-200"
                  onClick={() => handleSort('wi_target_score')}
                >
                  WI Target Score {sort.field === 'wi_target_score' && (sort.direction === 'asc' ? '↑' : '↓')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedTargets.map((target, index) => (
                <tr 
                  key={target.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={(e) => {
                    if ((e.target as HTMLInputElement).type !== 'checkbox') {
                      onTargetClick(target.id);
                    }
                  }}
                >
                  <td className="border border-gray-400 p-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedTargets.includes(target.id)}
                      onChange={() => handleSelectTarget(target.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="border border-gray-400 p-2 text-black">{index + 1}</td>
                  <td className="border border-gray-400 p-2 text-black">
                    <div className="flex items-center gap-2">
                      {target.name}
                      {isDataStale(target.updated_at) && (
                        <AlertCircle size={16} className="text-orange-500" />
                      )}
                    </div>
                  </td>
                  <td className="border border-gray-400 p-2 text-black text-right">
                    {target.value_envisioned}
                    <span className="text-blue-500 ml-1">⊕</span>
                  </td>
                  <td className="border border-gray-400 p-2 text-black text-right">
                    {target.speed_to_value}
                    <span className="text-blue-500 ml-1">⊕</span>
                  </td>
                  <td className="border border-gray-400 p-2 text-black text-right">
                    {target.probability_to_win}
                    <span className="text-blue-500 ml-1">⊕</span>
                  </td>
                  <td className="border border-gray-400 p-2 text-black text-right">
                    {target.confidence_level}
                    <span className="text-blue-500 ml-1">⊕</span>
                  </td>
                  <td className="border border-gray-400 p-2 bg-lime-300 text-black text-right relative">
                    {index === 0 && (
                      <div className="absolute inset-0 border-2 border-red-500 rounded-full pointer-events-none"></div>
                    )}
                    {target.cxo_adjustment_pct > 0 ? '+' : ''}{target.cxo_adjustment_pct}%
                  </td>
                  <td className="border border-gray-400 p-2 bg-lime-300 text-black text-right">
                    {target.wi_target_score} <span className="text-red-500 text-xl">→</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedTargets.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No targets match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}