import React, { useState } from 'react';
import { AiTool } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  allTools: AiTool[];
  preferredTools: AiTool[];
  onSave: (newPreferredTools: AiTool[]) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, allTools, preferredTools, onSave }) => {
  const [selectedToolIds, setSelectedToolIds] = useState<Set<string>>(
    new Set(preferredTools.map(t => t.id))
  );

  const handleToggleTool = (toolId: string) => {
    const newSet = new Set(selectedToolIds);
    if (newSet.has(toolId)) {
      newSet.delete(toolId);
    } else {
      newSet.add(toolId);
    }
    setSelectedToolIds(newSet);
  };
  
  const handleSave = () => {
    const newPreferredTools = allTools.filter(t => selectedToolIds.has(t.id));
    onSave(newPreferredTools);
    onClose();
  };

  const groupedTools = allTools.reduce((acc, tool) => {
    (acc[tool.category] = acc[tool.category] || []).push(tool);
    return acc;
  }, {} as Record<string, AiTool[]>);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={handleSave}>
      <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">Manage Your Tools</h2>
          <p className="text-slate-400">Select your favorite tools to create a personalized workflow.</p>
        </div>
        <div className="p-6 overflow-y-auto space-y-6">
          {Object.entries(groupedTools).map(([category, toolsInCategory]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-sky-400 mb-3">{category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {toolsInCategory.map(tool => (
                  <label key={tool.id} className="flex items-center space-x-3 bg-slate-700/50 p-3 rounded-md cursor-pointer hover:bg-slate-700 transition-colors">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded bg-slate-600 border-slate-500 text-indigo-500 focus:ring-indigo-500"
                      checked={selectedToolIds.has(tool.id)}
                      onChange={() => handleToggleTool(tool.id)}
                    />
                    <span className="text-slate-200">{tool.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 border-t border-slate-700 text-right">
          <button
            onClick={handleSave}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-md transition-colors"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
