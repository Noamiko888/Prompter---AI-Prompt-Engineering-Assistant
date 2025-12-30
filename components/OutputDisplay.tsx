
import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon } from './icons';

interface OutputDisplayProps {
    prompt: string;
    toolName: string;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ prompt, toolName }) => {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (prompt) {
            setIsCopied(false);
        }
    }, [prompt]);

    const handleCopy = () => {
        navigator.clipboard.writeText(prompt);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    if (!prompt) {
        return null;
    }

    return (
        <div className="w-full mt-6 animate-fade-in">
            <h3 className="text-lg font-semibold text-slate-300 mb-2">
                🚀 Recommended Prompt for <span className="text-sky-400">{toolName}</span>
            </h3>
            <div className="relative bg-slate-800 border border-slate-700 rounded-md shadow-lg">
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors text-slate-300"
                    aria-label="Copy prompt"
                >
                    {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                </button>
                <pre className="p-4 pt-12 whitespace-pre-wrap break-words">
                    <code className="text-slate-200 font-mono text-sm leading-relaxed">
                        {prompt}
                    </code>
                </pre>
            </div>
        </div>
    );
};

export default OutputDisplay;
