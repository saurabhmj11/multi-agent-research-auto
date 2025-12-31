import { useState } from 'react';
import { Search, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface HeroProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

export function Hero({ onSearch, isLoading }: HeroProps) {
    const [query, setQuery] = useState('');

    const handleSubmit = () => {
        if (query.trim()) onSearch(query);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] relative z-10 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center space-y-6 max-w-3xl"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur text-xs font-medium text-cyan-400 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                    <Sparkles size={12} />
                    <span>Neural Research Agent v2.0</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
                        Unlock Universal
                    </span>
                    <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 text-glow">
                        Knowledge
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    A highly intelligent autonomous agent that researches, validates, and synthesizes information from across the digital expanse in real-time.
                </p>

                <div className="w-full max-w-2xl mx-auto mt-12 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />

                    <div className="relative bg-slate-950/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-2 flex items-center shadow-2xl transition-all focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/50">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="What would you like to research?"
                            className="flex-1 bg-transparent border-none px-4 py-4 text-xl text-white placeholder-slate-500 focus:outline-none focus:ring-0"
                            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                        />
                        <button
                            onClick={handleSubmit}
                            disabled={isLoading || !query}
                            className={clsx(
                                "h-14 px-8 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                                isLoading
                                    ? "bg-slate-800 text-slate-400 cursor-wait"
                                    : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/20"
                            )}
                        >
                            {isLoading ? <Loader2 className="animate-spin" size={24} /> : <Search size={24} />}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
