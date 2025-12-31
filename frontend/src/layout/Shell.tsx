import { ReactNode } from 'react';

export function Shell({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-100 selection:bg-cyan-500/30">
            {/* Ambient Background - Deep Void Theme */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {/* Primary Glow */}
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-glow" />

                {/* Secondary Glow */}
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] animate-pulse-glow delay-1000" />

                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
            </div>

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
