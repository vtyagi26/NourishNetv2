import React from "react";
import { Loader2 } from "lucide-react";

function Loader() {
    return (
        <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>
            <Loader2 size={48} className="animate-spin text-emerald-500 mb-4 relative z-10" />
            <p className="text-slate-400 font-medium relative z-10 tracking-wide">
                Loading...
            </p>
        </div>
    );
}

export default Loader;