import React from 'react';
import { AiTool } from '../types';
import { PlusIcon } from './icons';

interface PersonalizedToolbarProps {
    preferredTools: AiTool[];
    activeToolId: string | null;
    onSelectTool: (toolId: string) => void;
    onOpenSettings: () => void;
}

const PersonalizedToolbar: React.FC<PersonalizedToolbarProps> = ({ preferredTools, activeToolId, onSelectTool, onOpenSettings }) => {
    return (
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
                1. Select your tool
            </label>
            <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-900/50 rounded-lg border border-slate-700">
                {preferredTools.map(tool => (
                    <button
                        key={tool.id}
                        onClick={() => onSelectTool(tool.id)}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                            activeToolId === tool.id
                                ? 'bg-indigo-600 text-white shadow-lg'
                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                    >
                        {tool.name}
                    </button>
                ))}
                <button
                    onClick={onOpenSettings}
                    className="flex items-center justify-center w-10 h-10 bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white rounded-md transition-colors"
                    aria-label="Add or remove tools"
                >
                    <PlusIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default PersonalizedToolbar;
