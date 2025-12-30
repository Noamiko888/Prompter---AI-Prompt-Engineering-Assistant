import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import { generatePrompt } from './services/geminiService';
import { AI_TOOLS } from './constants';
import { AiTool, PromptHistoryItem } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import SettingsModal from './components/SettingsModal';
import PersonalizedToolbar from './components/PersonalizedToolbar';
import ImprovementSelector from './components/ImprovementSelector';
import { CopyIcon, CheckIcon } from './components/icons';

const PromptCard: React.FC<{ item: PromptHistoryItem, index: number }> = ({ item, index }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(item.prompt);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };
    
    // Reset copied state if prompt changes
    useEffect(() => {
        setIsCopied(false);
    }, [item.prompt]);

    return (
        <div className="w-full animate-slide-up">
            <h3 className="text-md font-semibold text-slate-300 mb-2">
                Version {index + 1}
            </h3>
            <div className="relative bg-slate-800 border border-slate-700 rounded-md shadow-lg">
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors text-slate-300 z-10"
                    aria-label="Copy prompt"
                >
                    {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                </button>
                <pre className="p-4 pt-12 whitespace-pre-wrap break-words">
                    <code className="text-slate-200 font-mono text-sm leading-relaxed">
                        {item.prompt}
                    </code>
                </pre>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [preferredTools, setPreferredTools] = useLocalStorage<AiTool[]>('prompter-preferred-tools', []);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    
    const [activeToolId, setActiveToolId] = useState<string | null>(null);
    const [userTask, setUserTask] = useState<string>('');
    const [promptHistory, setPromptHistory] = useState<PromptHistoryItem[]>([]);
    const [currentSuggestions, setCurrentSuggestions] = useState<string[]>([]);
    
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (preferredTools.length > 0 && !activeToolId) {
            setActiveToolId(preferredTools[0].id);
        } else if (preferredTools.length === 0) {
            setIsSettingsOpen(true);
        }
    }, [preferredTools, activeToolId]);
    
    const handleGenerate = async (selectedImprovements?: string[]) => {
        if (!activeToolId || !userTask) return;

        setIsLoading(true);
        setError(null);
        
        const isIterative = !!selectedImprovements && selectedImprovements.length > 0;
        if (!isIterative) {
            setPromptHistory([]);
        }
        setCurrentSuggestions([]);

        const tool = AI_TOOLS.find(t => t.id === activeToolId);
        if (!tool) {
            setError("Selected tool not found.");
            setIsLoading(false);
            return;
        }

        try {
            const previousPrompt = isIterative ? promptHistory[promptHistory.length - 1]?.prompt : undefined;
            const result = await generatePrompt(tool.name, userTask, previousPrompt, selectedImprovements);
            
            setPromptHistory(prev => [...prev, { prompt: result.prompt }]);
            setCurrentSuggestions(result.improvements);

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.';
            setError(errorMessage);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSelectTool = (toolId: string) => {
        setActiveToolId(toolId);
        // Reset state when tool changes
        setUserTask('');
        setPromptHistory([]);
        setCurrentSuggestions([]);
        setError(null);
    }
    
    const activeToolName = useMemo(() => {
        return AI_TOOLS.find(t => t.id === activeToolId)?.name || 'your tool';
    }, [activeToolId]);

    const isInitialGeneration = promptHistory.length === 0;
    const isButtonDisabled = !activeToolId || !userTask.trim();

    return (
        <div className="min-h-screen font-sans flex flex-col items-center p-4">
            <div className="w-full max-w-2xl mx-auto">
                <Header onOpenSettings={() => setIsSettingsOpen(true)} />

                <main className="mt-8 bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 shadow-2xl space-y-6">
                    <PersonalizedToolbar
                        preferredTools={preferredTools}
                        activeToolId={activeToolId}
                        onSelectTool={handleSelectTool}
                        onOpenSettings={() => setIsSettingsOpen(true)}
                    />
                    
                    {activeToolId && (
                       <div className="animate-fade-in">
                           <PromptInput
                                userTask={userTask}
                                onTaskChange={setUserTask}
                                onSubmit={() => handleGenerate()}
                                isLoading={isLoading && isInitialGeneration}
                                isButtonDisabled={isButtonDisabled}
                            />
                       </div>
                    )}
                </main>
                
                {error && (
                    <div className="w-full mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md animate-fade-in" role="alert">
                        <p>{error}</p>
                    </div>
                )}
                
                <div className="mt-6 space-y-6">
                    {promptHistory.map((item, index) => (
                        <PromptCard key={index} item={item} index={index} />
                    ))}
                </div>

                {promptHistory.length > 0 && (
                    <ImprovementSelector 
                        suggestions={currentSuggestions}
                        onGenerateNext={(improvements) => handleGenerate(improvements)}
                        isLoading={isLoading && !isInitialGeneration}
                    />
                )}

                <footer className="text-center text-slate-500 text-sm mt-8 pb-4">
                    <p>Powered by Google Gemini. Built for prompt engineers.</p>
                </footer>
            </div>
            
            <SettingsModal 
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                allTools={AI_TOOLS}
                preferredTools={preferredTools}
                onSave={setPreferredTools}
            />
        </div>
    );
};

export default App;
