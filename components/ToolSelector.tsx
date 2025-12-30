
import React from 'react';
import { AiTool } from '../types';

interface ToolSelectorProps {
    tools: AiTool[];
    selectedTool: string;
    onSelectTool: (toolId: string) => void;
}

const ToolSelector: React.FC<ToolSelectorProps> = ({ tools, selectedTool, onSelectTool }) => {
    const groupedTools = tools.reduce((acc, tool) => {
        (acc[tool.category] = acc[tool.category] || []).push(tool);
        return acc;
    }, {} as Record<string, AiTool[]>);

    return (
        <div className="w-full">
            <label htmlFor="tool-selector" className="block text-sm font-medium text-slate-300 mb-2">
                1. Select an AI Tool
            </label>
            <select
                id="tool-selector"
                value={selectedTool}
                onChange={(e) => onSelectTool(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 text-slate-200 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 p-3"
            >
                <option value="" disabled>-- Choose a tool --</option>
                {Object.entries(groupedTools).map(([category, toolsInCategory]) => (
                    <optgroup key={category} label={category}>
                        {toolsInCategory.map(tool => (
                            <option key={tool.id} value={tool.id}>{tool.name}</option>
                        ))}
                    </optgroup>
                ))}
            </select>
        </div>
    );
};

export default ToolSelector;
