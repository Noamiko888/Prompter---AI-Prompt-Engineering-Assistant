import React, { useState } from 'react';
import { LoadingSpinner } from './icons';

interface ImprovementSelectorProps {
  suggestions: string[];
  onGenerateNext: (selectedImprovements: string[]) => void;
  isLoading: boolean;
}

const ImprovementSelector: React.FC<ImprovementSelectorProps> = ({ suggestions, onGenerateNext, isLoading }) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const handleToggle = (suggestion: string) => {
    const newSet = new Set(selected);
    if (newSet.has(suggestion)) {
      newSet.delete(suggestion);
    } else {
      newSet.add(suggestion);
    }
    setSelected(newSet);
  };

  const handleSubmit = () => {
    onGenerateNext(Array.from(selected));
    setSelected(new Set());
  };

  if (!suggestions || suggestions.length === 0) {
      return null;
  }

  return (
    <div className="w-full mt-6 space-y-4 animate-slide-up">
      <h3 className="text-lg font-semibold text-slate-300">
        💡 Suggested Improvements
      </h3>
      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <label key={index} className="flex items-start space-x-3 bg-slate-800/50 p-3 rounded-md cursor-pointer hover:bg-slate-800 transition-colors border border-slate-700">
            <input
              type="checkbox"
              className="h-5 w-5 mt-0.5 rounded bg-slate-700 border-slate-600 text-indigo-500 focus:ring-indigo-500 shrink-0"
              checked={selected.has(suggestion)}
              onChange={() => handleToggle(suggestion)}
            />
            <span className="text-slate-300">{suggestion}</span>
          </label>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={selected.size === 0 || isLoading}
        className="w-full flex justify-center items-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-300"
      >
        {isLoading ? (
          <>
            <LoadingSpinner />
            Generating Next Version...
          </>
        ) : (
          'Generate Next Version'
        )}
      </button>
    </div>
  );
};

export default ImprovementSelector;
