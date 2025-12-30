import React from 'react';
import { CogIcon } from './icons';

interface HeaderProps {
    onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
    return (
        <header className="text-center p-4 md:p-6 relative">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text">
                Prompter
            </h1>
            <p className="text-slate-400 mt-2 text-sm sm:text-base">
                Your AI Prompt Engineering Assistant
            </p>
            <button
                onClick={onOpenSettings}
                className="absolute top-1/2 right-0 -translate-y-1/2 flex items-center gap-2 text-slate-400 hover:text-sky-400 transition-colors duration-200"
                aria-label="Manage Tools"
            >
                <CogIcon className="w-6 h-6" />
            </button>
        </header>
    );
};

export default Header;