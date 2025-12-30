
import React from 'react';
import { LoadingSpinner } from './icons';

interface PromptInputProps {
    userTask: string;
    onTaskChange: (task: string) => void;
    onSubmit: () => void;
    isLoading: boolean;
    isButtonDisabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ userTask, onTaskChange, onSubmit, isLoading, isButtonDisabled }) => {
    return (
        <div className="w-full space-y-4">
            <div>
                <label htmlFor="task-input" className="block text-sm font-medium text-slate-300 mb-2">
                    2. Describe your task
                </label>
                <textarea
                    id="task-input"
                    rows={4}
                    value={userTask}
                    onChange={(e) => onTaskChange(e.target.value)}
                    placeholder="e.g., 'Create a user login form in React with email and password fields, and a submit button.'"
                    className="w-full bg-slate-800 border border-slate-600 text-slate-200 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 p-3"
                />
            </div>
            <button
                onClick={onSubmit}
                disabled={isButtonDisabled || isLoading}
                className="w-full flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-300"
            >
                {isLoading ? (
                    <>
                        <LoadingSpinner />
                        Generating...
                    </>
                ) : (
                    '✨ Generate Prompt'
                )}
            </button>
        </div>
    );
};

export default PromptInput;
