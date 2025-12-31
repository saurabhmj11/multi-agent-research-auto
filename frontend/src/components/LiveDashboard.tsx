import { motion } from 'framer-motion';
import { Terminal, Brain, CheckCircle2, Circle, Loader2, Activity } from 'lucide-react';
import clsx from 'clsx';
import { useEffect, useRef } from 'react';

interface LiveDashboardProps {
    status: any;
}

export function LiveDashboard({ status }: LiveDashboardProps) {
    const logRef = useRef<HTMLDivElement>(null);
    const plan = status.full_state?.plan || [];
    const currentStep = status.full_state?.current_step || "";

    // Auto-scroll logs
    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [status]);

    const activeStepIndex = plan.indexOf(currentStep);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl mx-auto px-4"
        >
            {/* Left Panel: Neural Agent Brain */}
            <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-purple-500 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Brain size={120} className="text-purple-500 animate-pulse" />
                </div>

                <h2 className="text-xl font-bold flex items-center gap-3 mb-6 text-purple-200">
                    <Activity className="text-purple-400" />
                    Neural Execution Plan
                </h2>

                <div className="space-y-4 relative z-10">
                    {plan.length === 0 ? (
                        <div className="text-slate-500 italic flex items-center gap-2">
                            <Loader2 size={16} className="animate-spin" />
                            Formulating strategy...
                        </div>
                    ) : (
                        plan.map((step: string, index: number) => {
                            // Logic to determine state of each step
                            // If we can't find current step, assumes all pending or completed based on status
                            let state = 'pending';
                            if (status.status === 'completed') state = 'completed';
                            else if (status.status === 'failed') state = 'failed';
                            else {
                                if (activeStepIndex === -1) {
                                    // If plan exists but current_step not found, maybe just started
                                    state = index === 0 ? 'active' : 'pending';
                                } else {
                                    if (index < activeStepIndex) state = 'completed';
                                    else if (index === activeStepIndex) state = 'active';
                                    else state = 'pending';
                                }
                            }

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={clsx(
                                        "p-4 rounded-xl border flex items-center gap-4 transition-all",
                                        state === 'active'
                                            ? "bg-purple-500/10 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                                            : state === 'completed'
                                                ? "bg-slate-900/50 border-green-900/50 text-slate-400"
                                                : "bg-slate-950/30 border-slate-800 text-slate-600"
                                    )}
                                >
                                    <div className="shrink-0">
                                        {state === 'completed' ? (
                                            <CheckCircle2 className="text-green-500" size={20} />
                                        ) : state === 'active' ? (
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-75" />
                                                <Circle className="text-purple-400 relative z-10" size={20} />
                                            </div>
                                        ) : (
                                            <Circle size={20} />
                                        )}
                                    </div>
                                    <span className={clsx(
                                        "font-medium",
                                        state === 'active' ? "text-white" : ""
                                    )}>
                                        {step.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </span>
                                    {state === 'active' && (
                                        <div className="ml-auto text-xs text-purple-400 animate-pulse font-mono">
                                            PROCESSING
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Right Panel: Terminal Output */}
            <div className="glass-panel rounded-2xl flex flex-col overflow-hidden border-l-4 border-l-cyan-500 h-[500px]">
                <div className="bg-slate-900/80 p-3 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono uppercase tracking-widest">
                        <Terminal size={14} />
                        <span>System_Link_v2.0</span>
                    </div>
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    </div>
                </div>

                <div
                    ref={logRef}
                    className="flex-1 p-6 font-mono text-sm overflow-y-auto custom-scrollbar space-y-2 bg-black/40"
                >
                    <div className="text-slate-500">
                        <span className="text-green-500">➜</span> Initializing research protocol...
                    </div>
                    <div className="text-slate-500">
                        <span className="text-green-500">➜</span> Target: <span className="text-cyan-400">"{status.full_state?.query || "Unknown"}"</span>
                    </div>

                    {plan.map((step: string, i: number) => (
                        <div key={`log-${i}`} className={clsx(
                            "transition-opacity duration-500",
                            // Only show logs for steps that are started or likely planned
                            "opacity-100"
                        )}>
                            <div className="flex gap-2">
                                <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
                                <span>
                                    <span className="text-purple-400">EXECUTING:</span> {step}
                                </span>
                            </div>
                        </div>
                    ))}

                    {status.status === 'completed' && (
                        <div className="text-green-400 mt-4 border-t border-green-500/20 pt-2">
                            <span className="mr-2">✔</span> PROCESS COMPLETED SUCCESSFULLY
                        </div>
                    )}

                    {status.status === 'failed' && (
                        <div className="text-red-400 mt-4 border-t border-red-500/20 pt-2">
                            <span className="mr-2">✖</span> PROCESS FAILED: {status.error}
                        </div>
                    )}

                    {status.status === 'running' && (
                        <div className="flex items-center gap-2 text-cyan-500 animate-pulse mt-4">
                            <span className="w-2 h-4 bg-cyan-500 block" /> Awaiting next token...
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
