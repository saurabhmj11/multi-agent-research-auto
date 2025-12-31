import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Shell } from './layout/Shell';
import { Preloader } from './components/Preloader';
import { Hero } from './components/Hero';
import { LiveDashboard } from './components/LiveDashboard';
import { ReportViewer } from './components/ReportViewer';
import { ArrowLeft } from 'lucide-react';

// Types
interface ResearchJob {
    job_id: string;
    status: string;
    result?: string;
    full_state?: any;
    error?: string;
}

function App() {
    const [isLoading, setIsLoading] = useState(true); // App loading (Preloader)
    const [isResearching, setIsResearching] = useState(false); // API loading
    const [jobId, setJobId] = useState<string | null>(null);
    const [jobStatus, setJobStatus] = useState<ResearchJob | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Handle initial preloader
    const handlePreloaderComplete = () => {
        setIsLoading(false);
    };

    const submitQuery = async (query: string) => {
        setIsResearching(true);
        setJobStatus({ job_id: 'stream', status: 'running', full_state: { query, plan: [] } });
        setJobId('stream');

        try {
            const response = await fetch('http://127.0.0.1:8000/research', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query }),
            });

            if (!response.ok) throw new Error('Network response was not ok');
            if (!response.body) throw new Error('No response body');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let loop = true;

            while (loop) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const dataStr = line.replace('data: ', '').trim();
                        if (dataStr === '[DONE]') {
                            loop = false;
                            setJobStatus(prev => prev ? { ...prev, status: 'completed' } : null);
                            // Scroll to results
                            setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 500);
                            continue;
                        }

                        try {
                            const data = JSON.parse(dataStr);
                            if (data.type === 'status' || data.type === 'log') {
                                // Update log/status if needed. For now we rely on the LiveDashboard's internal log or simulated progress.
                                // We can append logs if LiveDashboard supported it, but unrelated to core state.
                            } else if (data.type === 'plan') {
                                setJobStatus(prev => prev ? {
                                    ...prev,
                                    full_state: { ...prev.full_state, plan: data.content }
                                } : null);
                            } else if (data.type === 'result') {
                                setJobStatus(prev => prev ? { ...prev, result: data.content } : null);
                            } else if (data.type === 'error') {
                                setJobStatus(prev => prev ? { ...prev, status: 'failed', error: data.content } : null);
                            }
                        } catch (e) {
                            console.error("Parse error", e);
                        }
                    }
                }
            }
            setIsResearching(false);

        } catch (e) {
            console.error(e);
            alert("Failed to submit query");
            setIsResearching(false);
            setJobStatus(prev => prev ? { ...prev, status: 'failed', error: String(e) } : null);
        }
    };

    const resetSearch = () => {
        setJobId(null);
        setJobStatus(null);
        setIsResearching(false);
    };

    // Removed polling useEffect logic

    return (
        <Shell>
            <AnimatePresence mode='wait'>
                {isLoading ? (
                    <Preloader key="preloader" onComplete={handlePreloaderComplete} />
                ) : (
                    <motion.div
                        key="main-app"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pb-20"
                    >
                        {!jobId ? (
                            <Hero onSearch={submitQuery} isLoading={isResearching} />
                        ) : (
                            <div className="pt-20 space-y-12">
                                {/* Navigation / Header for active session */}
                                <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
                                    <button
                                        onClick={resetSearch}
                                        className="text-slate-400 hover:text-cyan-400 flex items-center gap-2 transition-colors font-medium text-sm uppercase tracking-wider"
                                    >
                                        <ArrowLeft size={16} /> New Research
                                    </button>
                                </div>

                                {/* Live Dashboard (Always visible when job is active or done) */}
                                {jobStatus && (
                                    <LiveDashboard status={jobStatus} />
                                )}

                                {/* Report Viewer (Only when completed) */}
                                {jobStatus?.status === 'completed' && jobStatus.result && (
                                    <div ref={resultsRef}>
                                        <ReportViewer report={jobStatus.result} />
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </Shell>
    );
}

export default App;
