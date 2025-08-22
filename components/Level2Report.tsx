'use client';

import React, { useState } from 'react';
import { Target, Assessment, CommercialAttributes, OperationalAttributes, FinancialAttributes, ChangeLog, SourceLink } from '@/types';
import { ArrowLeft, Save, Calculator, ExternalLink, Edit2, AlertTriangle } from 'lucide-react';

interface Level2ReportProps {
  target: Target;
  assessment?: Assessment;
  commercialAttributes?: CommercialAttributes;
  operationalAttributes?: OperationalAttributes;
  financialAttributes?: FinancialAttributes;
  changeLogs: ChangeLog[];
  sourceLinks: SourceLink[];
  onBack: () => void;
  onSave: (updates: Partial<Target>) => void;
  onRecompute: () => void;
  userRole: 'client' | 'cxo' | 'analyst' | 'admin';
}

export default function Level2Report({
  target,
  assessment,
  commercialAttributes,
  operationalAttributes,
  financialAttributes,
  changeLogs,
  sourceLinks,
  onBack,
  onSave,
  onRecompute,
  userRole
}: Level2ReportProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTarget, setEditedTarget] = useState(target);
  const [cxoAdjustment, setCxoAdjustment] = useState(target.cxo_adjustment_pct);
  const [cxoComment, setCxoComment] = useState('');
  const [showCxoPanel, setShowCxoPanel] = useState(false);

  const canEditCxo = userRole === 'cxo' || userRole === 'admin';
  const canEditAttributes = userRole === 'analyst' || userRole === 'admin';

  const handleSave = () => {
    onSave(editedTarget);
    setIsEditing(false);
  };

  const handleCxoAdjustment = () => {
    if (Math.abs(cxoAdjustment) > 10 && !cxoComment.trim()) {
      alert('Comment required for adjustments over 10%');
      return;
    }
    
    const updatedTarget = { ...editedTarget, cxo_adjustment_pct: cxoAdjustment };
    setEditedTarget(updatedTarget);
    onSave(updatedTarget);
    setShowCxoPanel(false);
  };

  const renderAttributeRow = (
    id: string,
    name: string,
    attribute: {
      value_envisioned: number;
      speed_to_value: number;
      probability_to_win: number;
      confidence_level: number;
      commentary?: string;
    } | null,
    category: string,
    isSubAttribute = false
  ) => (
    <tr key={id} className={isSubAttribute ? '' : 'bg-blue-100'}>
      <td className="border border-gray-400 p-2 text-black">
        {!isSubAttribute && <span className="font-semibold">{id}</span>}
      </td>
      <td className="border border-gray-400 p-2 text-black relative">
        {!isSubAttribute && id === '1' && (
          <div className="absolute inset-0 border-2 border-red-500 rounded-full pointer-events-none"></div>
        )}
        <div className="flex items-center gap-2">
          {!isSubAttribute && id === '1' && <div className="w-2 h-2 rounded-full bg-red-500"></div>}
          <span className={isSubAttribute ? 'ml-4' : 'font-semibold'}>
            {name}
          </span>
          {!isSubAttribute && id === '1' && <span className="text-red-500 text-lg">→</span>}
        </div>
      </td>
      {attribute ? (
        <>
          <td className="border border-gray-400 p-2 text-center text-black">
            {canEditAttributes && isEditing ? (
              <input
                type="number"
                min="1"
                max="5"
                value={attribute.value_envisioned}
                className="w-16 text-center border rounded px-1"
                readOnly={!isSubAttribute}
              />
            ) : (
              attribute.value_envisioned
            )}
          </td>
          <td className="border border-gray-400 p-2 text-center text-black">
            {canEditAttributes && isEditing ? (
              <input
                type="number"
                min="1"
                max="5"
                value={attribute.speed_to_value}
                className="w-16 text-center border rounded px-1"
                readOnly={!isSubAttribute}
              />
            ) : (
              attribute.speed_to_value
            )}
          </td>
          <td className="border border-gray-400 p-2 text-center text-black">
            {canEditAttributes && isEditing ? (
              <input
                type="number"
                min="1"
                max="5"
                value={attribute.probability_to_win}
                className="w-16 text-center border rounded px-1"
                readOnly={!isSubAttribute}
              />
            ) : (
              attribute.probability_to_win
            )}
          </td>
          <td className="border border-gray-400 p-2 text-center text-black">
            {canEditAttributes && isEditing ? (
              <input
                type="number"
                min="1"
                max="5"
                value={attribute.confidence_level}
                className="w-16 text-center border rounded px-1"
                readOnly={!isSubAttribute}
              />
            ) : (
              attribute.confidence_level
            )}
          </td>
          <td className="border border-gray-400 p-2 text-black">
            {isSubAttribute && attribute.commentary && (
              <div className="text-sm">{attribute.commentary}</div>
            )}
          </td>
        </>
      ) : (
        <td className="border border-gray-400 p-2 text-black" colSpan={5}>
          {!isSubAttribute && (
            <div className="bg-white p-1 border-2 border-red-500">
              Business Attribute - {category}
            </div>
          )}
        </td>
      )}
    </tr>
  );

  const calculateTotalScores = () => {
    if (!commercialAttributes || !operationalAttributes || !financialAttributes) {
      return { valueEnvisioned: 0, speedToValue: 0, probabilityToWin: 0, confidenceLevel: 0 };
    }

    const commercialAvg = {
      valueEnvisioned: (commercialAttributes.products.value_envisioned + commercialAttributes.channels.value_envisioned + commercialAttributes.customers.value_envisioned) / 3,
      speedToValue: (commercialAttributes.products.speed_to_value + commercialAttributes.channels.speed_to_value + commercialAttributes.customers.speed_to_value) / 3,
      probabilityToWin: (commercialAttributes.products.probability_to_win + commercialAttributes.channels.probability_to_win + commercialAttributes.customers.probability_to_win) / 3,
      confidenceLevel: (commercialAttributes.products.confidence_level + commercialAttributes.channels.confidence_level + commercialAttributes.customers.confidence_level) / 3
    };

    const operationalAvg = {
      valueEnvisioned: (operationalAttributes.front_office.value_envisioned + operationalAttributes.middle_back_office.value_envisioned + operationalAttributes.shared_services.value_envisioned) / 3,
      speedToValue: (operationalAttributes.front_office.speed_to_value + operationalAttributes.middle_back_office.speed_to_value + operationalAttributes.shared_services.speed_to_value) / 3,
      probabilityToWin: (operationalAttributes.front_office.probability_to_win + operationalAttributes.middle_back_office.probability_to_win + operationalAttributes.shared_services.probability_to_win) / 3,
      confidenceLevel: (operationalAttributes.front_office.confidence_level + operationalAttributes.middle_back_office.confidence_level + operationalAttributes.shared_services.confidence_level) / 3
    };

    // Weighted totals (Commercial: 40%, Operational: 35%, Financial: 25%)
    return {
      valueEnvisioned: Math.round((commercialAvg.valueEnvisioned * 0.4 + operationalAvg.valueEnvisioned * 0.35 + target.value_envisioned * 0.25) * 5),
      speedToValue: Math.round((commercialAvg.speedToValue * 0.4 + operationalAvg.speedToValue * 0.35 + target.speed_to_value * 0.25) * 5),
      probabilityToWin: Math.round((commercialAvg.probabilityToWin * 0.4 + operationalAvg.probabilityToWin * 0.35 + target.probability_to_win * 0.25) * 5),
      confidenceLevel: Math.round((commercialAvg.confidenceLevel * 0.4 + operationalAvg.confidenceLevel * 0.35 + target.confidence_level * 0.25) * 5)
    };
  };

  const totalScores = calculateTotalScores();

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="border border-gray-400">
        {/* Header */}
        <div className="bg-teal-700 text-white p-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-3 py-1 bg-teal-600 hover:bg-teal-500 rounded text-sm"
              >
                <ArrowLeft size={16} />
                Back to Level 1
              </button>
              <h2 className="text-lg font-bold">Level 2 Report: Target Assessment Report - {target.name}</h2>
            </div>
            <div className="flex gap-2">
              {canEditAttributes && (
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-sm"
                >
                  <Edit2 size={16} />
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              )}
              {canEditCxo && (
                <button
                  onClick={() => setShowCxoPanel(true)}
                  className="flex items-center gap-2 px-3 py-1 bg-purple-600 hover:bg-purple-500 rounded text-sm"
                >
                  <AlertTriangle size={16} />
                  CxO Adjust
                </button>
              )}
              <button
                onClick={onRecompute}
                className="flex items-center gap-2 px-3 py-1 bg-green-600 hover:bg-green-500 rounded text-sm"
              >
                <Calculator size={16} />
                Recompute
              </button>
              {isEditing && (
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-3 py-1 bg-orange-600 hover:bg-orange-500 rounded text-sm"
                >
                  <Save size={16} />
                  Save
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Overview Section */}
        <div className="p-4 bg-gray-50 border-b border-gray-400">
          <h3 className="font-semibold mb-2 text-black">Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-sm text-black">
            <div>
              <span className="text-gray-600">Value Envisioned:</span>
              <div className="font-semibold">{target.value_envisioned}</div>
            </div>
            <div>
              <span className="text-gray-600">Speed to Value:</span>
              <div className="font-semibold">{target.speed_to_value}</div>
            </div>
            <div>
              <span className="text-gray-600">Probability to Win:</span>
              <div className="font-semibold">{target.probability_to_win}%</div>
            </div>
            <div>
              <span className="text-gray-600">Confidence Level:</span>
              <div className="font-semibold">{target.confidence_level}</div>
            </div>
            <div>
              <span className="text-gray-600">CxO Adjustment:</span>
              <div className="font-semibold">{target.cxo_adjustment_pct > 0 ? '+' : ''}{target.cxo_adjustment_pct}%</div>
            </div>
            <div>
              <span className="text-gray-600">WI Target Score:</span>
              <div className="font-bold text-lg text-green-600">{target.wi_target_score}</div>
            </div>
            <div>
              <span className="text-gray-600">Sector:</span>
              <div className="font-semibold">{target.sector}</div>
            </div>
            <div>
              <span className="text-gray-600">Stage:</span>
              <div className="font-semibold">{target.stage}</div>
            </div>
          </div>
        </div>

        {/* Attribute Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-teal-800 text-white">
                <th className="border border-gray-400 p-2 text-left">#</th>
                <th className="border border-gray-400 p-2 text-left">Attributes</th>
                <th className="border border-gray-400 p-2 text-left">Value Envisioned</th>
                <th className="border border-gray-400 p-2 text-left">Speed to Value</th>
                <th className="border border-gray-400 p-2 text-left">Probability to Win</th>
                <th className="border border-gray-400 p-2 text-left">Confidence Level</th>
                <th className="border border-gray-400 p-2 text-left">Commentary</th>
              </tr>
            </thead>
            <tbody>
              {/* Commercial Attributes */}
              {renderAttributeRow('1', 'Commercial Attributes', null, 'Category 1')}
              {commercialAttributes && (
                <>
                  {renderAttributeRow('1.1', 'Products', commercialAttributes.products, 'commercial', true)}
                  {renderAttributeRow('1.2', 'Channels', commercialAttributes.channels, 'commercial', true)}
                  {renderAttributeRow('1.3', 'Customers', commercialAttributes.customers, 'commercial', true)}
                </>
              )}
              
              {/* Operational Attributes */}
              {renderAttributeRow('2', 'Operational Attributes', null, 'Category 2')}
              {operationalAttributes && (
                <>
                  {renderAttributeRow('2.1', 'Front Office', operationalAttributes.front_office, 'operational', true)}
                  {renderAttributeRow('2.2', 'Middle/Back Office', operationalAttributes.middle_back_office, 'operational', true)}
                  {renderAttributeRow('2.3', 'Shared Services', operationalAttributes.shared_services, 'operational', true)}
                </>
              )}

              {/* Total Score Row */}
              <tr>
                <td className="border border-gray-400 p-2 text-black"></td>
                <td className="border border-gray-400 p-2 text-black relative">
                  <div className="absolute inset-0 border-2 border-red-500 rounded-full pointer-events-none"></div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="font-semibold">Total Score</span>
                    <span className="text-red-500 text-lg">→</span>
                  </div>
                </td>
                <td className="border border-gray-400 p-2 text-center text-black font-semibold">{totalScores.valueEnvisioned}</td>
                <td className="border border-gray-400 p-2 text-center text-black font-semibold">{totalScores.speedToValue}</td>
                <td className="border border-gray-400 p-2 text-center text-black font-semibold">{totalScores.probabilityToWin}</td>
                <td className="border border-gray-400 p-2 text-center text-black font-semibold">{totalScores.confidenceLevel}</td>
                <td className="border border-gray-400 p-2 text-black"></td>
              </tr>

              {/* Financial Attributes */}
              <tr className="bg-gray-700 text-white">
                <td className="border border-gray-400 p-2">3</td>
                <td className="border border-gray-400 p-2">Financial Attributes</td>
                <td className="border border-gray-400 p-2" colSpan={5}>
                  Includes financial measures such as sales, profitability, comp-based valuations, etc.
                </td>
              </tr>

              {/* Additional Comments */}
              <tr className="bg-gray-700 text-white">
                <td className="border border-gray-400 p-2">4</td>
                <td className="border border-gray-400 p-2">Additional Comments</td>
                <td className="border border-gray-400 p-2" colSpan={5}>
                  <ul className="list-disc pl-5">
                    <li>Level of strategic alignment with your overall priorities</li>
                    <li>Viability of Target to achieve its priorities as a stand-alone</li>
                  </ul>
                </td>
              </tr>

              {/* CxO Adjustment */}
              <tr className="bg-lime-300">
                <td className="border border-gray-400 p-2">5</td>
                <td className="border border-gray-400 p-2">CxO Adjustment</td>
                <td className="border border-gray-400 p-2" colSpan={5}>
                  <div className="flex items-center justify-between">
                    <span>Current adjustment: {target.cxo_adjustment_pct > 0 ? '+' : ''}{target.cxo_adjustment_pct}%</span>
                    {canEditCxo && (
                      <span className="text-sm text-gray-600">CxO team adjusts score and provides supporting commentary</span>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Commentary Section */}
        {assessment && assessment.commentary_bullets.length > 0 && (
          <div className="p-4 border-t border-gray-400">
            <h3 className="font-semibold mb-2 text-black">Commentary</h3>
            <ul className="list-disc pl-5 space-y-1">
              {assessment.commentary_bullets.map((bullet, index) => (
                <li key={index} className="text-sm text-black">{bullet}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Sources Section */}
        {sourceLinks.length > 0 && (
          <div className="p-4 border-t border-gray-400">
            <h3 className="font-semibold mb-2 text-black">Evidence and Sources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {sourceLinks.map((source) => (
                <div key={source.id} className="flex items-center gap-2 text-sm p-2 bg-gray-50 rounded text-black">
                  <ExternalLink size={14} />
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {source.title}
                  </a>
                  <span className="text-gray-500">({source.data_type})</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Audit Trail */}
        {changeLogs.length > 0 && (
          <div className="p-4 border-t border-gray-400">
            <h3 className="font-semibold mb-2 text-black">Audit Trail (Last 5 Changes)</h3>
            <div className="space-y-2">
              {changeLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="text-sm p-2 bg-gray-50 rounded text-black">
                  <div className="flex justify-between items-start">
                    <span>
                      <strong>{log.field}</strong> changed from &ldquo;{log.old_value}&rdquo; to &ldquo;{log.new_value}&rdquo;
                    </span>
                    <span className="text-gray-500 text-xs">{new Date(log.changed_at).toLocaleDateString()}</span>
                  </div>
                  <div className="text-gray-600">By: {log.changed_by}</div>
                  {log.note && <div className="text-gray-600 italic">Note: {log.note}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CxO Adjustment Panel */}
      {showCxoPanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">CxO Adjustment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Adjustment Percentage (-20% to +20%)</label>
                <input
                  type="number"
                  min="-20"
                  max="20"
                  value={cxoAdjustment}
                  onChange={(e) => setCxoAdjustment(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Justification {Math.abs(cxoAdjustment) > 10 && <span className="text-red-500">*Required</span>}
                </label>
                <textarea
                  value={cxoComment}
                  onChange={(e) => setCxoComment(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 h-24"
                  placeholder="Provide justification for this adjustment..."
                />
              </div>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setShowCxoPanel(false)}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCxoAdjustment}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500"
                >
                  Apply Adjustment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}