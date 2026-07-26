function StatCard({ title, value, icon }) {
    return (
        <div className="relative overflow-hidden rounded-[2rem] bg-white/5 border border-white/10 p-6 backdrop-blur-xl group hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full -mr-10 -mt-10 pointer-events-none" />
            
            <div className="flex items-center gap-5 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 group-hover:text-emerald-300 transition-colors border border-white/5">
                    {icon}
                </div>
                <div>
                    <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">
                        {title}
                    </h3>
                    <p className="text-3xl font-bold text-white">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default StatCard;