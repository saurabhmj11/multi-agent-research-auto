import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Cpu, Zap, Radio, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const steps = [
    { id: 1, text: "Initializing Neural Interface...", icon: BrainCircuit, color: "text-blue-400" },
    { id: 2, text: "Calibrating Quantum Core...", icon: Cpu, color: "text-purple-400" },
    { id: 3, text: "Establishing Uplink...", icon: Radio, color: "text-cyan-400" },
    { id: 4, text: "System Online", icon: CheckCircle2, color: "text-green-400" }
];

interface PreloaderProps {
    onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        if (currentStep < steps.length) {
            const timeout = setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 800 + Math.random() * 400); // Random delay for realism
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(onComplete, 800);
            return () => clearTimeout(timeout);
        }
    }, [currentStep, onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white px-4"
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <div className="w-full max-w-md relative">
                {/* Background Effects */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-500/5 rounded-full blur-[100px]" />

                <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                        Antigravity
                    </span>
                    <span className="ml-2 text-slate-500">OS</span>
                </h1>

                <div className="space-y-6">
                    {steps.map((step, index) => {
                        const isActive = index === currentStep;
                        const isCompleted = index < currentStep;
                        const isPending = index > currentStep;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{
                                    opacity: isPending ? 0.3 : 1,
                                    x: 0,
                                    scale: isActive ? 1.05 : 1
                                }}
                                className={clsx(
                                    "flex items-center gap-4 p-4 rounded-xl border transition-all duration-500",
                                    isActive ? "bg-slate-900/80 border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]" : "border-transparent bg-transparent"
                                )}
                            >
                                <div className={clsx(
                                    "p-2 rounded-lg transition-colors duration-300",
                                    isActive ? "bg-slate-800" : "bg-transparent"
                                )}>
                                    {isCompleted ? (
                                        <CheckCircle2 size={24} className="text-green-500" />
                                    ) : (
                                        <step.icon size={24} className={clsx(
                                            "transition-colors duration-300",
                                            isActive ? step.color : "text-slate-600"
                                        )} />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className={clsx(
                                            "font-mono text-sm tracking-wide",
                                            isActive ? "text-white" : "text-slate-600"
                                        )}>
                                            {step.text}
                                        </span>
                                        {isActive && (
                                            <Zap size={14} className="text-yellow-400 animate-pulse" />
                                        )}
                                    </div>
                                    {/* Progress Bar for active step */}
                                    {isActive && (
                                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div
                                                className={clsx("h-full", step.color.replace('text-', 'bg-'))}
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 0.8, ease: "linear" }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="absolute bottom-[-60px] w-full text-center">
                    <p className="text-xs text-slate-600 font-mono tracking-widest uppercase opacity-50">
                        Secure Connection Verified
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
